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
  const navLinks: { name: string; path: string; external?: boolean }[] = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Products & Services', path: '/products&services' },
    { name: 'Insurance Awareness', path: '/insurance-awareness' },
    { name: 'Advisory Services', path: '/advisory-services' },
    // { name: 'Key People', path: '/key-people' },
    { name: 'Blog', path: '/blog' },
    { name: 'IRDAI Order', path: '/doc/irdai-order-solis-insurify.pdf', external: true },
    { name: 'Contact Us', path: '/contact-us' },
  ];
  return (
    <header
      className={`fixed top-0 left-0 right-0  bg-white z-50 transition-all duration-300 ${isScrolled ? 'shadow-lg' : 'shadow-md'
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
                alt="Solis Insurify logo"
                className="w-24 sm:w-24 md:w-28 lg:w-32 cursor-pointer"
                priority
              />
            </Link>
          </div>
          {/* Desktop Nav (≥ lg) */}
          <div className=" hidden lg:flex items-center lg:space-x-10 lg:whitespace-nowrap ">
            <nav>
              <ul className="flex space-x-6">
                {navLinks.map((link) =>
                  link.name === 'Products & Services' ? (
                    <li key={link.name}>
                      <MegaMenu />
                    </li>
                  ) : (
                    <li key={link.name}>
                      {link.external ? (
                        <a
                          href={link.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-[16px] text-gray-800 hover:text-[#F26422]"
                        >
                          {link.name}
                        </a>
                      ) : (
                      <Link
                        href={link.path}
                        className={`font-[16px] ${pathname === link.path ? 'text-[#F26422]' : 'text-gray-800'
                          } hover:text-[#F26422]`}
                      >
                        {link.name}
                      </Link>
                      )}
                    </li>
                  )
                )}
              </ul>
            </nav>
            <button
              className="bg-[#F26422] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#E05315] transition-colors duration-300 cursor-pointer"
              onClick={() => setShowInsuranceForm(true)}
            >
              Get a Quote
            </button>
          </div>
          {/* Hamburger (mobile & tablet: < lg) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden inline-flex items-center rounded-md p-2 text-gray-800 "
            aria-label="Open menu"
          >
            <Bars3Icon className="h-7 w-7" aria-hidden />
          </button>
        </div>
        {/* Mobile/Tablet Drawer */}
        <Dialog
          as="div"
          open={mobileOpen}
          onClose={setMobileOpen}
          className="relative z-[60] lg:hidden"
        >
          {/* Backdrop */}
          <Transition
            show={mobileOpen}
            as={Fragment}
            enter="transition-opacity ease-out duration-150"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/40" />
          </Transition>
          {/* Slide-over panel */}
          <div className="fixed inset-0 flex justify-end">
            <Transition
              show={mobileOpen}
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in duration-150"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <DialogPanel className="relative h-full w-full max-w-sm bg-white shadow-xl focus:outline-none flex flex-col">
                {/* Drawer header */}
                <div className="px-6 py-4  flex items-center justify-between">
                  <Link
                    href="/"
                    aria-label="SolisInsurify home"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Image src={Logo} alt="Solis Insurify logo" className="w-24" />
                  </Link>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 text-gray-800 hover:text-[#F26422]"
                    aria-label="Close menu"
                  >
                    <XMarkIcon className="h-7 w-7" aria-hidden />
                  </button>
                </div>
                {/* Drawer body */}
                <nav className="px-6 py-4 flex-1 overflow-y-auto">
                  <ul className="space-y-8">
                    {navLinks.map((link) =>
                      link.name === 'Products & Services' ? (
                        <li key={link.name} className="list-none">
                          {/* MegaMenu renders an accordion (Disclosure) on mobile/tablet */}
                          <MegaMenu onNavigate={() => setMobileOpen(false)} />
                        </li>
                      ) : (
                        <li key={link.name}>
                          {link.external ? (
                            <a
                              href={link.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-800 hover:text-[#F26422] text-[18px]"
                              onClick={() => setMobileOpen(false)}
                            >
                              {link.name}
                            </a>
                          ) : (
                          <Link
                            href={link.path}
                            className={`text-gray-800 hover:text-[#F26422] text-[18px] ${pathname === link.path ? 'text-[#F26422]' : ''
                              }`}
                            onClick={() => setMobileOpen(false)}
                          >
                            {link.name}
                          </Link>
                          )}
                        </li>
                      )
                    )}
                    <li>
                      <button
                        className="w-full bg-[#F26422] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#E05315] transition-colors duration-300"
                        onClick={() => {
                          setShowInsuranceForm(true);
                          setMobileOpen(false);
                        }}
                      >
                        Get a Quote
                      </button>
                    </li>
                  </ul>
                </nav>
              </DialogPanel>
            </Transition>
          </div>
        </Dialog>
        {/* GetForm Modal */}
        {showInsuranceForm && (
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setShowInsuranceForm(false)} // click outside to close
          >
            <div
              className="bg-white rounded-lg p-3 sm:p-4 w-full max-w-sm md:max-w-2xl relative"
              onClick={(e) => e.stopPropagation()} // stop inside clicks
            >
              {/* Close button */}
              <button
                type="button"
                className="absolute top-3 right-3 z-[999] 
             text-gray-500 hover:text-white 
             hover:bg-gray-500 rounded-full 
             w-8 h-8 flex items-center justify-center 
             transition-colors duration-200 focus:outline-none"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowInsuranceForm(false);
                }}
                aria-label="Close"
              >
                &times;
              </button>


              {/* Form content */}
              <div className="text-xs sm:text-sm">
                <GetForm />
              </div>
            </div>
          </div>

        )}
      </div>
    </header>
  );
};
export default Header