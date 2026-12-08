'use client';
import Image from 'next/image';
import Link from 'next/link';
import CERimg from '../../../public/images/certificate.png';
import Fooimg from '../../../public/images/footer.jpg';
import Logo from '../../../public/images/footerlogo.png';
import {
    FaLinkedinIn,
    FaInstagram,
    FaYoutube,
    FaPinterestP,
    FaFacebookF,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaIdCard,
    FaUser,
} from 'react-icons/fa';


const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="bg-gray-900 text-white lg:pt-16 pt-8 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
                    <div>
                        <Image src={Logo} alt="Solis Insurify logo" width={96} height={96} className="w-24 mb-2 lg:mb-0" />
                        <br />
                        <p className=" lg:text-[14px] text-gray-400 text-left mb-6 text-start">
                            Your trusted partner for comprehensive solutions. We are committed to protecting what matters most to you.
                        </p>
                        <div className="flex  flex-row gap-4">
                            <a href="https://www.facebook.com/profile.php?id=61575472327942" className=" text-2xl text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <FaFacebookF />
                            </a>
                            <a href="https://www.youtube.com/@SolisInsurify" className=" text-2xl text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <FaYoutube />
                            </a>
                            <a href="https://www.linkedin.com/company/solis-insurify?trk=public_profile_topcard-current-company" className=" text-2xl text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <FaLinkedinIn />
                            </a>
                            <a href="https://www.instagram.com/solisinsurify/" className="text-2xl text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <FaInstagram />
                            </a>
                        </div>
                    </div>
                    <div className="text-left">
                        <h4 className="text-lg lg:text-[16px] font-regular mb-6">Insurance Products</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/health-insurance" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Health Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/life-insurance" className=" lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Life Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/group-insurance" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Group Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/motor-insurance" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Motor Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/personal-accidental" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Personal Accidental Insurance
                                </Link>
                            </li>
                            {/* <li>
                                <Link href="/businessinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Business Insurance
                                </Link>
                            </li> */}
                            <li>
                                <Link href="/travel-insurance" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Travel Insurance
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="text-left">
                        <h4 className="text-lg lg:text-[16px] font-regular mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/about-us" className=" lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/products&services" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Products &amp; Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/insurance-awareness" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Insurance Awareness
                                </Link>
                            </li>
                            <li>
                                <Link href="/advisory-services" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Advisory Services
                                </Link>
                            </li>
                            {/* <li>
                                <Link href="/key-people" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Key People
                                </Link>
                            </li> */}
                            <li>
                                <Link href="/grievance-policy" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Grievance Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">Blogs</Link>
                            </li>
                            <li>
                                <Link href="/contact-us" className="lg:text-[14px] text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="text-left">
                        <h4 className="text-lg lg:text-[16px] font-regular mb-6">Address</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start text-gray-400 hover:text-white transition-colors duration-300">
                                <a
                                    href="https://www.google.com/maps/place/Solis+Insurify+IMF+Private+Limited/@28.451025,77.073177,15z/data=!4m6!3m5!1s0x45df2573eff5dff:0x41a65ef75f8e909e!8m2!3d28.4510254!4d77.0731766!16s%2Fg%2F11xr_nkbkk?hl=en&entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-start"
                                >
                                    {/* <FaMapMarkerAlt size={26} className="mr-3" /> */}
                                    <span className=" lg:text-[14px] text-left underline">Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</span>
                                </a>
                            </li>

                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <FaPhoneAlt className="mr-3" />
                                <a href="tel:+919899476000" className="hover:underline lg:text-[14px]">
                                    +91 9899476000
                                </a>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <FaEnvelope className="mr-3 text-lg text-gray-400" />
                                <a
                                    href="mailto:solisinsurify@solisinsurify.com"
                                    className="hover:underline  lg:text-[14px]"
                                >
                                    solisinsurify@solisinsurify.com
                                </a>
                            </li>

                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] lg:text-[14px]">
                                {/* <FaClock className="mr-3" /> */}
                                <span>Mon-Sat: 10:00 AM - 6:30 PM</span>
                            </li>
                            <li className="flex items-center">
                                <Image
                                    src={Fooimg}
                                    alt="Clock"
                                    className="w-20 mr-3"
                                    width={80}
                                    height={40}
                                />
                            </li>
                        </ul>
                    </div>
                    
                    <div className="text-left">
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                {/* <FaMapMarkerAlt className="mt-1 mr-3 text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300" /> */}
                                <h4 className="text-lg lg:text-[16px] font-regular">Solis Insurify IMF Pvt. Ltd.</h4>
                            </li>
                            <li className="flex items-start text-gray-400  transition-colors duration-300">
                                {/* <FaIdCard className="mt-1 mr-3" /> */}
                                <div className="text-left lg:text-[14px]">
                                    <span className="block">IRDAI License No.:</span>
                                    <span className="block text-white  lg:text-[14px]">IMF09490920250842</span>
                                </div>
                            </li>
                            {/* Rahul Koul - Principal Officer section commented out
                            <li className="flex items-start text-gray-400  transition-colors duration-300">
                                <li className="text-left lg:text-[14px]">
                                    <span className="block">Principal Officer:</span>
                                    <span className="block text-white mt-1 lg:text-[14px]">Mr. Rahul Koul</span>
                                </li>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <FaPhoneAlt className="mr-3" />
                                <a href="tel:+919899476000" className="hover:underline lg:text-[14px]">
                                    +91 9899476000
                                </a>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <FaEnvelope className="mr-3 text-gray-400 group-hover:text-white lg:block" />
                                <span className="text-[16px] md:text-[14px] lg:text-[14px] xl:text-[14px]">
                                    <a href="mailto:rahulkoul@solisinsurify.in" className="hover:underline">
                                        rahulkoul@solisinsurify.in
                                    </a>
                                </span>
                            </li>
                            */}
                            <li>
                                <span className="font-medium">
                                    Secured by:&nbsp;
                                    <Image
                                        src={CERimg}
                                        alt="Secured by"
                                        className="inline-block w-16 align-middle"
                                        style={{ display: 'inline', verticalAlign: 'middle' }}
                                        width={64}
                                        height={32}
                                    />
                                </span>
                            </li>
                        </ul>

                    </div>
                </div>
                <div>
                    <p className="text-gray-400 text-sm text-left lg:text-left">
                        Insurance is the subject matter of the solicitation. For more details on policy terms, conditions, exclusions and limitations, please refer to the policy brochure carefully before concluding sale.
                    </p>
                </div>
                <div>
                    <p className="text-white text-[12px] font-medium text-left lg:text-left mt-4">
                        BEWARE OF SPURIOUS PHONE CALLS AND FICTITIOUS / FRAUDULENT OFFERS
                    </p>
                </div>
               <div>
  <p className="text-gray-400 text-sm text-left lg:text-left mt-2">
    IRDAI or its officials do not involve in activities like selling insurance
    policies, announcing bonus or investment of premiums.Public receiving such phone 
    <br className="hidden lg:block" />
   calls are requested to lodge a police complaint.
  </p>
</div>

                <div className="border-t border-[#374151] pt-12 mt-4">
                    <div className="flex flex-col md:flex-row justify-between items-center text-gray-400">
                        <p className="mb-4 md:mb-0 ">&copy; {year} Solis Insurify IMF Pvt. Ltd., All rights reserved.</p>
                        <div className="flex space-x-2 text-sm">
                            <Link
                                href="/privacy-policy"
                                className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                            >
                                Privacy Policy
                            </Link>
                            <span className="text-gray-400">|</span>
                            <Link
                                href="/terms-and-conditions"
                                className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                            >
                                Terms and Conditions
                            </Link>
                            <span className="text-gray-400">|</span>
                            <Link
                                href="/cookie-policy"
                                className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                            >
                                Cookie Policy
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;