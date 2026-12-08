import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Faq } from "@/data/insuranceFaqs";

export function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{children}</p>;
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="reveal max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-[1.625rem] leading-tight text-navy-deep sm:text-[1.75rem] lg:text-[2rem]">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}

export function Breadcrumb({ current }: { current: string }) {
  return (
    <div className="border-b border-line bg-card pt-24">
      <div className="mx-auto flex max-w-[1280px] items-center gap-2 px-5 py-4 text-sm text-muted-foreground lg:px-8">
        <Link href="/" className="transition-colors hover:text-accent">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-navy">{current}</span>
      </div>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="mt-9 divide-y divide-line overflow-hidden rounded-[1.25rem] border border-line bg-card">
      {faqs.map(({ question, answer }, index) => (
        <details key={question} className="group p-5 sm:p-6" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-navy">
            <span>{question}</span>
            <span className="text-xl text-accent transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function RelatedLinks({ items }: { items: [string, string][] }) {
  return (
    <section className="bg-sand py-10 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <SectionHeading eyebrow="Explore further" title="Related insurance solutions" />
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([item, href]) => (
            <a
              key={item}
              href={href}
              className="group flex items-center justify-between rounded-xl border border-line bg-card p-5 font-semibold text-navy transition hover:border-accent hover:text-accent"
            >
              {item}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
