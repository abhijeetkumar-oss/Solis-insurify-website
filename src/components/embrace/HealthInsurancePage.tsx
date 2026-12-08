import Image from "next/image";
import {
  Activity,
  ArrowRight,
  Check,
  CircleDollarSign,
  FileCheck2,
  HeartPulse,
  Home,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { CTA } from "./Button";
import { LeadForm } from "./LeadForm";
import { Breadcrumb, Eyebrow, FaqList, SectionHeading } from "./ProductPageBits";
import { healthFaqs } from "@/data/insuranceFaqs";

const ACCENT = "bg-accent/10 text-accent";
const NAVY = "bg-navy/8 text-navy";

const plans = [
  ["Individual Health Cover", "A dedicated sum insured for one person, sized to their own hospitalisation needs.", Users, ACCENT, "/health-insurance/new-business"],
  ["Family Floater", "One shared sum insured across your family, usually more efficient than separate individual policies.", HeartPulse, NAVY, "/health-insurance/new-business"],
  ["Senior Citizen Cover", "Plans designed around the higher and more frequent healthcare needs of older applicants.", Stethoscope, NAVY, "/health-insurance/new-business"],
  ["Critical Illness Cover", "A lump-sum benefit on diagnosis of a specified serious illness, separate from your regular hospitalisation cover.", Activity, ACCENT, "/health-insurance/new-business"],
  ["Top-up & Super Top-up", "Additional cover layered above your existing sum insured, for a wider safety margin at claim time.", ShieldCheck, ACCENT, "/health-insurance/new-business"],
  ["Portability (Port Business)", "Moving your existing health cover to a partner insurer, carrying forward eligible accrued benefits as per IRDAI portability guidelines.", RefreshCw, NAVY, "/health-insurance/port-business"],
] as const;

const facts: [string, string][] = [
  ["What it covers", "Eligible hospitalisation, pre- and post-hospitalisation care, and day-care procedures, as defined in your policy wording."],
  ["Who it's for", "Individuals, families (via a floater sum insured), senior citizens, and employees under a group policy."],
  ["Waiting periods", "Most plans apply an initial waiting period (commonly around 30 days), plus longer specified waiting periods for certain named conditions and treatments, exact durations vary by insurer and plan."],
  ["Pre-existing conditions", "Pre-existing diseases are typically covered only after the waiting period specified in the policy (often 2 to 4 years), and must be declared honestly at proposal stage."],
  ["Typical exclusions", "Cosmetic procedures, self-inflicted injury, and treatments outside the policy's defined scope are commonly excluded, applicable exclusions appear in the policy wording."],
  ["What your Solis advisor does", "Explains waiting periods, exclusions and network hospitals for each option, and helps you choose a plan suited to your situation."],
];

const covered = [
  "In-patient hospitalisation beyond the policy's minimum stay requirement",
  "Pre-hospitalisation expenses for a defined number of days before admission",
  "Post-hospitalisation expenses for a defined period after discharge",
  "Listed day-care procedures completed within a shorter stay than 24 hours",
  "Ambulance charges, up to the policy's specified limit",
];
const finePrint = [
  "Pre-existing conditions, until the specified waiting period is complete",
  "Cosmetic or purely elective procedures not tied to a covered illness",
  "Named specific-condition waiting periods, varying by insurer and plan",
  "Room-rent limits or sub-limits that may apply on certain plans",
  "Co-payment clauses, common on senior-citizen plans",
];
const choose: [string, string][] = [
  ["How much cover does your household actually need?", "City, family size and existing health history all affect a sensible sum insured."],
  ["Individual policy, or a family floater?", "A floater can be efficient for younger families; older members sometimes suit a separate individual plan."],
  ["What are the waiting periods?", "For a known pre-existing condition, this is often the most important question to ask first."],
  ["Which nearby hospitals are in the network?", "Cashless treatment is generally available only at hospitals on the insurer's network list."],
  ["Are there room-rent limits or co-payment clauses?", "These can materially affect what you receive at claim time, even with a large sum insured."],
  ["Does the plan offer a no-claim benefit?", "Some plans increase your sum insured or offer other benefits for claim-free years."],
];
const why = [
  { title: "Client-Focused Approach", body: "Personalised service tailored to your requirements.", icon: Users, color: ACCENT },
  { title: "Competitive Rates", body: "Options across multiple insurers for suitable coverage.", icon: CircleDollarSign, color: NAVY },
  { title: "Dedicated Support", body: "Guidance and assistance whenever you need it.", icon: HeartPulse, color: NAVY },
  { title: "Simplified Claims", body: "Help understanding documents and the claims process.", icon: FileCheck2, color: ACCENT },
];
const steps: [string, string][] = [
  ["Share your situation", "Family size, city, existing conditions and what you're looking to cover."],
  ["Explore relevant plans", "Your advisor lays out suitable options from our partner insurers."],
  ["Choose, with details explained", "Waiting periods, exclusions and network hospitals are explained clearly."],
];
const claims: [string, string[]][] = [
  ["Cashless Claims", ["Get admitted at a network hospital and inform the insurer or TPA.", "The hospital submits pre-authorisation directly.", "On approval, the eligible bill is settled with the hospital."]],
  ["Reimbursement Claims", ["Pay the bill and retain original invoices, reports and discharge summary.", "Submit the claim form and documents within the specified timeframe.", "The insurer reviews and reimburses the eligible amount."]],
];

function AdvisorForm() {
  return (
    <LeadForm
      product="Health Insurance"
      formName="Health Insurance — Talk to an advisor"
      idPrefix="health"
      selectLabel="Cover needed for"
      selectOptions={["Myself (Individual)", "My Family (Floater)", "Parents / Senior Citizens", "Critical Illness Cover", "Top-up on Existing Policy"]}
      fields={[{ name: "city", label: "City / PIN code", placeholder: "e.g. Gurugram" }]}
      description="Tell us about your health cover needs, your Solis advisor calls you back."
      className="hero-rise rounded-2xl border border-line bg-card p-6 shadow-[0_35px_80px_-45px_color-mix(in_oklab,var(--navy)_65%,transparent)] sm:p-8"
    />
  );
}

export function HealthInsurancePage() {
  return (
    <>
      <Breadcrumb current="Health Insurance" />

      <section id="top" className="relative overflow-hidden bg-navy-deep py-10 lg:py-14">
        <Image src="/images/embrace/health-family-cover.jpg" alt="Family health protection symbol with a stethoscope" fill priority sizes="100vw" className="object-cover object-center opacity-35" />
        <div className="absolute inset-0 bg-navy-deep/75" />
        <div className="relative mx-auto grid max-w-[1280px] items-start gap-8 px-5 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <div className="py-3 lg:py-7">
            <div className="hero-rise flex flex-wrap gap-2 text-xs font-semibold text-primary-foreground/85">
              {["IRDAI IMF Reg. No. IMF09490920250842", "Individual, family, senior & top-up plans", "Gurugram office"].map((item, index) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-navy-deep/50 px-3 py-2 backdrop-blur-sm">
                  {index === 0 ? <ShieldCheck className="h-4 w-4 text-accent" /> : index === 1 ? <Check className="h-4 w-4 text-accent" /> : <MapPin className="h-4 w-4 text-accent" />}
                  {item}
                </span>
              ))}
            </div>
            <h1 className="hero-rise mt-7 text-[2rem] leading-[1.12] text-primary-foreground sm:text-[2.25rem] lg:text-[2.625rem]">
              <span className="block">Health insurance advice,</span>
              <span className="block italic text-accent">matched to your family&apos;s needs</span>
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              Your Solis advisor helps you explore individual, family floater, senior-citizen and critical-illness health plans from our partner insurers, with the waiting periods, exclusions and network hospitals explained clearly before you decide.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap gap-3">
              <a href="#solutions">
                <CTA>Explore health plans</CTA>
              </a>
              <a href="tel:+919899476000" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/35 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:border-accent hover:bg-accent">
                <Phone className="h-4 w-4" />
                +91 98994 76000
              </a>
            </div>
          </div>
          <AdvisorForm />
        </div>
      </section>

      <section id="solutions" className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="Health insurance solutions" title="Types of health insurance plans" description="Every plan below is issued by our partner insurers, across new-business and portability requests alike. Your Solis advisor can help you understand which structure fits your situation." />
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map(([title, description, Icon, color, href], index) => (
              <article key={title} className="reveal group rounded-[1.25rem] border border-line bg-card p-5" style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}>
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${color} transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <a href={href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  View plan details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-10 lg:py-14">
        <div className="mx-auto grid max-w-[1280px] items-center gap-7 px-5 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <Image src="/images/embrace/health-word-heart.jpg" alt="Health insurance word cloud shaped as a heart" width={550} height={465} loading="lazy" className="reveal mx-auto max-h-64 w-full object-contain mix-blend-multiply" />
          <div className="reveal">
            <Eyebrow>Clear basics</Eyebrow>
            <h2 className="mt-3 text-[1.625rem] text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">What is health insurance?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Health insurance is a policy that covers eligible hospitalisation and treatment costs, up to your chosen sum insured, in exchange for a periodic premium. Plans are typically issued as individual, family floater, senior-citizen or critical-illness cover, each with its own eligibility, waiting periods and exclusions.</p>
          </div>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="At a glance" title="Health insurance, in six facts" />
          <dl className="mt-7 overflow-hidden rounded-[1.25rem] border border-line bg-card">
            {facts.map(([term, detail]) => (
              <div key={term} className="reveal grid gap-2 border-b border-line p-5 last:border-0 sm:grid-cols-[15rem_1fr]">
                <dt className="font-semibold text-navy">{term}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">Figures above are general ranges for context. Exact terms, waiting periods and exclusions are set by each insurer and confirmed in your policy document.</p>
        </div>
      </section>

      <section className="bg-sand py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="Know before you buy" title="What's typically covered, and what needs a closer look" description="This is a general guide. The exact list for any plan is set out in its policy wording, your Solis advisor will walk you through it." />
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {(
              [
                ["Commonly Covered", covered, "border-navy/30 bg-navy/5 text-navy"],
                ["Confirm the Fine Print", finePrint, "border-accent/30 bg-accent/8 text-accent"],
              ] as [string, string[], string][]
            ).map(([title, items, color]) => (
              <article key={title} className={`reveal rounded-[1.25rem] border p-6 ${color}`}>
                <h3 className="text-lg font-semibold">{title}</h3>
                <ul className="mt-5 space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Every point above is subject to your specific policy&apos;s terms and conditions. Please read the policy wording carefully before you buy.</p>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="How to choose" title="How to choose the right health insurance plan" />
          <div className="mt-7 grid gap-x-10 lg:grid-cols-2">
            {choose.map(([title, body], index) => (
              <article key={title} className="reveal group grid grid-cols-[auto_1fr] gap-4 border-t border-line py-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-sm font-semibold text-primary-foreground transition group-hover:bg-accent">{index + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-navy">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="reveal mt-7 grid gap-7 rounded-[1.5rem] bg-navy-deep p-7 text-primary-foreground lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Cover adequacy</Eyebrow>
              <h2 className="mt-3 text-[1.625rem]">How much health cover do I need?</h2>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">There&apos;s no single fixed figure. Treatment costs, family health history and the number of people covered all matter.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {["City and local treatment costs", "Family size and dependants", "Existing or family health history", "Whether parents need separate cover"].map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-4 text-sm">
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="How Solis Insurify helps" title="From your first question to a policy that fits" />
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map(([title, body], index) => (
              <article key={title} className="reveal rounded-[1.25rem] border border-line bg-card p-6">
                <span className="font-display text-4xl font-bold text-accent/50">0{index + 1}</span>
                <h3 className="mt-4 text-lg text-navy">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-10 text-primary-foreground lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="reveal max-w-3xl">
            <Eyebrow>Claim support for health insurance</Eyebrow>
            <h2 className="mt-4 text-[1.625rem] leading-tight sm:text-[1.75rem] lg:text-[2rem]">Two ways a health claim can proceed</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/70">Your Solis advisor can help you understand which applies and assist with the paperwork either way.</p>
          </div>
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {claims.map(([title, items]) => (
              <article key={title} className="reveal rounded-[1.25rem] border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                <h3 className="text-lg font-semibold text-primary-foreground">{title}</h3>
                <ol className="mt-5 space-y-4">
                  {items.map((item, index) => (
                    <li key={item} className="flex gap-3 text-sm text-primary-foreground/70">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground">{index + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
          <p className="mt-5 rounded-xl border border-primary-foreground/15 p-4 text-xs text-primary-foreground/60">Claim approval and the amount settled rest with the insurer, in line with your policy&apos;s terms and conditions.</p>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading eyebrow="Why Solis Insurify" title="Why choose Solis Insurify" description="Exceptional service and tailored solutions that meet your needs." />
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ title, body, icon: Icon, color }) => (
              <article key={title} className="reveal rounded-[1.25rem] border border-line bg-card p-6">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg text-navy">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
          <div className="reveal mt-7 flex gap-4 rounded-xl bg-sand p-5">
            <Home className="h-6 w-6 shrink-0 text-accent" />
            <p className="text-sm text-navy">Our office is in Sector 44, Gurugram, with in-person appointments available on request. Your advisor is also reachable by phone, video call or WhatsApp.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand py-10 lg:py-14">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="text-center">
            <SectionHeading eyebrow="Frequently asked" title="Health insurance questions people ask us" />
          </div>
          <FaqList faqs={healthFaqs} />
        </div>
      </section>

      <section className="bg-background py-10">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="flex gap-4 rounded-xl border border-line bg-card p-5">
            <CircleDollarSign className="h-6 w-6 shrink-0 text-accent" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              <strong className="text-navy">On tax treatment:</strong> Health insurance premiums may qualify for a deduction under Section 80D of the Income Tax Act under the old tax regime, subject to conditions. Ask your Solis advisor or a tax professional to confirm what applies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
