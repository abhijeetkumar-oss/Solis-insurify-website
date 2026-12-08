import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { JourneyStep } from "./JourneyStep";

const solutions = [
  {
    name: "Life Insurance",
    line: "A plan that grows with your needs and safeguards your family's financial future.",
    price: "From ₹475 / month*",
    image: "/images/embrace/life.jpg",
    alt: "Young Indian parents at home with their baby",
    href: "/life-insurance",
  },
  {
    name: "Health Insurance",
    line: "Cashless treatment, cover for hospital bills and tax benefits under Section 80D.",
    price: "From ₹399 / month*",
    image: "/images/embrace/health.jpg",
    alt: "An Indian woman walking with her elderly mother in a hospital corridor",
    href: "/health-insurance",
  },
  {
    name: "Motor Insurance",
    line: "Protect your vehicle against accident, theft and third-party liability.",
    price: "From ₹15,000 / year*",
    image: "/images/embrace/motor.jpg",
    alt: "An Indian family loading their car on a city street at dusk",
    href: "/motor-insurance",
  },
  {
    name: "Travel Insurance",
    line: "Safety, comfort and coverage that travel with you, wherever you go.",
    price: "From ₹2,499 / intl. trip*",
    image: "/images/embrace/travel.jpg",
    alt: "An Indian couple with luggage and passports at an airport",
    href: "/travel-insurance",
  },
];

const more = [
  {
    name: "Personal Accident",
    line: "Shield yourself against life's sudden shocks, disability and income loss.",
    price: "From ₹999 / year*",
    href: "/personal-accidental",
  },
  {
    name: "Group Insurance",
    line: "Collective health, life and accident cover for teams and organisations.",
    price: "Custom-quoted for teams",
    href: "/group-insurance",
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="border-t border-line bg-section-peach py-10 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <JourneyStep index={2} label="Protection for every stage of life" />

        <div className="reveal mt-6 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Protection for every stage of life</p>
          <h2 className="mt-3 text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">
            Personal insurance, sourced across 13+ insurers.
          </h2>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item, i) => (
            <article
              key={item.name}
              className="reveal group relative overflow-hidden rounded-[1.75rem] bg-navy-deep"
              style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={1024}
                height={1280}
                loading="lazy"
                className="h-[20rem] w-full object-cover opacity-90 transition-transform duration-[900ms] ease-out group-hover:scale-105 lg:h-[23rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-lg text-white">{item.name}</h3>
                <p className="mt-1 text-sm font-semibold text-accent">{item.price}</p>
                <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100 group-focus-within:max-h-32 group-focus-within:opacity-100">
                  {item.line}
                </p>
                <a href={item.href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-white">
                  Consult an Advisor
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {more.map((item, i) => (
            <a
              key={item.name}
              href={item.href}
              className="reveal group block rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-accent"
              style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
            >
              <h3 className="text-lg text-navy">{item.name}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{item.price}</p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.line}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors group-hover:text-navy">
                View details <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>

        <p className="reveal mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Health cover is offered as both New Business and Port Business, you can start fresh or
          move an existing policy across without losing accrued benefits.
          <span className="mt-2 block">*Indicative starting premiums. T&amp;C apply.</span>
        </p>
      </div>
    </section>
  );
}
