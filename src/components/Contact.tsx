"use client";

import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import { sendEnquiryEmail } from "@/utils/emailjs";

type FormData = {
  name: string;
  lastName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
  name: "",
  lastName: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [alertMsg, setAlertMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    // keep phone numeric
    if (name === "phone") {
      const onlyDigits = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: onlyDigits }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (): Errors => {
    const newErrors: Errors = {};
    if (!formData.name.trim()) newErrors.name = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/i.test(formData.email))
      newErrors.email = "Enter a valid email";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(formData.phone))
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";

    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAlertMsg(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);

      await sendEnquiryEmail({
        firstName: formData.name,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        insuranceType: formData.subject || "General Enquiry",
        formName: "Contact Us — Enquiry Form",
      });

      setAlertMsg({
        type: "success",
        text: "Thank you! Your message has been sent. We’ll get back to you shortly.",
      });
      setFormData(initialFormData);
      setErrors({});
    } catch (error: unknown) {
      console.error(error);
      const e = error as { text?: string; message?: string };
      setAlertMsg({
        type: "error",
        text:
          e?.text ||
          e?.message ||
          "Error sending message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>    
      <section className="py-16 bg-white mt-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-[#2D3691] mb-4">Contact Solis Insurify</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Reach out to our team of experts for prompt assistance with your insurance-related queries.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-gray-700 mb-6 text-left">
                  Contact Information
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <FaMapMarkerAlt className="mt-1 text-[#F26422] mr-4" size={20} />
                    <div>
                      <h4 className="font-medium text-gray-700 text-left">Address</h4>
                      <p className="text-left text-gray-600">
                        Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <FaPhoneAlt className="text-[#F26422] mr-4" size={18} />
                    <div>
                      <h4 className="font-medium text-gray-700 text-left">Phone Number</h4>
                      <p className="text-gray-600">
                        <a href="tel:+919899476000" className="hover:underline text-gray-700">
                        +91 9899476000
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <FaEnvelope className="text-[#F26422] mr-4" size={18} />
                    <div>
                      <h4 className="font-medium text-gray-700 text-left">Email</h4>
                      <p className="text-gray-600">
                        <a
                          href="mailto:solisinsurify@solisinsurify.com"
                          className="hover:underline text-gray-700"
                        >
                          solisinsurify@solisinsurify.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-700 mb-4 text-left">Follow Us </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://www.facebook.com/profile.php?id=61575472327942"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#2D3691] flex items-center justify-center text-white hover:bg-[#F26422] transition-colors duration-300 cursor-pointer"
                    aria-label="Facebook"
                  >
                    <FaFacebookF size={18} />
                  </a>
                  <a
                    href="https://www.youtube.com/@SolisInsurify"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#2D3691] flex items-center justify-center text-white hover:bg-[#F26422] transition-colors duration-300 cursor-pointer"
                    aria-label="YouTube"
                  >
                    <FaYoutube size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/solis-insurify?trk=public_profile_topcard-current-company"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#2D3691] flex items-center justify-center text-white hover:bg-[#F26422] transition-colors duration-300 cursor-pointer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn size={18} />
                  </a>
                  <a
                    href="https://www.instagram.com/solisinsurify/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#2D3691] flex items-center justify-center text-white hover:bg-[#F26422] transition-colors duration-300 cursor-pointer"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={18} />
                  </a>
                </div>

                <div className="mt-12 rounded-lg overflow-hidden h-64">
                  <iframe
                    title="Solis Insurify Office Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.9466227173243!2d77.0731766!3d28.4510254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x45df2573eff5dff%3A0x41a65ef75f8e909e!2sSolis%20Insurify%20IMF%20Private%20Limited!5e0!3m2!1sen!2sin!4v1754976460434!5m2!1sen!2sin"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-gray-700 mb-6 text-left">Enquiry Form</h3>

                <form onSubmit={handleSubmit}>
                  {alertMsg && (
                    <div
                      role="alert"
                      className={`mb-4 rounded-lg border px-4 py-3 text-sm text-left ${
                        alertMsg.type === "success"
                          ? "border-green-300 bg-green-50 text-green-700"
                          : "border-red-300 bg-red-50 text-red-700"
                      }`}
                    >
                      {alertMsg.text}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                        First Name
                      </label>
                      <input
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                        Last Name
                      </label>
                      <input
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                      Subject
                    </label>
                    <input
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#F26422] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 lg:whitespace-nowrap cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;