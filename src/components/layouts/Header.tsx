'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '../../../public/images/insurify.png';
import GetForm from '../Form';

const Header: React.FC = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Products & Services', path: '/products&services' },
    { name: 'Insurance Literacy', path: '/insurance&literacy' },
    { name: 'Advisory Services', path: '/advisory-services' },
    { name: 'Key People', path: '/key-people' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 bg-white shadow-md z-50 transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
      <div className="mx-auto px-6 flex justify-between items-center h-20">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image
              src={Logo}
              alt="SolisInsurify Logo"
              className="w-24 sm:w-24 md:w-28 lg:w-32 cursor-pointer"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="font-sora hidden lg:flex items-center lg:space-x-10 whitespace-nowrap">
          <nav>
            <ul className="flex space-x-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className={`font-[16px] ${
                      pathname === link.path ? 'text-[#F26422]' : 'text-gray-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            className="bg-[#F26422] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 cursor-pointer"
            onClick={() => setShowInsuranceForm(true)}
          >
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 cursor-pointer text-2xl"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <nav className="container mx-auto px-6 py-4">
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-gray-800 hover:text-[#F26422] font-[16px]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  className="w-full bg-[#F26422] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300"
                  onClick={() => {
                    setShowInsuranceForm(true);
                    setIsMenuOpen(false);
                  }}
                >
                  Get a Quote
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}

      {/* Modal for GetForm */}
      {showInsuranceForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-3 sm:p-4 w-full max-w-md md:max-w-2xl relative">
            <button
              className="absolute top-2 right-3 text-gray-400 hover:text-gray-700 text-2xl"
              onClick={() => setShowInsuranceForm(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <div className="text-xs sm:text-sm">
              <GetForm />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;