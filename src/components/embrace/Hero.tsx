import Image from "next/image";
import { ComparePlans } from "./ComparePlans";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-section-ice pt-[5.75rem] lg:min-h-svh lg:pt-[5.75rem]">
      <Image
        src="/images/embrace/solis-hero-protection-bg.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[42%_center] sm:object-center"
      />
      <div className="absolute inset-0 bg-background/35 lg:bg-background/10" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-7 px-5 pb-9 pt-6 sm:pb-11 sm:pt-9 lg:min-h-[calc(100svh-5.75rem)] lg:flex-row lg:items-stretch lg:gap-14 lg:px-8 lg:pb-10 lg:pt-9">
        <div className="relative z-10 max-w-[38rem] py-2 lg:basis-[51%] lg:self-start lg:pt-3 lg:pb-0">
          <h1
            className="hero-rise text-[2.55rem] font-bold leading-[1.04] text-navy-deep sm:text-[3.2rem] lg:text-[3.65rem]"
            style={{ ["--rise-delay" as string]: "120ms" }}
          >
            Insuring Trust,
            <span className="block text-accent">Ensuring Care.</span>
          </h1>

          <p
            className="hero-rise mt-5 text-lg font-bold text-navy sm:text-xl lg:text-[1.35rem]"
            style={{ ["--rise-delay" as string]: "200ms" }}
          >
            Right Protection. Right Advice. Right Time.
          </p>

          <p
            className="hero-rise mt-4 max-w-[36rem] text-base leading-[1.65] text-navy/80 sm:text-lg lg:text-base"
            style={{ ["--rise-delay" as string]: "260ms" }}
          >
            A modern insurance advisory company backed by the four-decade legacy of the MANCHANDA
            Group. We help individuals, families and businesses across India choose the right cover,
            from 13+ leading insurers, with advice that puts the client first.
          </p>
        </div>

        <div
          className="hero-rise relative z-10 self-center lg:mt-2 lg:basis-[49%]"
          style={{ ["--rise-delay" as string]: "360ms" }}
        >
          <ComparePlans />
          <a href="#contact" className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-accent">
            Prefer talking first? Book a 15-min call with an advisor →
          </a>
        </div>
      </div>
    </section>
  );
}
