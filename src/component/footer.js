import React from 'react';
import { Link } from 'react-router-dom';
import CERimg from '../assets/images/certificate.png';
import Fooimg from '../assets/images/footer.jpg';

const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-[#2e3690] text-white lg:pt-16 pt-8 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div>
            <img src="footerlogo.png" alt="SolisInsurify Logo" className="w-32 mb-6" />
            <p className="text-left  mb-6 text-start">
              Your trusted partner for comprehensive insurance solutions. We're committed to protecting what matters most to you.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61575472327942" className="hover:text-[#F26422]  transition-colors duration-300 cursor-pointer">
                <i className="fab fa-facebook-f text-lg"></i>
              </a>
              <a href="https://twitter.com/SolisInsurify" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                <i className="fab fa-twitter text-lg"></i>
              </a>
              <a href="https://www.linkedin.com/company/solis-insurify?trk=public_profile_topcard-current-company" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                <i className="fab fa-linkedin-in text-lg"></i>
              </a>
              <a href="https://www.instagram.com/solisinsurify/" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                <i className="fab fa-instagram text-lg"></i>
              </a>
            </div>
          </div>

          <div className="text-left">
            <h4 className="text-lg font-bold mb-6">Insurance Products</h4>
            <ul className="space-y-3">
              <li><Link to="/healthinsurance" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                Health Insurance
              </Link></li>
              <li><Link to="/lifeinsurance" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                Life Insurance
              </Link></li>
              <li><Link to="/businessinsurance" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                Business Insurance
              </Link></li>
              <li><Link to="/motorinsurance" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                Motor Insurance
              </Link></li>
              <li>
                <Link to="/homeinsurance" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                  Home Insurance
                </Link>
              </li>
              <li><Link to="/travelinsurance" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">Travel Insurance</Link></li>
            </ul>
          </div>

          <div className="text-left">
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about-us" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/products" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                  Product & Service
                </Link>
              </li>
              <li>
                <Link to="/insuranceliteracy" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                  Insurance Literacy
                </Link>
              </li>
              <li>
                <Link to="/advisory" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                  Advisory
                </Link>
              </li>
              <li>
                <Link to="/keypeople" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                  Key People
                </Link>
              </li>
              <li>
                <Link to="/grievance" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">
                  Grievance Policy
                </Link>
              </li>
              <li><a href="#" className="hover:text-[#F26422] transition-colors duration-300 cursor-pointer">FAQs</a></li>
            </ul>
          </div>

          <div className="text-left">
            <h4 className="text-lg font-bold mb-6">Address</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-x-3">
                <i className="fas fa-map-marker-alt mt-1 text-white"></i>
                <span className="text-left ">Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone-alt mr-3 text-[#FFFFFF]"></i>
                <a href="tel:+919988890470" className="hover:underline text-white">
                  +91 99888-90470
                </a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3 text-[#FFFFFF]"></i>
                <span>
                  <a href="mailto:solis@solisinsurify.in" className="hover:underline text-white">
                    solis@solisinsurify.in
                  </a>
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-clock mr-3 text-[#FFFFFF]"></i>
                <span className="">Mon-Sat: 10:00 AM - 6:30 PM</span>
              </li>
              <li className="flex items-center">
                <img
                  src={Fooimg}
                  alt="Clock"
                  className="w-24 mr-3"
                />
              </li>
            </ul>
          </div>

          <div className="text-left">
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-[#FFFFFF]"></i>
                <span className="text-left">Solis Insurify IMF Pvt Ltd</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-id-card mt-1 mr-3 text-[#FFFFFF]"></i>
                <span className="text-left ">IRDAI License No.-
                </span>
                <span className="text-left font-bold ">Applied For
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-user mr-3 text-[#FFFFFF]"></i>
                <span className=" mr-1">Principal Officer : Mr. Rahul Koul</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone-alt mr-3 text-[#FFFFFF]"></i>
                <span className="">
                  <a href="tel:+919988890470" className="hover:underline text-white">
                    +91 99888-90470
                  </a>
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3 text-[#FFFFFF]"></i>
                <span className="">
                  <a href="mailto:rahulkoul@solisinsurify.in" className="hover:underline text-white">
                    rahulkoul@solisinsurify.in
                  </a>
                </span>
              </li>

              <li>
                <div className="flex items-center space-x-2">
                  <span className="font-bold">Secured by:</span>
                  <img src={CERimg} alt="Secured by" className="w-16" />
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <p className="text-white text-md">
            Insurance is the subject matter of the solicitation. For more details on policy terms, conditions, exclusions, limitations, please refer/read policy brochure carefully before concluding sale's.
          </p>
        </div>

        <div className="border-t border-[#4682B4] pt-12 mt-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="mb-4 md:mb-0">&copy; {year}  Solis Insurify IMF Pvt. Ltd., All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-[#F26422] transition-colors duration-300 text-sm cursor-pointer">Privacy Policy</a>
              <a href="#" className="hover:text-[#F26422] transition-colors duration-300 text-sm cursor-pointer">Terms of Service</a>
              <a href="#" className="hover:text-[#F26422] transition-colors duration-300 text-sm cursor-pointer">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;