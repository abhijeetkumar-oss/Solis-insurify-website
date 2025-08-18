"use client";
import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-[#2D3691] mb-6">
          Privacy Policy
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed">
          Solis Insurify IMF Pvt. Ltd. respects your privacy and is committed to
          safeguarding your personal information. This Privacy Policy explains
          how we collect, use and protect the information you provide when using
          our services as an insurance broker.
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          {/* 1 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">1. Scope of This Policy</h2>
            <p>
              This policy applies to our website, communications, and services.
              We act solely as an intermediary between clients and insurance
              companies. We do not collect or process any payments directly —
              all financial transactions are completed on the respective
              insurance company’s official website.
            </p>
          </div>

          {/* 2 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Personal Information:</strong> Name, email address, phone
                number and basic demographic details.
              </li>
              <li>
                <strong>Insurance Preferences:</strong> Information you share with
                us to help match you with suitable insurance products (e.g., type
                of coverage, sum assured preferences).
              </li>
              <li>
                <strong>Communication Records:</strong> Emails, messages or calls
                exchanged for service-related purposes.
              </li>
            </ul>
          </div>

          {/* 3 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Providing insurance quotes, comparisons and recommendations.</li>
              <li>
                Connecting you with the insurance company’s official website for
                application and payment.
              </li>
              <li>Communicating updates, reminders and service-related information.</li>
              <li>Maintaining internal records and improving our services.</li>
            </ul>
          </div>

          {/* 4 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">4. Sharing of Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Insurance Companies:</strong> To facilitate policy
                inquiries, applications and servicing.
              </li>
              <li>
                <strong>Regulatory Bodies:</strong> When required to comply with
                laws and regulations.
              </li>
            </ul>
          </div>

          {/* 5 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">5. Third-Party Websites</h2>
            <p>
              Our website contains links to insurance company websites where you
              may complete applications and make payments. We are not responsible
              for the privacy practices or content of these third-party websites.
              We encourage you to review their Privacy Policies before providing
              any information.
            </p>
          </div>

          {/* 6 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">6. Data Security</h2>
            <p>
              We take reasonable measures to protect your personal data from
              unauthorized access, disclosure, or misuse. However, no data
              transmission over the internet can be guaranteed to be completely
              secure.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact:</p>
            <address className="not-italic mt-3 space-y-1">
              <p>Solis Insurify IMF Pvt. Ltd.</p>
              <p>Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</p>
              <p>Email: <a href="mailto:solis@solisinsurify.in" className="text-[#2D3691] underline">solis@solisinsurify.in</a></p>
              <p>Phone: <a href="tel:+919899476000" className="text-[#2D3691] underline">9899-476000</a></p>
              <p>Website: <a href="#" className="text-[#2D3691] underline">www.solisinsurify.in</a></p>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicyPage;