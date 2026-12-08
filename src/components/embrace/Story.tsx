"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CTA } from "./Button";

/** Lightweight scroll offset for subtle parallax. */
function useParallax(ref: React.RefObject<HTMLElement | null>, strength = 0.12) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translate3d(0, ${(-progress * strength * 100).toFixed(2)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, strength]);
}

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref, 0.18);

  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <div ref={ref} className="absolute inset-0 -top-16 -bottom-16 will-change-transform">
        <Image
          src="/images/embrace/story.jpg"
          alt="A father and his young daughter walking together at sunset"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy-deep/70 to-navy-deep/25" />

      <div className="relative mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-28">
        <div className="max-w-xl">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-accent">Building a smarter future for insurance</p>
          <h2
            className="reveal mt-5 text-[1.625rem] leading-tight text-white sm:text-[1.75rem] lg:text-[2rem]"
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            Protect What Matters. Advise What Matters. Build Relationships That Matter.
          </h2>
          <p
            className="reveal mt-6 text-base leading-relaxed text-white/75 sm:text-lg"
            style={{ ["--reveal-delay" as string]: "240ms" }}
          >
            Insurance in India is still bought under pressure more often than it is chosen with
            care. We are building the alternative, advice first, technology behind it, and a
            relationship that lasts well past the sale.
          </p>
          <div className="reveal mt-9" style={{ ["--reveal-delay" as string]: "340ms" }}>
            <a href="#contact">
              <CTA variant="ghost">Consult an Advisor</CTA>
            </a>
          </div>
        </div>

        <dl className="reveal mt-16 grid gap-6 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Trust", d: "Built on four decades of group heritage." },
            { t: "Advice", d: "Client-first recommendations, always." },
            { t: "Innovation", d: "Technology that makes advice faster." },
            { t: "Access", d: "13+ insurers under one advisory roof." },
          ].map((p) => (
            <div key={p.t}>
              <dt className="font-display text-xl font-bold text-white">{p.t}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/70">{p.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
