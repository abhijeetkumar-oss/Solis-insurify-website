// app/cookie-policy/page.tsx
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Solis Insurify IMF Pvt. Ltd.",
  description:
    "Read the Cookie Policy of Solis Insurify IMF Pvt. Ltd. to understand how cookies and similar technologies are used on our website.",
};

const CookiePolicyPage = () => {
  const IRDAI_LICENCE = "IMF09490920250842"; // 🔄 Replace with actual licence number

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-[#2D3691] mb-6">Cookie Policy</h1>

        <p className="mb-6 text-gray-700 leading-relaxed">
          This Cookie Policy explains how <strong>Solis Insurify IMF Pvt. Ltd.</strong> uses cookies
          and similar technologies on our website. By continuing to use our website, you agree to the
          use of cookies in accordance with this policy.
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          {/* 1 */}
          <section>
            <h2 className="text-xl font-semibold mb-2">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files placed on your device (computer, smartphone or tablet) when
              you visit a website. They help us enhance your browsing experience, remember your
              preferences and understand how you interact with our site.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 className="text-xl font-semibold mb-2">2. How We Use Cookies</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Improve website functionality and performance.</li>
              <li>Remember your preferences (e.g., language, form inputs).</li>
              <li>Collect anonymous usage statistics for website analytics.</li>
              <li>Help direct you to relevant insurance products and services.</li>
            </ul>
          </section>

          {/* 3 */}
          <section>
            <h2 className="text-xl font-semibold mb-2">3. Types of Cookies We Use</h2>
            <p className="mb-2">
              <strong>a) Essential Cookies:</strong> Required for the basic operation of our website,
              such as navigation and secure access to forms.
            </p>
            <p className="mb-2">
              <strong>b) Performance &amp; Analytics Cookies:</strong> Help us understand how visitors
              use our site so we can improve content, navigation and overall user experience (e.g.,
              Google Analytics).
            </p>
            <p>
              <strong>c) Functionality Cookies:</strong> Allow our website to remember your
              preferences and provide a more personalized experience.
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 className="text-xl font-semibold mb-2">4. Third-Party Cookies</h2>
            <p>
              Our website may contain links to third-party websites (such as insurance company
              portals). These sites may place their own cookies when you visit them. We have no
              control over these cookies and recommend reviewing the privacy and cookie policies of
              those websites.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 className="text-xl font-semibold mb-2">5. Managing Cookies</h2>
            <p className="mb-3">
              Most web browsers automatically accept cookies, but you can choose to block or delete
              them through your browser settings. Please note that disabling cookies may affect
              website functionality and your browsing experience.
            </p>
            <p className="mb-2">For example, you can manage cookies in popular browsers:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Google Chrome: <code>chrome://settings/cookies</code></li>
              <li>Mozilla Firefox: Preferences → Privacy &amp; Security → Cookies and Site Data</li>
              <li>Microsoft Edge: Settings → Cookies and Site Permissions</li>
              <li>Safari: Preferences → Privacy</li>
            </ul>
          </section>

          {/* 6 */}
          <section>
            <h2 className="text-xl font-semibold mb-2">6. Changes to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time. Please review this page periodically
              to stay informed about how we use cookies.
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

export default CookiePolicyPage;