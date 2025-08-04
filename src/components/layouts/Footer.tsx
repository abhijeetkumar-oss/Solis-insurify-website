'use client';
import Image from 'next/image';
import Link from 'next/link';
// import CERimg from '../assets/images/certificate.png';
// import Fooimg from '../assets/images/footer.jpg';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="bg-gray-900 text-white lg:pt-16 pt-8 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                    <div>
                        <Image src="/footerlogo.png" alt="SolisInsurify Logo" width={96} height={96} className="w-24 mb-2 lg:mb-0" />
                        <br />
                        <p className="text-gray-400 text-left mb-6 text-start">
                            Your trusted partner for comprehensive insurance solutions. We're committed to protecting what matters most to you.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.facebook.com/profile.php?id=61575472327942" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-facebook-f text-lg"></i>
                            </a>
                            <a href="https://twitter.com/SolisInsurify" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-twitter text-lg"></i>
                            </a>
                            <a href="https://www.linkedin.com/company/solis-insurify?trk=public_profile_topcard-current-company" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-linkedin-in text-lg"></i>
                            </a>
                            <a href="https://www.instagram.com/solisinsurify/" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer" target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-instagram text-lg"></i>
                            </a>
                        </div>
                    </div>
                    <div className="text-left">
                        <h4 className="text-lg font-bold mb-6">Insurance Products</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/healthinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Health Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/lifeinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Life Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/businessinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Business Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/autoinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Auto Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/homeinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Home Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/businessinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Business Insurance
                                </Link>
                            </li>
                            <li>
                                <Link href="/travelinsurance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Travel Insurance
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="text-left">
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/about-us" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Product & Service
                                </Link>
                            </li>
                            <li>
                                <Link href="/insuranceliteracy" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Insurance Literacy
                                </Link>
                            </li>
                            <li>
                                <Link href="/advisory" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Advisory
                                </Link>
                            </li>
                            <li>
                                <Link href="/keypeople" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Key People
                                </Link>
                            </li>
                            <li>
                                <Link href="/grievance" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">
                                    Grievance Policy
                                </Link>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 cursor-pointer">FAQs</a>
                            </li>
                        </ul>
                    </div>
                    <div className="text-left">
                        <h4 className="text-lg font-bold mb-6">Address</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <i className="fas fa-map-marker-alt mt-1 mr-3"></i>
                                <span className="text-left">Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003</span>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <i className="fas fa-phone-alt mr-3"></i>
                                <a href="tel:+919988890470" className="hover:underline">
                                    +91 99888-90470
                                </a>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <i className="fas fa-envelope mr-3"></i>
                                <span>
                                    <a href="mailto:solis@solisinsurify.in" className="hover:underline">
                                        solis@solisinsurify.in
                                    </a>
                                </span>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF]">
                                <i className="fas fa-clock mr-3"></i>
                                <span>Mon-Sat: 10:00 AM - 6:30 PM</span>
                            </li>
                            <li className="flex items-center">
                                <Image
                                    // src={Fooimg}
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
                                <span className="text-left font-medium">Solis Insurify IMF Pvt. Ltd.</span>
                            </li>
                            <li className="flex items-start text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <i className="fa-solid fa-id-card mt-1 mr-3"></i>
                                <span className="text-left">IRDAI License No.: </span>
                                <span className="text-left text-white"> Applied</span>
                            </li>
                            <br />
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <span className="mr-1 text-gray-400">Principal Officer:</span>
                                <span className="mr-1 text-white font-medium">Rahul Koul</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-phone-alt mr-3 text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300"></i>
                                <span>
                                    <a href="tel:+919988890470" className="hover:underline text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                        +91 99888-90470
                                    </a>
                                </span>
                            </li>
                            <li className="flex items-center text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300">
                                <i className="fas fa-envelope mr-3"></i>
                                <span>
                                    <a href="mailto:rahulkoul@solisinsurify.in" className="hover:underline">
                                        rahulkoul@solisinsurify.in
                                    </a>
                                </span>
                            </li>
                            <li>
                                <span className="font-bold">
                                    Secured by:&nbsp;
                                    <Image
                                        // src={CERimg}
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
                    <p className="text-gray-400 text-sm">
                        Insurance is the subject matter of the solicitation. For more details on policy terms, conditions, exclusions, limitations, please refer/read policy brochure carefully before concluding sale&apos;s.
                    </p>
                </div>
                <div className="border-t border-[#374151] pt-12 mt-4">
                    <div className="flex flex-col md:flex-row justify-between items-center text-gray-400">
                        <p className="mb-4 md:mb-0 ">&copy; {year} Solis Insurify IMF Pvt. Ltd., All rights reserved.</p>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 text-sm cursor-pointer">Privacy Policy</a>
                            <a href="#" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 text-sm cursor-pointer">Terms of Service</a>
                            <a href="#" className="text-gray-400 hover:text-[#FFFFFF] transition-colors duration-300 text-sm cursor-pointer">Cookie Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;