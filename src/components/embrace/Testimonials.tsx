"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Manpreet Kaur",
    category: "Motor Insurance",
    city: "Gurugram",
    quote:
      "Renewing my motor insurance with Solis Insurify was quite hassle-free. Pardeep Sir was always available to assist whenever I had any questions, while the Solis Insurify team kept me updated with timely renewal reminders. The overall process was smooth and convenient.",
  },
  {
    name: "Karan Dagar",
    category: "Health Insurance",
    city: "Gurugram",
    quote:
      "I got my health insurance through Solis Insurify and had a good experience with the entire process. Jatinder Sir explained the policy details clearly and helped me understand the coverage before making a decision. His support made the process much easier.",
  },
  {
    name: "Vikram Singhania",
    category: "Life Insurance",
    city: "Gurugram",
    quote:
      "I had a smooth experience with Solis Insurify while choosing life insurance for my family. The team was helpful and explained things clearly. I also appreciated the guidance from Meghna Ma'am, whose professional approach and oversight gave me confidence throughout the process.",
  },
  {
    name: "Nisha Chaudhary",
    category: "Travel Insurance",
    city: "Gurugram",
    quote:
      "I needed travel insurance for an upcoming trip and Solis Insurify made the process straightforward. The team explained the relevant coverage clearly and helped me understand the policy before purchasing. The process was quick, simple, and well supported.",
  },
  {
    name: "Arzoo",
    category: "Life Insurance",
    city: "Gurugram",
    quote:
      "I was looking for the right life insurance cover and Leena Ma'am was very helpful throughout the process. She understood my requirements, explained the options clearly, and was always available whenever I had a question. The overall experience was simple and hassle-free.",
  },
  {
    name: "Priya Sharma",
    category: "Life Insurance",
    city: "Gurugram",
    quote:
      "We took a term plan for our family through Solis. What stood out was the patience — every plan was laid out plainly before we picked one.",
  },
  {
    name: "Sunita",
    category: "Life Insurance",
    city: "Gurugram",
    quote:
      "My experience with Solis Insurify has been very positive. The guidance during my life insurance purchase was clear and practical. I especially appreciate their ongoing support after the policy purchase, including timely renewal reminders and the availability of their advisors whenever assistance is needed.",
  },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-label="Rated 5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-accent" aria-hidden="true">
          <path d="M10 1.6l2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      if (paused) return;
      const card = el.querySelector<HTMLElement>("[data-card]");
      const step = card ? card.offsetWidth + 20 : 340;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
    }, 4200);

    return () => window.clearInterval(id);
  }, [paused]);

  const nudge = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 20 : 340;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="bg-section-mint py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
          <div className="reveal min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Real customer feedback</p>
            <h2 className="mt-5 text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">What our clients say.</h2>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => nudge(dir)}
                aria-label={dir === -1 ? "Previous testimonials" : "Next testimonials"}
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-navy"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {dir === -1 ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] lg:px-[max(2rem,calc((100vw-1280px)/2+2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((t) => (
          <figure
            key={t.name}
            data-card
            className="group flex h-[30rem] w-[19rem] shrink-0 snap-start flex-col rounded-[1.5rem] border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(20,20,70,0.5)] sm:w-[22rem]"
          >
            <Stars />
            <blockquote className="mt-5 flex-1 text-base leading-relaxed text-ink/80">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex min-h-20 min-w-0 items-center gap-3 border-t border-line pt-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy font-display text-base font-bold text-white">
                {t.name.charAt(0)}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-navy">{t.name}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {t.category} · {t.city}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
