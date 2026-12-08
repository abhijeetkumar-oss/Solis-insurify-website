"use client";

import { useState, type FormEvent } from "react";
import { BadgeCheck, Loader2, AlertCircle } from "lucide-react";
import { CTA } from "./Button";
import { submitLead } from "./leads";

export type LeadField = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  inputMode?: "numeric" | "tel" | "text";
  pattern?: string;
  maxLength?: number;
  min?: number;
  max?: number;
  half?: boolean;
};

export type LeadFormProps = {
  product: string;
  title?: string;
  description?: string;
  /** Label used in the enquiry email / CRM, e.g. "Life Insurance — Talk to an advisor". */
  formName: string;
  idPrefix: string;
  /** DOM id of the wrapper so in-page links (#quote-form) can target it. */
  anchorId?: string;
  selectLabel?: string;
  selectOptions?: string[];
  fields?: LeadField[];
  className?: string;
};

const inputClass =
  "mt-2 h-12 w-full rounded-lg border border-line bg-background px-4 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15";
const labelClass = "block text-sm font-semibold text-navy";

const PHONE_RE = /^[6-9][0-9]{9}$/;
const EMAIL_RE = /^[\w-.]+@([\w-]+\.)+[\w-]{2,10}$/;

export function LeadForm({
  product,
  title = "Talk to an advisor",
  description = "Share a few details, your Solis advisor calls you back.",
  formName,
  idPrefix,
  anchorId = "quote-form",
  selectLabel,
  selectOptions,
  fields = [],
  className,
}: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = event.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();

    if (!name || !PHONE_RE.test(phone) || !EMAIL_RE.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter your name, a valid email and a 10-digit mobile number.");
      return;
    }

    const parts: string[] = [];
    if (selectOptions) {
      const sel = String(fd.get("select") ?? "").trim();
      if (sel) parts.push(`${selectLabel ?? "Interest"}: ${sel}`);
    }
    for (const f of fields) {
      const v = String(fd.get(f.name) ?? "").trim();
      if (v) parts.push(`${f.label}: ${v}`);
    }

    const res = await submitLead({
      product,
      name,
      phone,
      email,
      detail: parts.join(" | ") || undefined,
      formName,
    });

    if (res.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setErrorMsg(res.error);
    }
  }

  if (status === "success") {
    return (
      <aside id={anchorId} className={className}>
        <div className="rounded-xl border border-accent/30 bg-accent/10 p-5" role="status">
          <BadgeCheck className="h-7 w-7 text-accent" aria-hidden="true" />
          <p className="mt-3 font-semibold text-navy">Thank you. Your request has been received.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            A Solis advisor will contact you shortly regarding your {product.toLowerCase()} enquiry.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside id={anchorId} className={className}>
      <h2 className="text-[1.625rem] text-navy-deep">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        {selectOptions && (
          <div>
            <label className={labelClass} htmlFor={`${idPrefix}-select`}>
              {selectLabel}
            </label>
            <select id={`${idPrefix}-select`} name="select" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select an option
              </option>
              {selectOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={`${idPrefix}-name`}>
              Your name
            </label>
            <input
              id={`${idPrefix}-name`}
              name="name"
              required
              autoComplete="name"
              placeholder="Full name"
              className={inputClass}
            />
          </div>
          {fields
            .filter((f) => f.half !== false)
            .slice(0, 1)
            .map((f) => (
              <FieldControl key={f.name} field={f} idPrefix={idPrefix} />
            ))}
        </div>

        {fields
          .filter((f) => f.half === false)
          .map((f) => (
            <FieldControl key={f.name} field={f} idPrefix={idPrefix} />
          ))}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor={`${idPrefix}-phone`}>
              Mobile number
            </label>
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              required
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor={`${idPrefix}-email`}>
              Email
            </label>
            <input
              id={`${idPrefix}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
        </div>

        <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground">
          <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-accent" />
          <span>
            I agree to be contacted by Solis Insurify regarding my enquiry, and consent under
            DNC/NDNC guidelines to receive calls on this number.
          </span>
        </label>

        {status === "error" && (
          <p
            className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {errorMsg}
          </p>
        )}

        <CTA type="submit" className="w-full" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            "Talk to an advisor"
          )}
        </CTA>
        <p className="text-center text-xs text-muted-foreground">Considered advice. Your choice, always.</p>
      </form>
    </aside>
  );
}

function FieldControl({ field, idPrefix }: { field: LeadField; idPrefix: string }) {
  const id = `${idPrefix}-${field.name}`;
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {field.label}
      </label>
      <input
        id={id}
        name={field.name}
        type={field.type ?? "text"}
        required={field.required}
        inputMode={field.inputMode}
        pattern={field.pattern}
        maxLength={field.maxLength}
        min={field.min}
        max={field.max}
        placeholder={field.placeholder}
        className={inputClass}
      />
    </div>
  );
}
