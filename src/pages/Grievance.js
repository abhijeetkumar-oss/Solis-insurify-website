// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React from 'react';
import { Helmet } from 'react-helmet';

const Grievance = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Helmet>
        <title>grievance - solis</title>
      </Helmet>
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Title Section */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold  mb-5 text-[#2D3691]">Customer Grievance Redressal Policy</h1>
          <div className="w-20 h-1 bg-[#F26422]  mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-7xl mx-auto">
            With Solis Insurify IMF Pvt. Ltd, we believe that transparent, efficient, and customer-oriented service is the key to a successful insurance experience. Our services, policies, and processes are designed to meet your needs, and we take complaints seriously and try to resolve them quickly.
          </p>
        </div>

        {/* Objective Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-black  mb-4">Objective</h2>
          <p className="text-[#2D3691]  mb-4">Our grievance redressal policy is designed to:</p>
          <ul className="text-left space-y-2 text-gray-600 ml-6">
            <li className="flex items-start">
              <i className="fas fa-check-circle text-[#2D3691]  mt-1 mr-2"></i>
              <span>Ensure prompt and fair resolution of customer complaints.</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check-circle text-[#2D3691] mt-1 mr-2"></i>
              <span>Maintain transparency and accountability in our communication.</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check-circle text-[#2D3691]  mt-1 mr-2"></i>
              <span>Strengthen customer trust and satisfaction.</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-check-circle text-[#2D3691]  mt-1 mr-2"></i>
              <span>Observe all IRDAI and other legal and regulatory requirements.</span>
            </li>
          </ul>
        </div>

        {/* What is a Grievance Section */}
        <div className="bg-blue-50 rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">What is a Grievance?</h2>
          <p className="text-[#2D3691]  mb-4">A grievance is any kind of dissatisfaction or complaint that a customer may have regarding:</p>
          <ul className="text-left space-y-2 text-gray-600 ml-6">
            <li className="flex items-start">
              <i className="fas fa-exclamation-circle text-[#2D3691]  mt-1 mr-2"></i>
              <span>Insurance advice or product information</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-exclamation-circle text-[#2D3691]  mt-1 mr-2"></i>
              <span>Documentation or claims process</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-exclamation-circle text-[#2D3691]  mt-1 mr-2"></i>
              <span>Service quality or delays</span>
            </li>
            <li className="flex items-start">
              <i className="fas fa-exclamation-circle text-[#2D3691]  mt-1 mr-2"></i>
              <span>Miscommunication or unethical conduct</span>
            </li>
          </ul>
        </div>

        {/* How to Register a Grievance Section */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-[#2D3691]  mb-6 text-center">How to Register a Grievance</h2>
          <p className="text-gray-600 mb-8 text-center">You can raise your concern through any of the following channels:</p>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Email */}
            <div className="bg-white rounded-lg shadow-md p-6 transition duration-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-envelope text-[#2D3691]  text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Email</h3>
              <p className="text-gray-600 text-center mb-4">Send your complaint to:</p>
              <a href="mailto:grievance@solisinsurify.com" className="text-[#2D3691]  font-medium block text-center hover:underline">
                grievance@solisinsurify.com
              </a>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-lg shadow-md p-6 transition duration-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-blue-100  rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-phone-alt text-[#2D3691]  text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-center mb-3">Phone</h3>
              <p className="text-gray-600 text-center mb-2">Call our customer care:</p>
              <p className="text-[#2D3691]  font-medium text-center mb-2">1800-XXX-XXXX (Toll-Free)</p>
              <p className="text-gray-500 text-sm text-center">Timings: 10:00 AM – 6:30 PM<br/>(Monday to Saturday)</p>
            </div>

            {/* Online Form */}
            <div className="bg-white rounded-lg shadow-md p-6 transition duration-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-blue-100  rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-desktop text-[#2D3691]  text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-center mb-3">Online Form</h3>
              <p className="text-gray-600 text-center mb-4">Visit our website and fill the form:</p>
              <a href="https://www.solisinsurify.com/grievance" target="_blank" rel="noopener noreferrer" className="text-[#2D3691]  font-medium block text-center hover:underline">
                www.solisinsurify.com/grievance
              </a>
            </div>

            {/* Postal Mail */}
            <div className="bg-white rounded-lg shadow-md p-6 transition duration-300 hover:shadow-lg">
              <div className="w-16 h-16 bg-blue-100  rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-envelope-open-text text-[#2D3691] text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-center mb-3">Postal Mail</h3>
              <p className="text-gray-600 text-center mb-4">Address your complaint to:</p>
              <address className="text-gray-600 text-center not-italic">
                <strong>Grievance Redressal Officer</strong><br/>
                Solis Insurify IMF Pvt. Ltd<br/>
                [Ground Floor, Plot No 127, Sector 44,]<br/>
                [Gurugram, Haryana,122003]
              </address>
            </div>
          </div>
        </div>

        {/* Our Redressal Process Section */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-8 text-center">Our Redressal Process</h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-[#F26422]  transform -translate-x-1/2"></div>
            
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-center mb-12">
              <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0 md:text-right">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Acknowledgement</h3>
                <p className="text-gray-600">We will acknowledge your complaint within 2 working days of receipt.</p>
              </div>
              <div className="w-12 h-12 bg-[#F26422]  rounded-full flex items-center justify-center text-white font-bold z-10 my-4 md:my-0">1</div>
              <div className="md:w-1/2 md:pl-12 md:text-left">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <i className="fas fa-envelope-open text-[#2D3691] text-2xl mb-4"></i>
                  <p className="text-gray-600">You'll receive a confirmation email or SMS with a unique reference number for tracking your complaint.</p>
                </div>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col md:flex-row items-center mb-12">
              <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0 md:text-right order-1 md:order-1">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <i className="fas fa-search text-[#2D3691] text-2xl mb-4"></i>
                  <p className="text-gray-600">Our team will thoroughly investigate your concern and work towards finding the best resolution.</p>
                </div>
              </div>
              <div className="w-12 h-12 bg-[#F26422]  rounded-full flex items-center justify-center text-white font-bold z-10 my-4 md:my-0 order-2 md:order-2">2</div>
              <div className="md:w-1/2 md:pl-12 md:text-left order-3 md:order-3">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Investigation & Resolution</h3>
                <p className="text-gray-600">Your complaint will be reviewed and investigated thoroughly. We aim to resolve all complaints within 15 working days.</p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0 md:text-right">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Escalation (If Unsatisfied)</h3>
                <p className="text-gray-600">If you're not satisfied with the initial resolution, you may escalate the matter to our Grievance Redressal Officer.</p>
              </div>
              <div className="w-12 h-12 bg-[#F26422]  rounded-full flex items-center justify-center text-white font-bold z-10 my-4 md:my-0">3</div>
              <div className="md:w-1/2 md:pl-12 md:text-left">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <i className="fas fa-level-up-alt text-[#2D3691] text-2xl mb-4"></i>
                  <p className="text-gray-600">Our escalation process ensures that your concerns receive attention at higher levels if needed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Escalation Details Section */}
        <div className="bg-[#2D3691]  text-white rounded-lg shadow-lg p-8 mt-12">
          <h2 className="text-2xl font-bold mb-4 ">Grievance Redressal Officer</h2>
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-6 md:mb-0 text-left">
              <p className="mb-6">If you're not satisfied with our initial response, please contact our dedicated Grievance Redressal Officer who will personally review your case.</p>
              <div className="flex items-center mb-4">
                <i className="fas fa-envelope mr-3 text-xl"></i>
                <a href="mailto:grievanceofficer@solisinsurify.com" className="hover:underline">grievance@solisinsurify.com</a>
              </div>
              <div className="flex items-center">
                <i className="fas fa-phone-alt mr-3 text-xl"></i>
                <a href="tel:+91XXXXXXXXXX" className="hover:underline">+91-XXXXXXXXXX</a>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                <i className="fas fa-user-shield text-[#2D3691] text-5xl"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Commitment Section */}
        <div className="bg-white rounded-lg shadow-md p-8 text-center mt-12">
          <i className="fas fa-handshake text-[#2D3691] text-4xl mb-4"></i>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Commitment to You</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Solis Insurify IMF Pvt. Ltd believes in customer trust & satisfaction are at the heart of our services. We continuously work to improve our processes and ensure your voice is heard and respected.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8 text-center mt-12">
          <i className="fa-solid fa-users-line text-[#2D3691]  text-4xl mb-4"></i>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Need Help?</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            For any support or queries, reach out to us at{" "}
            <a
              href="mailto:support@solisinsurify.com"
              className="text-[#2D3691] hover:underline font-medium"
            >
              support@solisinsurify.com
            </a>
            .<br />
            We’re here to serve you better — always.
          </p>
        </div>
      </div>
    </div>
  );
};
export default Grievance;