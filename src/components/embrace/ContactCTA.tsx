import { CTA } from "./Button";
import { LeadForm } from "./LeadForm";

/**
 * Closing "talk to us" band with the advisor callback form. The site-wide
 * footer (links, IRDAI disclosures) is rendered by the shared Layout.
 */
export function ContactCTA({ formName, quoteHref = "#contact-form" }: { formName: string; quoteHref?: string }) {
  return (
    <section id="contact" className="bg-navy-deep py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <h2 className="reveal mx-auto max-w-3xl text-[1.625rem] leading-tight text-white sm:text-[1.75rem] lg:text-[2rem] lg:mx-0">
              Ready to simplify your insurance search
            </h2>
            <p
              className="reveal mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg lg:mx-0"
              style={{ ["--reveal-delay" as string]: "120ms" }}
            >
              Speak to an advisor about the cover that fits your family, your team or your business.
              Share a few details and your Solis advisor will call you back.
            </p>
            <div
              className="reveal mt-9 flex flex-wrap justify-center gap-3 lg:justify-start"
              style={{ ["--reveal-delay" as string]: "220ms" }}
            >
              <a href={quoteHref}>
                <CTA>Request a Quote</CTA>
              </a>
              <a href="tel:+919899476000">
                <CTA variant="ghost">Call +91 98994 76000</CTA>
              </a>
            </div>
            <p className="reveal mt-5 text-xs leading-relaxed text-white/50 lg:mx-0" style={{ ["--reveal-delay" as string]: "300ms" }}>
              Mon to Sat: 10:00 AM to 6:30 PM. IRDAI-registered Insurance Marketing Firm, Licence No. IMF09490920250842.
            </p>
          </div>

          <LeadForm
            product="Expert Advice"
            formName={formName}
            idPrefix="contact"
            anchorId="contact-form"
            selectLabel="I'm interested in"
            selectOptions={[
              "Life Insurance",
              "Health Insurance",
              "Motor Insurance",
              "Travel Insurance",
              "Personal Accident",
              "Group / Business Insurance",
              "Not sure, need guidance",
            ]}
            className="rounded-2xl bg-card p-6 text-left shadow-[0_35px_80px_-45px_color-mix(in_oklab,var(--navy)_65%,transparent)] sm:p-8"
          />
        </div>
      </div>
    </section>
  );
}
