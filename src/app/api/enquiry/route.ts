import { appendFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import {
  buildEmailTemplateParams,
  enquirySubject,
  normalizeEnquiry,
  type NormalizedEnquiry,
} from "@/lib/enquiry";

/**
 * The website's own backend for enquiry submissions.
 *
 *   browser → POST /api/enquiry → EmailJS (email notification)
 *                               → CRM  POST /api/website/enquiry
 *
 * Both secrets it needs — the EmailJS private key and the CRM ingest token —
 * live only in this process. The browser never sees either.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";
/** Server-only. Without it EmailJS rejects non-browser calls. */
const EMAILJS_PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY || "";

const CRM_API_BASE_URL = (process.env.CRM_API_BASE_URL || "").replace(/\/+$/, "");
const CRM_INGEST_TOKEN = process.env.CRM_INGEST_TOKEN || "";
const CRM_SOURCE = process.env.CRM_ENQUIRY_SOURCE || "solisinsurify.com";

/** Total wall-clock allowed for the CRM push, retries included. */
const CRM_BUDGET_MS = 7_000;
const CRM_ATTEMPT_TIMEOUT_MS = 2_500;
const CRM_BACKOFF_MS = [250, 750];

const DEADLETTER_PATH =
  process.env.ENQUIRY_DEADLETTER_PATH ||
  path.join(process.cwd(), ".enquiry-failures.log");

// ---------------------------------------------------------------- rate limit

/**
 * Per-IP throttle. In-memory on purpose: ecosystem.config.js runs a single PM2
 * instance, so one map is the whole picture. Move to Redis before scaling out.
 */
const RATE_LIMIT = { max: 6, windowMs: 10 * 60 * 1000 };
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string) {
  const now = Date.now();

  // Opportunistic sweep so the map can't grow without bound.
  if (hits.size > 5_000) {
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
  }

  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT.max;
}

function clientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

// --------------------------------------------------------------------- email

type EmailResult =
  | { sent: true }
  | { sent: false; reason: "not-configured"; fallback: "client" }
  | { sent: false; reason: "failed"; error: string };

