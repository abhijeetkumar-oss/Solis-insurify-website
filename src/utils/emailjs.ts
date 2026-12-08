import emailjs from "@emailjs/browser";
import {
  ENQUIRY_TO_EMAIL,
  buildEmailTemplateParams,
  newSubmissionId,
  normalizeEnquiry,
  type EnquiryPayload,
} from "@/lib/enquiry";

/**
 * Browser-side entry point for every enquiry form on the site.
 *
 * Submits to `/api/enquiry`, which sends the email notification *and* pushes the
 * lead to the CRM. Neither the CRM URL nor its token is known here.
 *
 * The direct EmailJS send below is a fallback only, for two cases the backend
 * reports honestly rather than hiding: EmailJS has no server-side private key
 * configured, or `/api/enquiry` itself is unreachable (e.g. the build was served
 * as a static export). The notification survives either way.
 */

/** Trailing slash is the canonical form under `trailingSlash: true` — without it
 *  every submit pays a 308 redirect before the POST is replayed. */
export const ENQUIRY_ENDPOINT = "/api/enquiry/";

export type { EnquiryPayload };
export { ENQUIRY_TO_EMAIL };

/** EmailJS config — NEXT_PUBLIC_*, inlined at build time. The public key is meant to be public. */
export const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
export const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
export const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

export const isEmailJsConfigured = () =>
  Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);

type EnquiryApiResponse = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  submissionId?: string;
  email?: { sent: boolean; reason?: string; fallback?: string };
  crm?: { saved: boolean; reason?: string; duplicate?: boolean };
};

/** Sends the enquiry straight from the browser. Used only when the backend can't. */
async function sendDirectViaEmailJs(payload: EnquiryPayload) {
  if (!isEmailJsConfigured()) {
    throw new Error(
      `Email service is not configured. Please contact us at ${ENQUIRY_TO_EMAIL}`
    );
  }

  const parsed = normalizeEnquiry(payload);
  if (!parsed.ok) {
    throw new Error(Object.values(parsed.fieldErrors)[0] ?? "Please check the form.");
  }

  await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    buildEmailTemplateParams(parsed.value),
    { publicKey: EMAILJS_PUBLIC_KEY }
  );
}

/**
 * Submits an enquiry: email notification + CRM record.
 * Throws on failure so callers can show an error state.
 */
export async function sendEnquiryEmail(payload: EnquiryPayload) {
  // One id per submit, so a network retry can never create a second CRM lead.
  const body: EnquiryPayload = {
    ...payload,
    submissionId: payload.submissionId || newSubmissionId(),
    submittedAt: payload.submittedAt || new Date().toISOString(),
    pageUrl:
      payload.pageUrl ||
      (typeof window !== "undefined" ? window.location.href : ""),
  };

  let response: Response;
  try {
    response = await fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    // Backend unreachable — don't lose the enquiry.
    await sendDirectViaEmailJs(body);
    return;
  }

  // A static host answers /api/enquiry with 404/405. Same fallback applies.
  if (response.status === 404 || response.status === 405) {
    await sendDirectViaEmailJs(body);
    return;
  }

  const result = (await response
    .json()
    .catch(() => ({}) as EnquiryApiResponse)) as EnquiryApiResponse;

  if (!response.ok || !result.ok) {
    throw new Error(
      result.error ||
        result.fieldErrors?.[Object.keys(result.fieldErrors)[0] ?? ""] ||
        "Submission failed. Please try again."
    );
  }

  // The backend couldn't send mail itself, so the browser does it.
  if (result.email?.sent === false && result.email.fallback === "client") {
    try {
      await sendDirectViaEmailJs(body);
    } catch (error) {
      // The lead is already safe in the CRM; a broken mail service must not
      // make the visitor believe their enquiry was lost.
      if (result.crm?.saved) {
        console.warn("[enquiry] lead saved to CRM but email notification failed", error);
        return;
      }
      throw new Error(describeEmailJsError(error));
    }
  }
}

/** EmailJS rejects with `{ status, text }`, not an Error — surface the text. */
function describeEmailJsError(error: unknown) {
  if (error instanceof Error) return error.message;
  const text = (error as { text?: string } | null)?.text;
  return text
    ? `Email service error: ${text}`
    : "Email service is unavailable right now. Please try again or call us.";
}
