'use client';

import React, { Fragment, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog, DialogPanel, Transition } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import Logo from '../../../public/images/insurify.png';
import GetForm from '../Form';
import MegaMenu from '../Megamenu/Megamenu';

const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-close the drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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
    <header
  className={`fixed top-0 left-0 right-0 bg-white z-50 transition-all duration-300 ${
    isScrolled ? 'shadow-lg' : 'shadow-md'
  }`}
>
  {/* Container wrapper */}
  <div className="container mx-auto px-6">
    <div className="flex justify-between items-center h-20">
      {/* Logo */}
      <div className="flex items-center">
        <Link href="/" aria-label="SolisInsurify home">
          <Image
            src={Logo}
            alt="SolisInsurify Logo"
            className="w-24 sm:w-24 md:w-28 lg:w-32 cursor-pointer"
            priority
          />
        </Link>
      </div>

      {/* Desktop Nav (≥ lg) */}
      <div className="font-sora hidden lg:flex items-center lg:space-x-10 whitespace-nowrap ">
        <nav>
          <ul className="flex space-x-6">
            {navLinks.map((link) =>
              link.name === 'Products & Services' ? (
                <li key={link.name}>
                  <MegaMenu />
                </li>
              ) : (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className={`font-[16px] ${
                      pathname === link.path ? 'text-[#F26422]' : 'text-gray-800'
                    } hover:text-[#F26422]`}
                  >
                    {link.name}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>
        <button
          className="bg-[#F26422] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 cursor-pointer"
          onClick={() => setShowInsuranceForm(true)}
        >
          Get a Quote
        </button>
      </div>

      {/* Hamburger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="lg:hidden inline-flex items-center rounded-md p-2 text-gray-800 "
        aria-label="Open menu"
      >
        <Bars3Icon className="h-7 w-7" aria-hidden />
      </button>
    </div>
  </div>
</header>

  );
};

export default Header;
