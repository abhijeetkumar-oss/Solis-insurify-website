// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <img src="footerlogo.png" alt="SolisInsurify Logo" className="w-32" />
            <p className=" text-left text-gray-400 mb-6 text-start">
              Your trusted partner for comprehensive insurance solutions. We're committed to protecting what matters most to you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">
                <i className="fab fa-facebook-f text-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">
                <i className="fab fa-twitter text-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">
                <i className="fab fa-linkedin-in text-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">
                <i className="fab fa-instagram text-lg"></i>
              </a>
            </div>
          </div>

          <div className="text-left">
            <h4 className="text-lg font-bold mb-6">Insurance Products</h4>
            <ul className="space-y-3 ">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Health Insurance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Life Insurance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Auto Insurance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Home Insurance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Business Insurance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Travel Insurance</a></li>
            </ul>
          </div>

          <div className="text-left">
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Insurance Literacy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Advisory Services</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">Key People</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">FAQs</a></li>
            </ul>
          </div>

          <div className="text-left ">
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className=" space-y-3">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-[#F26422]"></i>
                <span className="text-left text-gray-400">Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</span>
              </li>
               <li className="flex items-center">
                <i className="fas fa-user mr-3 text-[#F26422]"></i>
                <span className="text-gray-400 mr-1">Principal Officer Name: Rahul </span>
                
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone-alt mr-3 text-[#F26422]"></i>
                <span className="text-gray-400">+919988890470</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3 text-[#F26422]"></i>
                <span className="text-gray-400">solis@solisinsurify.in</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-clock mr-3 text-[#F26422]"></i>
                <span className="text-gray-400">Mon-Fri: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">&copy; 2025 Solis Insurify. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm cursor-pointer">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm cursor-pointer">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm cursor-pointer">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
