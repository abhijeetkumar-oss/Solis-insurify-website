import Image from "next/image";

type Insurer = { name: string; logo: string; logoClassName?: string };

const P = "/images/embrace/partners";

const insurers: Insurer[] = [
  { name: "Care Health Insurance", logo: `${P}/care-health.png` },
  { name: "Niva Bupa Health Insurance", logo: `${P}/niva-bupa.png` },
  { name: "Aditya Birla Capital", logo: `${P}/aditya-birla-capital.webp` },
  { name: "ICICI Prudential Life Insurance", logo: `${P}/icici-prudential-life.jpg` },
  { name: "IndiaFirst Life Insurance", logo: `${P}/indiafirst-life.png` },
  { name: "HDFC Life", logo: `${P}/hdfc-life.jpg`, logoClassName: "scale-[1.35]" },
  { name: "TATA AIG Insurance", logo: `${P}/tata-aig.png` },
  { name: "ICICI Lombard General Insurance", logo: `${P}/icici-lombard.png` },
  { name: "Bajaj General Insurance", logo: `${P}/bajaj-general.png` },
  { name: "HDFC ERGO", logo: `${P}/hdfc-ergo.png` },
  { name: "SBI General Insurance", logo: `${P}/sbi-general-new.jpg`, logoClassName: "scale-[1.25]" },
  { name: "IndusInd General Insurance", logo: `${P}/indusind-general.png` },
  { name: "Bajaj Allianz Life", logo: `${P}/bajaj-life.jpg` },
];

const meaning = [
  { title: "We compare the market", body: "Cover, exclusions, claim record and price." },
  { title: "No single-insurer bias", body: "We are not tied to one company's product book." },
  { title: "One point of contact", body: "We service the policy, whichever insurer you pick." },
];

const rowOne = insurers.slice(0, 7);
const rowTwo = insurers.slice(7);

function Chip({ insurer }: { insurer: Insurer }) {
  return (
    <div className="group/chip mx-2 grid h-20 w-44 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-card px-4 py-3 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_40px_-30px_rgba(20,20,70,0.6)] sm:h-24 sm:w-52">
      <Image
        src={insurer.logo}
        alt={`${insurer.name} logo`}
        width={200}
        height={64}
        loading="lazy"
        className={`max-h-14 w-full object-contain transition-transform duration-500 group-hover/chip:scale-105 sm:max-h-16 ${insurer.logoClassName ?? ""}`}
      />
    </div>
  );
}

function Row({ items, reverse }: { items: Insurer[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-mask group overflow-hidden py-2">
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        {loop.map((insurer, i) => (
          <Chip key={`${insurer.name}-${i}`} insurer={insurer} />
        ))}
      </div>
    </div>
  );
}

export function Insurers() {
  return (
    <section id="insurers" className="overflow-hidden border-y border-line bg-section-ice py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 text-center lg:px-8">
        <p className="reveal text-sm font-semibold uppercase tracking-[0.2em] text-accent">13+ insurance partners</p>
        <h2 className="reveal mt-4 text-3xl font-bold leading-tight text-navy-deep sm:text-4xl lg:text-[2.75rem]">
          Trusted by leading insurers
        </h2>
      </div>

      <div className="reveal mt-10 [&:hover_.marquee-track]:[animation-play-state:paused] [&:hover_.marquee-track-reverse]:[animation-play-state:paused]">
        <Row items={rowOne} />
        <Row items={rowTwo} reverse />
      </div>

      <div className="mx-auto mt-10 max-w-[1280px] px-5 lg:px-8">
        <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-navy/60">
          What multi-insurer access means for you
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {meaning.map((m, i) => (
            <div
              key={m.title}
              className="reveal rounded-2xl border border-line bg-card p-6"
              style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
            >
              <h3 className="text-lg text-navy">{m.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
