import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  HeartHandshake,
  Home,
  Landmark,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { CTA } from "./Button";
import { LeadForm } from "./LeadForm";
import { Breadcrumb, Eyebrow, FaqList, RelatedLinks, SectionHeading } from "./ProductPageBits";
import { lifeFaqs } from "@/data/insuranceFaqs";

const plans = [
  { title: "Term Insurance", href: "/life-insurance/term-plan", description: "Pure protection cover, a high sum assured at a relatively lower premium, with no maturity payout if you outlive the term.", icon: ShieldCheck },
  { title: "ULIP (Unit Linked Plan)", href: "/life-insurance/ulip", description: "Combines life cover with market-linked investment in funds you choose. Returns are not fixed and depend on fund performance.", icon: BarChart3 },
  { title: "Participating / Endowment Plans", href: "/life-insurance/participating-bonus-plan", description: "Protection plus a savings component, with bonuses declared by the insurer that may add to your policy's value over time.", icon: FileCheck2 },
  { title: "Child Plans", href: "/life-insurance/child-plan", description: "Designed around a child's future milestones, education or other planned expenses, with payouts structured around key ages.", icon: Users },
  { title: "Retirement / Pension Plans", href: "/life-insurance/retirement-plan", description: "Builds a corpus over your working years, structured to provide a regular payout stream after you retire.", icon: Clock3 },
  { title: "Guaranteed-Return Plans", href: "/life-insurance/guaranteed-plan", description: "Non-linked savings plans structured to give a defined maturity or income benefit, subject to policy terms and premiums paid.", icon: Landmark },
];

const iconColors = ["bg-accent/10 text-accent", "bg-navy/8 text-navy", "bg-navy/8 text-navy", "bg-accent/10 text-accent", "bg-accent/10 text-accent", "bg-navy/8 text-navy"];

const facts: [string, string][] = [
  ["What it covers", "A sum assured payable to your nominee on death during the policy term, as defined in your policy wording, some plan types add a maturity or survival benefit."],
  ["Who it's for", "Anyone with financial dependants, a spouse, children, or parents, or anyone with a loan, business, or long-term goal they want protected against an untimely loss of income."],
  ["Main plan types", "Term insurance, ULIPs, participating/endowment plans, child plans, and retirement/pension plans."],
  ["Premium payment", "Insurers typically offer regular pay, limited pay, or single pay, the options available vary by plan and insurer."],
  ["Nominee & claim", "You name a nominee at proposal stage; on a valid claim, the death benefit is paid as per the policy terms and insurer's claim process."],
  ["What your Solis advisor does", "Walks you through cover adequacy, plan structure and the claim process for each option, and helps you choose a plan matched to your situation."],
];

const comparison = [
  ["Primary purpose", "Pure protection, income replacement for your nominee", "Protection combined with market-linked investment", "Protection combined with a savings component"],
  ["Maturity payout", "None, if you outlive the policy term", "Fund value at maturity, based on market performance", "Sum assured plus any bonuses declared, as per policy terms"],
  ["Investment risk", "Not applicable, no investment component", "Borne by the policyholder; fund value can rise or fall", "Managed by the insurer; bonuses are not fixed in advance"],
  ["Typical use case", "Maximising cover for dependants at a given budget", "For those comfortable with market-linked risk who also want life cover", "For those who prefer an insurer-managed savings element"],
  ["Charges & disclosures", "Simpler charge structure, set out in the policy document", "Fund management, mortality and administration charges disclosed in the fund fact sheet", "Charges built into the premium structure, set out in the policy document"],
];

const choose: [string, string][] = [
  ["What are you protecting against?", "Pure income replacement points toward term insurance; a savings goal alongside protection points toward ULIPs or participating plans."],
  ["How long do you need the cover for?", "Match the policy term to your dependants' timeline, until children are financially independent, or a loan is repaid, for example."],
  ["What's your comfort with market-linked risk?", "ULIPs carry investment risk borne by you; term and participating plans don't ask you to take on that risk directly."],
  ["Who are your dependants?", "A spouse, children's education, ageing parents, or a co-signed loan all affect how much cover makes sense."],
  ["Is your nominee detail current?", "An outdated nominee name or relationship can complicate a claim later, worth checking on any existing policy too."],
  ["Does the payment structure suit your income?", "Regular, limited or single pay each affect your cash flow differently, your Solis advisor can walk through the options."],
];

