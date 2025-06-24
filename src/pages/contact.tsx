import React,{useState}from "react";
import { Helmet } from 'react-helmet';
import axios from "axios";
const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/contact", formData);
      alert("Message sent successfully!");
      setFormData({ name: "", lastName: "", phone: "", email: "", subject: "", message: "" });
    } catch (error) {
      alert("Error sending message");
      console.error(error);
    }
  };

  return (
     <>
      <Helmet>
        <title>Contact Us - solis</title>
      </Helmet>
    <section className="py-16 bg-white mt-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Get In Touch</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions about our insurance literacy programs? Contact our education team or register for an upcoming workshop.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-left">Contact Information</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <i className="fas fa-map-marker-alt mt-1 text-[#F26422] mr-4"></i>
                  <div>
                    <h4 className="font-medium text-gray-800 text-left">Contact Us</h4>
                    <p className=" text-left text-gray-600">Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-phone-alt text-[#F26422] mr-4"></i>
                  <div>
                    <h4 className="font-medium text-gray-800 text-left">Phone Number
                    </h4>
                    <p className="text-gray-600">+919988890470</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-envelope text-[#F26422] mr-4"></i>
                  <div>
                    <h4 className="font-medium text-gray-800 text-left">Email</h4>
                    <p className="text-gray-600">solis@solisinsurify.in</p>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-4 text-left">Follow Us</h3>
              <div className="flex space-x-4">
                {["facebook-f", "twitter", "linkedin-in", "instagram"].map((icon) => (
                  <a
                    key={icon}
                    href="#"
                    className="w-10 h-10 rounded-full bg-[#2D3691] flex items-center justify-center text-white hover:bg-[#F26422] transition-colors duration-300 cursor-pointer"
                  >
                    <i className={`fab fa-${icon}`}></i>
                  </a>
                ))}
              </div>
               <div className="mt-12 rounded-lg overflow-hidden h-64">
  <iframe
  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3507.947598057497!2d77.0706411!3d28.450996!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xad043ba096cb40ed%3A0x6115e51659e47a1e!2sSolis%20Technology!5e0!3m2!1sen!2sin!4v1750338092794!5m2!1sen!2sin"
  width="600"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Google Map"
/>
  </div>
            </div>

            {/* Contact Form */}
           <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-left">Enquiry</h3>
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2 text-left">First Name</label>
                      <input
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2 text-left">Last Name</label>
                      <input
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">Email</label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">Phone Number</label>
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">Subject</label>
                    <input
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-medium mb-2 text-left">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#F26422] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 whitespace-nowrap cursor-pointer"
                  >
                    Send Message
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
