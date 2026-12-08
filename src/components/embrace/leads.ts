import { sendEnquiryEmail } from "@/utils/emailjs";

export type LeadInput = {
  /** Which product the visitor is asking about, e.g. "Life Insurance". */
  product: string;
  name: string;
  phone: string;
  email: string;
  /** Free-text extras collected by the form ("Age: 32 | Looking for: Term"). */
  detail?: string;
  /** Six-digit Indian PIN, only when the form collected one. */
  pincode?: string;
  /** Which form on the site this came from, e.g. "Home — Compare Plans". */
  formName: string;
};

export type LeadResult = { ok: true } | { ok: false; error: string };

/**
 * Bridges the Embrace forms (single "name" field, no subject) onto the site's
 * shared enquiry pipeline: POST /api/enquiry → email + CRM.
 */
export async function submitLead(input: LeadInput): Promise<LeadResult> {
  const [firstName, ...rest] = input.name.trim().split(/\s+/);
  const lastName = rest.join(" ") || "-";

  try {
    await sendEnquiryEmail({
      firstName: firstName ?? "",
      lastName,
      email: input.email.trim(),
      phone: input.phone.trim(),
      pincode: input.pincode,
      insuranceType: input.product,
      subject: `${input.product} enquiry — ${input.formName}`,
      message: input.detail,
      formName: input.formName,
    });
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Something went wrong. Please try again or call us.",
    };
  }
}