async function sendEmail(enquiry: NormalizedEnquiry): Promise<EmailResult> {
  // Without the private key EmailJS refuses server-side calls. Rather than drop
  // the notification, tell the browser to send it the way it always has.
  if (
    !EMAILJS_SERVICE_ID ||
    !EMAILJS_TEMPLATE_ID ||
    !EMAILJS_PUBLIC_KEY ||
    !EMAILJS_PRIVATE_KEY
  ) {
    return { sent: false, reason: "not-configured", fallback: "client" };
  }

  try {
    const response = await fetch(EMAILJS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        accessToken: EMAILJS_PRIVATE_KEY,
        template_params: buildEmailTemplateParams(enquiry),
      }),
    });

    if (!response.ok) {
      const detail = (await response.text().catch(() => "")).slice(0, 300);
      return {
        sent: false,
        reason: "failed",
        error: `EmailJS ${response.status}: ${detail || "no body"}`,
      };
    }

    return { sent: true };
  } catch (error) {
    return {
      sent: false,
      reason: "failed",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

// ----------------------------------------------------------------------- CRM

type CrmResult =
  | { saved: true; id: string; duplicate: boolean }
  | { saved: false; reason: "not-configured" }
  | { saved: false; reason: "rejected" | "failed"; error: string };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function pushToCrm(enquiry: NormalizedEnquiry): Promise<CrmResult> {
  if (!CRM_API_BASE_URL || !CRM_INGEST_TOKEN) {
    console.error(
      "[enquiry] CRM_API_BASE_URL / CRM_INGEST_TOKEN are not set — skipping CRM push.",
    );
    return { saved: false, reason: "not-configured" };
  }

  const url = `${CRM_API_BASE_URL}/api/website/enquiry`;
  const body = JSON.stringify({
    sourceId: enquiry.submissionId,
    source: CRM_SOURCE,
    firstName: enquiry.firstName,
    lastName: enquiry.lastName,
    email: enquiry.email,
    phone: enquiry.phone,
    pincode: enquiry.pincode || undefined,
    insuranceType: enquiry.insuranceType || undefined,
    subject: enquiry.subject || undefined,
    message: enquiry.message || undefined,
    formName: enquiry.formName,
    pageUrl: enquiry.pageUrl || undefined,
    submittedAt: enquiry.submittedAt,
  });

  const deadline = Date.now() + CRM_BUDGET_MS;
  let lastError = "no attempt made";

  for (let attempt = 0; attempt <= CRM_BACKOFF_MS.length; attempt++) {
    if (attempt > 0) {
      const backoff = CRM_BACKOFF_MS[attempt - 1]!;
      if (Date.now() + backoff >= deadline) break;
      await sleep(backoff);
    }
    if (Date.now() >= deadline) break;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${CRM_INGEST_TOKEN}`,
        },
        body,
        signal: AbortSignal.timeout(
          Math.min(CRM_ATTEMPT_TIMEOUT_MS, Math.max(250, deadline - Date.now())),
        ),
      });

      if (response.ok) {
        const json = (await response.json().catch(() => ({}))) as {
          id?: string;
          duplicate?: boolean;
        };
        return {
          saved: true,
          id: json.id ?? "",
          duplicate: Boolean(json.duplicate),
        };
      }

      const detail = (await response.text().catch(() => "")).slice(0, 300);
      lastError = `CRM ${response.status}: ${detail || "no body"}`;

      // 4xx other than 429 means this payload will never be accepted —
      // retrying only burns the budget.
      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        return { saved: false, reason: "rejected", error: lastError };
      }
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }

  return { saved: false, reason: "failed", error: lastError };
}

/**
 * Persist an enquiry the CRM never accepted so it can be replayed by hand.
 * Best-effort: a read-only filesystem must not fail the visitor's submit.
 */
async function deadLetter(enquiry: NormalizedEnquiry, error: string) {
  const line = JSON.stringify({
    at: new Date().toISOString(),
    error,
    enquiry,
  });
  try {
    await appendFile(DEADLETTER_PATH, `${line}\n`, "utf8");
  } catch (writeError) {
    console.error("[enquiry] could not write dead-letter log", writeError);
    // Last resort: the payload at least reaches the process log.
    console.error("[enquiry] unsaved enquiry", line);
  }
}

// -------------------------------------------------------------------- handler

export async function POST(request: NextRequest) {
  const ip = clientIp(request);

  if (rateLimited(ip)) {
    return Response.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Body must be valid JSON." },
      { status: 400 },
    );
  }

  const parsed = normalizeEnquiry(body);
  if (!parsed.ok) {
    return Response.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.fieldErrors,
      },
      { status: 422 },
    );
  }

  const enquiry = parsed.value;

  // Email first, then the CRM — the notification is what a human reacts to, and
  // it must not be held up by a CRM that is slow or down.
  const email = await sendEmail(enquiry);
  if (email.sent === false && email.reason === "failed") {
    console.error("[enquiry] email delivery failed", {
      submissionId: enquiry.submissionId,
      error: email.error,
    });
  }

  const crm = await pushToCrm(enquiry);
  if (!crm.saved) {
    const reason = crm.reason === "not-configured" ? "CRM not configured" : crm.error;
    console.error("[enquiry] CRM push failed", {
      submissionId: enquiry.submissionId,
      reason,
    });
    await deadLetter(enquiry, reason);
  }

  const emailDelivered = email.sent || email.reason === "not-configured";

  // Both channels down means the enquiry is genuinely lost to the business —
  // only then does the visitor get an error and a chance to resubmit.
  if (!emailDelivered && !crm.saved) {
    return Response.json(
      {
        ok: false,
        error:
          "We couldn't submit your enquiry right now. Please try again or email us directly.",
        email,
        crm,
      },
      { status: 502 },
    );
  }

  return Response.json(
    {
      ok: true,
      submissionId: enquiry.submissionId,
      subject: enquirySubject(enquiry),
      email,
      crm,
    },
    { status: 200 },
  );
}
