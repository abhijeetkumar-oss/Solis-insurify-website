"use client";
import React from "react";
import Link from "next/link";

const PrivacyPolicyPage = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-[#2D3691] mb-6">
          Privacy Policy
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed">
          <strong>Solis Insurify IMF Pvt. Ltd.</strong> respects your privacy and is committed to
          safeguarding your personal information. This Privacy Policy explains
          how we collect, use and protect the information you provide when using
          our services as an insurance marketing firm.
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          {/* 1 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">1. Scope of This Policy</h2>
            <p>
              This policy governs the use of our website and services through which we act as an intermediary between you (policy seeker) and insurance providers. We reserve the right to revise this policy at any time at our sole discretion. 
            </p>
          </div>

          {/* 2 */}
            <div>
            <h2 className="text-xl font-semibold mb-2">2. Data Collection</h2>
            <p>
              We collect personal information only when you voluntarily provide it—for example, when registering for quotes, submitting insurance details or requesting support. Minimal identity data (e.g., name, contact information, basic risk/demographic details) is necessary for facilitating insurance offerings.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">3. Use of Personal Information</h2>
            <span className="text-gray-700">
             Your data allows us to:
            </span>
            <ul className="list-disc pl-6 space-y-2">
              <li>
            Facilitate and tailor insurance quotes and services;
              </li>
              <li>
              Deliver communications (quotes, policy updates, reminders)—with opt-out options where applicable;
              </li>
              <li >
               Conduct internal analytics (e.g., anonymized user trends) to improve service delivery, always in aggregate form.
              </li>
            </ul>
          </div>

          {/* 3 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">4. Data Sharing & Third Parties</h2>
          <p>
             We do not sell or lease your personal information. We may share your data with affiliated insurance partners only to fulfill your service requests and only if you have expressly consented to such sharing. We may also disclose your data to third parties if legally required or to protect our rights, users or property.
            </p>
          </div>

          {/* 4 */}
         <div>
            <h2 className="text-xl font-semibold mb-2">5. Your Communications Preferences</h2>
          <p>
             Unless you opt out, we may send you service-related or occasional promotional communications. All marketing communications will include an easy opt-out mechanism, such as an unsubscribe link or instructions to contact our support.
            </p>
          </div>
          {/* 5 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">6.  Cookies & Analytics</h2>
            <p>
            We use cookies and similar technologies to enhance platform functionality, user experience and analytics (e.g., site usage and performance). These tools help us understand how you interact with our platform. Cookie-specific information will be disclosed in our separate Cookie Policy.
            </p>
          </div>

          {/* 6 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">7. Links to Other Websites</h2>
            <p>
            Our platform may contain links to external sites managed by insurance partners or resource providers. We are not responsible for their content, privacy practices or data usage. We encourage you to read their respective privacy policies before sharing any information.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">8. Security Measures</h2>
            <p>
          We adopt industry-standard security protocols—such as encryption, secure servers and access controls—to safeguard your data. However, please recognize that no online transmission or storage system is completely foolproof.
            </p>
          </div>
           <div>
            <h2 className="text-xl font-semibold mb-2">9. Disclaimer & “As-Is” Basis
</h2>
            <p>
         All content on our site and platform is provided &quot;as-is,&quot; without warranties of any kind—express or implied—including accuracy or fitness for a particular purpose. Your use of our services is at your own risk.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">10. Your Rights</h2>
            <span className="text-gray-700">
            Depending on applicable regulations, you may have rights to:
            </span>
            <ul className="list-disc pl-6 space-y-2">
              <li>
           Access or correct your personal data.
              </li>
              <li>
             Request deletion.
              </li>
              <li>
             Object to or restrict processing.
              </li>
               {/* <li>
             Object to or restrict processing.
              </li> */}
              <li>
              Revoke previously provided consent.
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact:</p>
            <address className="not-italic mt-3 space-y-1">
              <p>Solis Insurify IMF Pvt. Ltd.</p>
              <p>License: IMF09490920250842</p>
              <p>Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</p>
              <p>Email: <a href="mailto:solisinsurify@solisinsurify.com" className="text-[#2D3691] underline">solisinsurify@solisinsurify.com</a></p>
              <p>Phone: <a href="tel:+919899476000" className="text-[#2D3691] underline">+91 9899476000</a></p>
              <p>Website: <Link href="/" className="text-[#2D3691] underline">www.solisinsurify.com</Link></p>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicyPage;