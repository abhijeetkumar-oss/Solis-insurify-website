import { JourneyStep } from "./JourneyStep";

const benefits = [
  { title: "Enhanced Employee Retention", body: "Boost hiring and loyalty with valuable insurance benefits." },
  { title: "Cost-Effective Coverage", body: "Lower premiums and broader protection through group plans." },
  { title: "Hassle-Free Administration", body: "Simplified claims and processes that keep HR efficient." },
];

const groupProducts = ["Term Life", "Health (New Business)", "Personal Accidental", "Top-up Health"];

const businessSolutions = [
  "Fire",
  "Marine",
  "Home",
  "Cyber Risk",
  "Professional Indemnity",
  "Shop & Business",
  "Workmen's Compensation",
  "Credit",
];

export function Business() {
  return (
    <section id="business" className="border-t border-line bg-section-peach py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <JourneyStep index={3} label="Cover for teams and businesses" />

        <div className="mt-10 max-w-3xl">
          <h2 className="reveal text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">
            Cover for teams and businesses
          </h2>
          <p className="reveal mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Health coverage made collective, secure your team with trusted group cover.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="reveal rounded-2xl border border-line bg-card p-6"
              style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
            >
              <h3 className="text-lg text-navy">{b.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="reveal rounded-[1.75rem] bg-navy-deep p-7 text-white lg:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Group insurance products</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {groupProducts.map((p) => (
                <li key={p} className="rounded-full bg-white/10 px-4 py-2 text-sm">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-base leading-relaxed text-white/70">
              Group plans are customisable by headcount, sum insured and add-ons. Premiums are
              calculated on group size, age mix and claims history, and employer contributions carry
              tax benefits.
            </p>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Who it is for</p>
            <p className="mt-3 text-base text-white/80">
              Startups &amp; SMEs · Corporates · Factories and workshops · Trusts and associations
            </p>
          </div>

          <div className="reveal rounded-[1.75rem] border border-line bg-card p-7 lg:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Business &amp; specialised solutions</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {businessSolutions.map((s) => (
                <li key={s} className="flex gap-2.5 text-base text-navy">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
