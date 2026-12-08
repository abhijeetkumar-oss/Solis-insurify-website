/**
 * Shared enquiry shape, validation and email formatting.
 *
 * Imported by both the browser (src/utils/emailjs.ts) and the server
 * (src/app/api/enquiry/route.ts), so it must stay free of server-only imports.
 */

/** Every enquiry on the site is delivered here. */
export const ENQUIRY_TO_EMAIL =
  process.env.NEXT_PUBLIC_ENQUIRY_EMAIL || "enquiry@solisinsurify.com";

export type EnquiryPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  pincode?: string;
  insuranceType?: string;
  subject?: string;
  message?: string;
  /** Which form on the site this came from, e.g. "Contact Us — Enquiry Form". */
  formName: string;
  /** Page the visitor submitted from. Filled in by the browser. */
  pageUrl?: string;
  /** Idempotency key minted per submit so retries can't duplicate a lead. */
  submissionId?: string;
  /** ISO timestamp of the submit. */
  submittedAt?: string;
};

export type NormalizedEnquiry = Required<
  Pick<EnquiryPayload, "firstName" | "lastName" | "email" | "phone" | "formName">
> & {
  pincode: string;
  insuranceType: string;
  subject: string;
  message: string;
  pageUrl: string;
  submissionId: string;
  submittedAt: string;
};

export type ValidationResult =
  | { ok: true; value: NormalizedEnquiry }
  | { ok: false; fieldErrors: Record<string, string> };

/** Matches the CRM's `sourceId` minimum, so both validators agree. */
const MIN_SUBMISSION_ID_LENGTH = 8;

const EMAIL_RE = /^[\w-.]+@([\w-]+\.)+[\w-]{2,10}$/;
const PHONE_RE = /^[6-9]\d{9}$/;
const PINCODE_RE = /^[1-9][0-9]{5}$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const clamp = (v: string, max: number) => (v.length > max ? v.slice(0, max) : v);

/**
 * Validates and normalizes an enquiry. Mirrors the per-form client validation so
 * a hand-crafted POST can't put junk into the CRM, and fills in the fields the
 * browser is meant to supply (submissionId, submittedAt) when they're missing.
 */
export function normalizeEnquiry(input: unknown): ValidationResult {
  const raw = (input ?? {}) as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const firstName = clamp(str(raw.firstName), 80);
  const lastName = clamp(str(raw.lastName), 80);
  const email = clamp(str(raw.email).toLowerCase(), 160);
  const phone = clamp(str(raw.phone).replace(/\D/g, ""), 20);
  const pincode = clamp(str(raw.pincode).replace(/\D/g, ""), 12);
  const formName = clamp(str(raw.formName), 120);

  if (!firstName) fieldErrors.firstName = "First name is required.";
  if (!lastName) fieldErrors.lastName = "Last name is required.";
  if (!email) fieldErrors.email = "Email is required.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email.";
  if (!phone) fieldErrors.phone = "Phone number is required.";
  else if (!PHONE_RE.test(phone))
    fieldErrors.phone = "Enter a valid 10-digit Indian mobile number.";
  // Pincode is optional overall (the contact form has no such field), but a
  // supplied one must be well formed.
  if (pincode && !PINCODE_RE.test(pincode))
    fieldErrors.pincode = "Enter a valid 6-digit Indian pincode.";
  if (!formName) fieldErrors.formName = "formName is required.";

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };

  const submittedAtRaw = str(raw.submittedAt);
  const submittedAt =
    submittedAtRaw && !Number.isNaN(Date.parse(submittedAtRaw))
      ? new Date(submittedAtRaw).toISOString()
      : new Date().toISOString();

  return {
    ok: true,
    value: {
      firstName,
      lastName,
      email,
      phone,
      pincode,
      insuranceType: clamp(str(raw.insuranceType), 120),
      subject: clamp(str(raw.subject), 200),
      message: clamp(str(raw.message), 5000),
      formName,
      pageUrl: clamp(str(raw.pageUrl), 500),
      // Must satisfy the CRM's `sourceId` rule (8..100 chars) — anything the CRM
      // would reject is replaced rather than pushed and silently dead-lettered.
      submissionId: (() => {
        const supplied = clamp(str(raw.submissionId), 100);
        return supplied.length >= MIN_SUBMISSION_ID_LENGTH
          ? supplied
          : newSubmissionId();
      })(),
      submittedAt,
    },
  };
}

/** Idempotency key. Falls back to a random string where crypto.randomUUID is absent. */
export function newSubmissionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `enq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

const IST = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export const formatSubmittedAt = (iso: string) =>
  `${IST.format(new Date(iso))} IST`;

export const enquiryFullName = (p: NormalizedEnquiry) =>
  `${p.firstName} ${p.lastName}`.trim();

export const enquirySubject = (p: NormalizedEnquiry) =>
  p.subject ||
  `New ${p.insuranceType || "Insurance"} enquiry from ${enquiryFullName(p) || "website"}`;

/**
 * EmailJS template variables. Individual fields are exposed so the dashboard
 * template can lay them out, and `message` carries a fully formatted fallback
 * body so the mail is complete even under EmailJS' default template.
 */
export function buildEmailTemplateParams(p: NormalizedEnquiry) {
  const fullName = enquiryFullName(p);
  const subject = enquirySubject(p);
  const submittedAt = formatSubmittedAt(p.submittedAt);

  const body = [
    `Form: ${p.formName}`,
    `Date & Time: ${submittedAt}`,
    `Name: ${fullName || "-"}`,
    `Mobile Number: ${p.phone || "-"}`,
    `Email: ${p.email || "-"}`,
    p.insuranceType ? `Insurance Type: ${p.insuranceType}` : null,
    p.subject ? `Subject: ${p.subject}` : null,
    p.pincode ? `Pincode: ${p.pincode}` : null,
    p.pageUrl ? `Page: ${p.pageUrl}` : null,
    `Reference: ${p.submissionId}`,
    p.message ? `\nMessage:\n${p.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return {
    to_email: ENQUIRY_TO_EMAIL,
    from_name: fullName || "Website Visitor",
    first_name: p.firstName,
    last_name: p.lastName,
    reply_to: p.email,
    email: p.email,
    phone: p.phone,
    pincode: p.pincode,
    insurance_type: p.insuranceType,
    form_name: p.formName,
    page_url: p.pageUrl,
    submitted_at: submittedAt,
    submission_id: p.submissionId,
    subject,
    title: subject,
    message: body,
  };
}