const coverFactors = [
  "Your current annual income and expected income growth",
  "Outstanding loans, home, vehicle, or business",
  "Number and age of financial dependants",
  "Future goals, children's education, a spouse's retirement",
];

const process: [string, string][] = [
  ["Share your situation", "Your age, income, dependants and what you're looking to protect against."],
  ["Explore relevant plans", "Your Solis advisor lays out suitable options from our partner insurers, with clear, professional guidance."],
  ["Choose, with the details explained", "Cover amount, premium structure, nominee details and charges explained clearly before you decide."],
];

const why = [
  ["Client-Focused Approach", "We put your needs first, providing personalised service and solutions tailored to your specific requirements.", Users],
  ["Competitive Rates", "We work with multiple insurers to secure the best coverage at the most competitive price available.", CircleDollarSign],
  ["Dedicated Support", "Our team of experts is available to provide guidance and assistance whenever you need it.", HeartHandshake],
  ["Simplified Claims", "We make the claims process straightforward and efficient, so you receive prompt settlements.", FileCheck2],
] as const;

const reviews = [
  {
    name: "Arzoo",
    meta: "Term Insurance · Gurugram",
    quote: "I was looking for the right life insurance cover and Leena Ma'am was very helpful throughout the process. She understood my requirements, explained the options clearly, and was always available whenever I had a question.",
  },
  {
    name: "Sunita",
    meta: "Participating Plan · Delhi NCR",
    quote: "My experience with Solis Insurify has been very positive. The guidance during my life insurance purchase was clear and practical. I especially appreciate their ongoing support after the policy purchase, including timely renewal reminders.",
  },
];

const claims: [string, string[]][] = [
  ["Death Claim, Nominee Process", ["Inform the insurer and Solis Insurify, with the policy number on hand.", "Submit the claim form, death certificate and documents specified by the insurer.", "The insurer reviews the claim and settles it as per the policy terms."]],
  ["Maturity & Survival Benefits", ["The insurer typically reaches out as the policy approaches the benefit date.", "Confirm updated bank and KYC details ahead of the payout.", "The benefit is credited as per the policy terms; your advisor can help track the timeline."]],
];

function AdvisorForm() {
  return (
    <LeadForm
      product="Life Insurance"
      formName="Life Insurance — Talk to an advisor"
      idPrefix="life"
      selectLabel="Looking for"
      selectOptions={[
        "Term Insurance",
        "ULIP (Unit Linked Plan)",
        "Participating / Endowment Plan",
        "Child Plan",
        "Retirement / Pension Plan",
        "Not sure, need guidance",
      ]}
      fields={[{ name: "age", label: "Your age", type: "number", inputMode: "numeric", min: 18, max: 80, placeholder: "e.g. 32" }]}
      className="hero-rise rounded-2xl border border-line bg-card p-6 shadow-[0_35px_80px_-45px_color-mix(in_oklab,var(--navy)_65%,transparent)] sm:p-8"
    />
  );
}

export function LifeInsurancePage() {
  return (
    <>
      <Breadcrumb current="Life Insurance" />

      <section id="top" className="relative overflow-hidden bg-navy-deep py-10 lg:py-14">
        <Image src="/images/embrace/family-grass.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-35" />
        <div className="absolute inset-0 bg-navy-deep/75" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1280px] items-start gap-8 px-5 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <div className="py-3 lg:py-7">
            <div className="hero-rise flex flex-wrap gap-2 text-xs font-semibold text-primary-foreground/85">
              {["IRDAI IMF Reg. No. IMF09490920250842", "Term, ULIP, child & retirement plans", "Gurugram office"].map((item, index) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-navy-deep/50 px-3 py-2 backdrop-blur-sm">
                  {index === 0 ? <ShieldCheck className="h-4 w-4 text-accent" /> : index === 1 ? <Check className="h-4 w-4 text-accent" /> : <MapPin className="h-4 w-4 text-accent" />}
                  {item}
                </span>
              ))}
            </div>
            <h1 className="hero-rise mt-7 max-w-3xl text-[2rem] leading-[1.12] text-primary-foreground sm:text-[2.25rem] lg:text-[2.625rem]" style={{ ["--rise-delay" as string]: "100ms" }}>
              <span className="block">Life insurance advice,</span>
              <span className="block italic text-accent">built around your family</span>
            </h1>
            <p className="hero-rise mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg" style={{ ["--rise-delay" as string]: "180ms" }}>
              Your Solis advisor helps you explore term, ULIP, participating, child and retirement life insurance plans from our partner insurers, with the cover amount, premium structure and nominee details explained clearly before you decide.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ ["--rise-delay" as string]: "260ms" }}>
              <a href="#solutions">
                <CTA>Explore life plans</CTA>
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
          <SectionHeading eyebrow="Life insurance solutions" title="Types of life insurance plans" description="Every plan below is issued by our partner insurers. Your Solis advisor can help you understand which structure fits your situation." />
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map(({ title, href, description, icon: Icon }, index) => (
              <article key={title} className="reveal group rounded-[1.25rem] border border-line bg-card p-5" style={{ ["--reveal-delay" as string]: `${index * 70}ms` }}>
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${iconColors[index]} transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110`}>
                  <Icon className="h-5 w-5" />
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
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="reveal grid gap-5 rounded-[1.5rem] border border-line bg-card p-6 sm:grid-cols-[auto_1fr] sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-accent/10 text-accent">
              <Sparkles className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-[1.625rem] text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">What is life insurance?</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Life insurance is a policy under which the insurer pays a sum assured to your nominee if you pass away during the policy term, in exchange for a periodic premium. Plans range from pure protection cover to plans that combine protection with savings or market-linked investment, each structured differently and issued on the terms set out in the policy document.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="At a glance" title="Life insurance, in six facts" />
          <dl className="mt-9 overflow-hidden rounded-[1.25rem] border border-line bg-card">
            {facts.map(([term, detail]) => (
              <div key={term} className="reveal grid gap-2 border-b border-line p-5 last:border-b-0 sm:grid-cols-[15rem_1fr] sm:gap-8 sm:p-6">
                <dt className="font-semibold text-navy">{term}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Figures and descriptions above are general, for context only. Exact terms, charges and benefits are set by each insurer and confirmed in your policy document.</p>
        </div>
      </section>

      <section className="bg-sand py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="Understanding the difference" title="Term insurance vs ULIP vs participating plans" description="This table shows how the three main structures are built, not which one performs better, the right fit depends on your goals, timeline and risk appetite." />
          <div className="mt-9 overflow-x-auto rounded-[1.25rem] border border-line bg-card">
            <table className="w-full min-w-[800px] border-collapse text-left text-sm">
              <thead className="bg-navy-deep text-primary-foreground">
                <tr>
                  {["Structure", "Term Insurance", "ULIP", "Participating / Endowment"].map((h) => (
                    <th key={h} className="p-5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]} className="border-b border-line last:border-b-0">
                    {row.map((cell, index) => (
                      <td key={cell} className={`p-5 align-top leading-relaxed ${index === 0 ? "font-semibold text-navy" : "text-muted-foreground"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">A ULIP&apos;s returns are subject to market risk, see the ULIP disclosure near the bottom of this page before considering that option.</p>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="How to choose" title="How to choose the right life insurance plan" />
          <div className="mt-9 grid gap-x-10 lg:grid-cols-2">
            {choose.map(([title, body], index) => (
              <article key={title} className="reveal group grid grid-cols-[auto_1fr] gap-4 border-t border-line py-6">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-sm font-semibold text-primary-foreground transition group-hover:bg-accent">{index + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="reveal mt-8 grid gap-8 rounded-[1.5rem] bg-navy-deep p-7 text-primary-foreground lg:grid-cols-[0.85fr_1.15fr] lg:p-10">
            <div>
              <Eyebrow>Cover adequacy</Eyebrow>
              <h2 className="mt-4 text-[1.625rem] leading-tight sm:text-[1.75rem] lg:text-[2rem]">How much life cover do I need?</h2>
              <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">There&apos;s no single fixed figure. A sensible sum assured is usually sized around what your dependants would need to replace your income and clear major obligations.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {coverFactors.map((factor) => (
                <li key={factor} className="flex gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-4 text-sm leading-relaxed">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="How Solis Insurify helps" title="From your first question to a policy that fits" />
          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {process.map(([title, body], index) => (
              <article key={title} className="reveal group relative rounded-[1.25rem] border border-line bg-card p-6">
                <span className="font-display text-4xl font-bold text-accent/50">0{index + 1}</span>
                <h3 className="mt-5 text-lg text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-10 text-primary-foreground lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="reveal max-w-3xl">
            <Eyebrow>Claim support for life insurance</Eyebrow>
            <h2 className="mt-4 text-[1.625rem] leading-tight sm:text-[1.75rem] lg:text-[2rem]">Standing with your nominee when it matters most</h2>
            <p className="mt-5 leading-relaxed text-primary-foreground/70">A life insurance claim is usually handled by your nominee at a difficult time. Your Solis advisor can guide your nominee through the documentation and process with the insurer.</p>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {claims.map(([title, items]) => (
              <article key={title} className="reveal rounded-[1.25rem] border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                <h3 className="text-lg font-semibold text-primary-foreground">{title}</h3>
                <ol className="mt-5 space-y-4">
                  {items.map((item, index) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-primary-foreground/70">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground">{index + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-primary-foreground/15 p-4 text-xs leading-relaxed text-primary-foreground/60">Your Solis advisor helps your nominee understand which documents are needed and follows up through the process. Claim approval and the amount settled rest with the insurer, in line with your policy&apos;s terms and conditions.</p>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading eyebrow="Why Solis Insurify" title="Why choose Solis Insurify" description="Exceptional service and tailored solutions that meet your needs." />
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(([title, body, Icon], index) => (
              <article key={title} className="reveal rounded-[1.25rem] border border-line bg-card p-6" style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}>
                <Icon className="h-7 w-7 text-accent" />
                <h3 className="mt-5 text-lg text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
          <div className="reveal mt-8 flex items-start gap-4 rounded-xl bg-sand p-5">
            <Home className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
            <p className="text-sm leading-relaxed text-navy">Our office is in Sector 44, Gurugram, with in-person appointments available on request. Wherever you&apos;re based, your Solis advisor is reachable by phone, video call or WhatsApp.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <SectionHeading eyebrow="What clients say" title="Real experiences, from real families" />
          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {reviews.map((review) => (
              <figure key={review.name} className="reveal rounded-[1.25rem] border border-line bg-card p-7">
                <div className="text-lg text-accent" aria-label="Rated 5 out of 5">
                  ★★★★★
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-ink/80">“{review.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <span className="font-semibold text-navy">{review.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">{review.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Shared with client consent. Individual experiences vary by policy and circumstance.</p>
        </div>
      </section>

      <section className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="text-center">
            <SectionHeading eyebrow="Frequently asked" title="Life insurance questions people ask us" />
          </div>
          <FaqList faqs={lifeFaqs} />
        </div>
      </section>

      <RelatedLinks
        items={[
          ["Health Insurance", "/health-insurance"],
          ["Personal Accident", "/personal-accidental"],
          ["Group Insurance", "/group-insurance"],
          ["Travel Insurance", "/travel-insurance"],
          ["Insurance Awareness", "/insurance-awareness"],
          ["Advisory Services", "/advisory-services"],
          ["Contact Us", "/contact-us"],
          ["Back to Home", "/"],
        ]}
      />

      <section className="bg-background py-12">
        <div className="mx-auto max-w-[1280px] space-y-4 px-5 lg:px-8">
          <div className="flex gap-4 rounded-xl border border-line bg-card p-5">
            <ShieldCheck className="h-6 w-6 shrink-0 text-accent" />
            <div>
              <h2 className="text-sm font-semibold text-navy">Important, Unit Linked Insurance Plans (ULIPs)</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Unit Linked Insurance Plans are different from traditional life insurance products and are subject to market risk. The NAV of units may go up or down based on fund performance and factors influencing capital markets. Solis Insurify does not offer investment advice. Please read the sales brochure, fund fact sheets and policy wording carefully before purchasing a ULIP.</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-xl border border-line bg-card p-5">
            <CircleDollarSign className="h-6 w-6 shrink-0 text-accent" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              <strong className="text-navy">On tax treatment:</strong> Premiums may qualify for a deduction under Section 80C under the old tax regime, and payouts may be exempt under Section 10(10D), both subject to conditions. Please ask your Solis advisor or a tax professional to confirm what applies to your policy, as tax laws are subject to change.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
