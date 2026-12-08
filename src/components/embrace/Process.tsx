import { JourneyStep } from "./JourneyStep";

const steps = [
  {
    step: "Initial Consultation",
    body: "We begin with a comprehensive conversation to understand your situation, goals and concerns, the foundation for any personalised recommendation.",
    points: ["In-depth discussion of your current situation", "Identification of key risk areas", "Assessment of existing coverage"],
  },
  {
    step: "Risk Analysis & Strategy",
    body: "Our experts analyse your risk profile in detail and develop a strategy that closes the gaps between what you have and what you need.",
    points: ["Detailed risk assessment", "Gap analysis of current coverage", "Custom strategy development"],
  },
  {
    step: "Solutions & Implementation",
    body: "We present tailored options across insurers and guide you through implementation, then stay on for servicing, renewals and claims.",
    points: ["Comparison of customised options", "Clear explanation of coverage and benefits", "Application, onboarding and claims support"],
  },
];

export function Process() {
  return (
    <section id="process" className="border-y border-line bg-section-ice py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <JourneyStep index={6} label="How we work with you" />
        <div className="mt-10 w-full">
          <div className="max-w-5xl">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-accent">The right place for the right advice</p>
            <h2 className="reveal mt-5 text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">
              Insurance decisions should be driven by your needs, risks and future goals, not by
              fear, pressure or sales targets.
            </h2>
            <p className="reveal mt-4 text-base leading-relaxed text-muted-foreground">We follow a structured process on every engagement.</p>
          </div>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((item, i) => (
            <li
              key={item.step}
              className="reveal group flex h-full flex-col rounded-[1.75rem] border border-line bg-card p-7"
              style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy-deep font-display text-lg font-bold text-accent transition-transform duration-300 group-hover:scale-110">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-lg text-navy">{item.step}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.body}</p>
              <div className="my-5 h-px w-full bg-line" />
              <ul className="grid flex-1 gap-2">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="reveal mt-10 font-display text-lg font-bold text-navy">
          Right Place. Right Advice. <span className="text-accent">Right Protection.</span>
        </p>
      </div>
    </section>
  );
}
