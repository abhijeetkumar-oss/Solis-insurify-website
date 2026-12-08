"use client";

import { useState, type FormEvent } from "react";
import { BriefcaseBusiness, Car, CheckCircle2, HeartPulse, Loader2, ShieldCheck } from "lucide-react";
import { submitLead } from "./leads";

type PlanTab = { key: string; label: string; icon: typeof HeartPulse };

const tabs: PlanTab[] = [
  { key: "Health Insurance", label: "Health", icon: HeartPulse },
  { key: "Life Insurance", label: "Life", icon: ShieldCheck },
  { key: "Motor Insurance", label: "Motor", icon: Car },
  { key: "Business Insurance", label: "Business", icon: BriefcaseBusiness },
];

const benefits = ["No spam calls", "Free advice, no obligation", "Callback within 30 minutes"];

const inputClass =
  "h-10 w-full rounded-lg border border-line bg-background px-3.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15";
const labelClass = "mb-1 block text-xs font-semibold text-navy";

const PHONE_RE = /^[6-9][0-9]{9}$/;
const EMAIL_RE = /^[\w-.]+@([\w-]+\.)+[\w-]{2,10}$/;

export function ComparePlans() {
  const [active, setActive] = useState(0);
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
    const address = String(fd.get("address") ?? "").trim();
    const selectedTab = tabs[active];

    if (!name || !address || !PHONE_RE.test(phone) || !EMAIL_RE.test(email) || !selectedTab) {
      setStatus("error");
      setErrorMsg("Please enter your name, email, address and a valid 10-digit mobile number.");
      return;
    }

    const res = await submitLead({
      product: selectedTab.key,
      name,
      phone,
      email,
      detail: `Address: ${address}`,
      formName: "Home — Compare Plans",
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
      <div className="rounded-2xl border border-accent/30 bg-card p-6 shadow-xl">
        <CheckCircle2 className="h-8 w-8 text-accent" aria-hidden="true" />
        <p className="mt-3 font-semibold text-navy">Thank you. Your request has been received.</p>
        <p className="mt-1 text-sm text-muted-foreground">
          A Solis advisor will call you back within 30 minutes regarding your{" "}
          {tabs[active]?.label.toLowerCase()} insurance comparison.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-card p-3 shadow-[0_24px_60px_-28px_color-mix(in_oklab,var(--navy)_55%,transparent)]">
      <div className="flex gap-1 rounded-xl bg-section-ice p-1" role="tablist" aria-label="Insurance type">
        {tabs.map((tab, i) => {
          const Icon = tab.icon;
          const selected = i === active;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(i)}
              className={
                "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-all sm:text-sm " +
                (selected ? "bg-card text-navy shadow-sm ring-1 ring-line" : "text-muted-foreground hover:text-navy")
              }
            >
              <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <form className="mt-2.5 space-y-2.5" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cp-name">
              Your name
            </label>
            <input id="cp-name" name="name" required autoComplete="name" placeholder="e.g. Priya Sharma" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="cp-phone">
              Mobile number
            </label>
            <input
              id="cp-phone"
              name="phone"
              type="tel"
              required
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              autoComplete="tel-national"
              placeholder="+91 98XXX XXXXX"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="cp-email">
              Email
            </label>
            <input id="cp-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="cp-address">
              Address
            </label>
            <input id="cp-address" name="address" required autoComplete="street-address" placeholder="Your city or address" className={inputClass} />
          </div>
        </div>

        {status === "error" && (
          <p className="text-xs font-medium text-destructive" role="alert">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground shadow-[0_12px_30px_-14px_color-mix(in_oklab,var(--accent)_75%,transparent)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_color-mix(in_oklab,var(--accent)_80%,transparent)] disabled:pointer-events-none disabled:opacity-50"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Comparing…
            </>
          ) : (
            "Compare plans"
          )}
        </button>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5">
          {benefits.map((b) => (
            <li key={b} className="flex items-center gap-1.5 text-[0.7rem] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      </form>
    </div>
  );
}
