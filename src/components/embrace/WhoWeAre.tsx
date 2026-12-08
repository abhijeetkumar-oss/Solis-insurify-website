import Image from "next/image";

const pillars = [
  { title: "Trusted Protection", body: "Safeguarding what matters most to you." },
  { title: "Client First", body: "Your needs drive our solutions." },
];

const capabilities = [
  "Client-first advice",
  "Personalised solutions",
  "Multi-insurer access",
  "Transparent recommendations",
  "Claims assistance",
  "Technology-enabled service",
];

const trust = [
  { title: "IRDAI-Registered Agents", body: "Licence IMF09490920250842" },
  { title: "Customer Satisfaction", body: "Service-led, relationship-driven" },
  { title: "A+ Rated Services", body: "Advisory, servicing and claims" },
  { title: "Transparent Pricing", body: "No hidden fees, no jargon" },
];

const choose = [
  { title: "Client-Focused Approach", body: "We put your needs first, providing personalised service and solutions tailored to your specific requirements." },
  { title: "Competitive Rates", body: "We work with multiple insurers to secure the best coverage at the most competitive price available." },
  { title: "Dedicated Support", body: "Our team of experts is available to provide guidance and assistance whenever you need it." },
  { title: "Simplified Claims", body: "We make the claims process straightforward and efficient, so you receive prompt settlements." },
];

const figures = [
  { value: "13+", label: "Insurer partners" },
  { value: "7", label: "Product categories" },
  { value: "6", label: "Advisory domains" },
  { value: "1980", label: "Group heritage" },
];

export function WhoWeAre() {
  return (
    <section id="about" className="bg-background py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-accent">Who we are</p>
            <h2 className="reveal mt-5 text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">
              Solis Insurify IMF Pvt. Ltd. is an IRDAI-registered Insurance Marketing Firm.
            </h2>
            <p className="reveal mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We offer financial security to individuals, families and businesses through trusted
              insurance solutions. Insurance is not about buying a policy. It is about getting the{" "}
              <span className="font-semibold text-navy">right advice</span> before an important
              protection decision.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {pillars.map((p, i) => (
                <div
                  key={p.title}
                  className="reveal rounded-2xl border border-line bg-card p-6"
                  style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
                >
                  <h3 className="text-lg text-navy">{p.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>

            <ul className="reveal mt-8 flex flex-wrap gap-2.5">
              {capabilities.map((c) => (
                <li key={c} className="rounded-full border border-line bg-sand px-4 py-2 text-sm text-navy">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal-scale overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-50px_rgba(20,20,70,0.5)]">
            <Image
              src="/images/embrace/family-savings.jpg"
              alt="An Indian family saving money together in a piggy bank at home"
              width={700}
              height={600}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-14">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-accent">Why clients trust us</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t, i) => (
              <div
                key={t.title}
                className="reveal rounded-2xl border border-line bg-card p-6"
                style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
              >
                <h3 className="text-base text-navy">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="why" className="mt-12 grid gap-12 border-t border-line pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Why choose Solis Insurify</p>
            <h2 className="mt-5 text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">
              Exceptional service and tailored solutions that meet your needs.
            </h2>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8">
              {figures.map((f) => (
                <div key={f.label}>
                  <dt className="font-display text-2xl font-bold text-navy sm:text-3xl">{f.value}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{f.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-muted-foreground">IRDAI-registered Insurance Marketing Firm IMF09490920250842</p>
          </div>

          <div>
            {choose.map((point, i) => (
              <div
                key={point.title}
                className="reveal group grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t border-line py-8 first:border-t-0 first:pt-0 sm:gap-8"
                style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
              >
                <span className="font-display text-lg font-bold text-accent/80 transition-transform duration-500 group-hover:-translate-y-0.5">
                  0{i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl text-navy sm:text-2xl">{point.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
