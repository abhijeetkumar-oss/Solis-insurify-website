const values = [
  { title: "Integrity", body: "We prioritise your best interests in every interaction. Our suggestions are based on what is right for you, not on what is most profitable for us." },
  { title: "Transparency", body: "Clear, understandable insurance solutions with full disclosure on policies, coverage and costs. No hidden fees, no confusing jargon." },
  { title: "Commitment to Client", body: "Our relationship does not end when you sign a policy. We stay with you for the long term so your cover evolves as your needs do." },
  { title: "Social Responsibility", body: "We work toward social good, focusing on underserved communities and insurance education, because everyone deserves peace of mind." },
];

export function Values() {
  return (
    <section id="values" className="border-t border-line bg-section-mint py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="reveal max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">What drives us</p>
            <h2 className="mt-4 text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">Our mission</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              To make insurance simple, transparent and accessible, so every family and business
              in India can protect what matters most.
            </p>
            <p className="mt-3 font-display text-lg font-bold text-navy">Protect. Advise. Build Relationships.</p>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <li
                key={v.title}
                className="reveal group rounded-2xl border border-line bg-card p-5"
                style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-110">
                  0{i + 1}
                </span>
                <div className="mt-5 min-w-0">
                  <h3 className="text-xl text-navy">{v.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{v.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
