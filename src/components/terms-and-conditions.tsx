// app/terms-and-conditions/page.tsx
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Solis Insurify IMF Pvt. Ltd.",
  description:
    "Read the Terms & Conditions for using Solis Insurify IMF Pvt. Ltd.'s website and services as a licensed insurance broker.",
};

const TermsAndConditionsPage = () => {
  const IRDAI_LICENCE = "IMF09490920250842"; // TODO: replace with your actual licence no.

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-[#2D3691] mb-6">Terms and Conditions</h1>

        <p className="mb-6 text-gray-700 leading-relaxed">
          Welcome to <strong>Solis Insurify IMF Pvt. Ltd.</strong> By accessing or using our
          website, services or communication channels, you agree to comply with these Terms &amp; Conditions
          (“Terms”). Please read them carefully before using our services.
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          {/* 1. Nature of Services */}
          <section>
            <h2 className="text-xl font-semibold mb-2">1. Nature of Services</h2>
            <p className="mb-3">
              We operate as a licensed insurance marketing firm under the Insurance Regulatory and Development Authority
              of India (IRDAI), Licence No: <strong>{IRDAI_LICENCE}</strong>.
            </p>
            <p className="mb-3">
              Our role is to provide information, comparisons and assistance in selecting insurance products
              offered by various insurers.
            </p>
            <p>
              We do not collect or process any premium payments. All payments are made directly on the respective
              insurance company’s official website.
            </p>
          </section>

          {/* 2. No Financial Transactions */}
          <section>
            <h2 className="text-xl font-semibold mb-2">2. No Financial Transactions on Our Platform</h2>
            <p>
              You acknowledge that all financial transactions occur solely between you and the insurer through
              their official payment channels.
            </p>
          </section>

          {/* 3. Accuracy of Information */}
          <section>
            <h2 className="text-xl font-semibold mb-2">3. Accuracy of Information</h2>
            <p className="mb-3">
              While we strive to provide accurate, up-to-date information, product details, terms and premiums
              are provided by insurers and are subject to change.
            </p>
            <p className="mb-3">
              We are not liable for discrepancies, omissions or delays in updating content.
            </p>
            <p>
              It is your responsibility to verify all information with the insurer before making a purchase.
            </p>
          </section>

          {/* 4. Third-Party Links */}
          <section>
            <h2 className="text-xl font-semibold mb-2">4. Third-Party Links</h2>
            <p className="mb-3">
              Our website may contain links to third-party (insurer) websites. These links are provided for your
              convenience.
            </p>
            <p className="mb-3">
              We do not control, endorse or take responsibility for the content, policies or security of these
              third-party websites.
            </p>
            <p>Your interactions with these websites are governed by their respective Terms &amp; Privacy Policies.</p>
          </section>

          {/* 5. Limitation of Liability */}
          <section>
            <h2 className="text-xl font-semibold mb-2">5. Limitation of Liability</h2>
            <p className="mb-3">
              We are not responsible for any direct, indirect or consequential losses arising from your use of our
              services, reliance on information or dealings with insurers.
            </p>
            <p>Any disputes related to policy issuance, claims or payments must be addressed directly with the concerned insurer.</p>
          </section>

          {/* 6. User Obligations */}
          <section>
            <h2 className="text-xl font-semibold mb-2">6. User Obligations</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate and truthful information when interacting with us.</li>
              <li>Use our website only for lawful purposes.</li>
              <li>Do not attempt to access, alter or misuse our systems or data.</li>
            </ul>
          </section>

          {/* 7. Data Privacy */}
          <section>
            <h2 className="text-xl font-semibold mb-2">7. Data Privacy</h2>
            <p>
              Your personal data is collected and processed as per our{" "}
              <a href="/privacy-policy" className="text-[#2D3691] underline">
                Privacy Policy
              </a>
              . By using our services, you consent to our data handling practices outlined there.
            </p>
          </section>

          {/* 8. Regulatory Compliance */}
          <section>
            <h2 className="text-xl font-semibold mb-2">8. Regulatory Compliance</h2>
            <p>
              We comply with all applicable laws and IRDAI regulations. If required, we may disclose your
              information to regulatory authorities without prior notice.
            </p>
          </section>

          {/* 9. Changes to Terms */}
          <section>
            <h2 className="text-xl font-semibold mb-2">9. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Continued use of our services constitutes
              acceptance of the updated Terms.
            </p>
          </section>

          {/* 10. Governing Law & Jurisdiction */}
          <section>
            <h2 className="text-xl font-semibold mb-2">10. Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive
              jurisdiction of the courts in Gurugram, Haryana.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
            <address className="not-italic mt-3 space-y-1">
              <p><strong>Solis Insurify IMF Pvt. Ltd.</strong></p>
              <p>IRDAI Licence No: <strong>{IRDAI_LICENCE}</strong></p>
              <p>Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</p>
              <p>
                Email:{" "}
                <a href="mailto:solis@solisinsurify.in" className="text-[#2D3691] underline">
                  solisinsurify@solisinsurify.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a href="tel:+919899476000" className="text-[#2D3691] underline">
                  +91 9899476000
                </a>
              </p>
              <p>
                Website:{" "}
                <a href="/" className="text-[#2D3691] underline">
                  www.solisinsurify.com
                </a>
              </p>
            </address>
          </section>
        </div>
      </div>
    </section>
  );
};

export default TermsAndConditionsPage;