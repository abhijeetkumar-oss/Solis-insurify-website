import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import GetForm from '../component/Getquate.tsx';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Products & Services", path: "/products" },
    { name: "Insurance Literacy", path: "/insuranceliteracy" },
    { name: "Advisory Services", path: "/advisory" },
    { name: "Key People", path: "/keypeople" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className=" mx-auto px-6 flex justify-between items-center h-20">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              src="insurify.png"
              alt="SolisInsurify Logo"
              className="w-24 sm:w-24 md:w-28 lg:w-32"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="font-sora hidden lg:flex items-center space-x-2 whitespace-nowrap">
          <nav>
            <ul className="flex space-x-6">
              {navLinks.map((link, index) => (
                <li key={index}>
                  {link.path.startsWith("/") ? (
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        isActive
                          ? "text-[#F26422] font-[16px]"
                          : "text-gray-800 font-[16px]"
                      }
                    >
                      {link.name}
                    </NavLink>
                  ) : (
                    <a href={link.path} className="font-opensans text-gray-800 font-[16px]">
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <button
            className="bg-[#F26422] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer"
            onClick={() => setShowInsuranceForm(true)}
          >
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 cursor-pointer"
          >
            <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"} text-2xl`}></i>
          </button>
        </div>
      </div>

    {isMenuOpen && (
  <div className="lg:hidden bg-white shadow-lg">
    <nav className="container mx-auto px-6 py-4">
      <ul className="space-y-4">
        <li>
          <Link
            to="/"
            className="text-gray-800 hover:text-[#F26422] font-[16px]"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/about-us"
            className="text-gray-800 hover:text-[#F26422] font-[16px]"
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            to="/products"
            className="text-gray-800 hover:text-[#F26422] font-[16px]"
            onClick={() => setIsMenuOpen(false)}
          >
            Products & Services
          </Link>
        </li>
        <li>
          <Link
            to="/insuranceliteracy"
            className="text-gray-800 hover:text-[#F26422] font-[16px]"
            onClick={() => setIsMenuOpen(false)}
          >
            Insurance Literacy
          </Link>
        </li>
        <li>
          <Link
            to="/advisory"
            className="text-gray-800 hover:text-[#F26422] font-[16px]"
            onClick={() => setIsMenuOpen(false)}
          >
            Advisory Services
          </Link>
        </li>
        <li>
          <Link
            to="/keypeople"
            className="block text-gray-800 hover:text-[#F26422]"
            onClick={() => setIsMenuOpen(false)}
          >
            Key People
          </Link>
        </li>
        <li>
          <Link
            to="/contact-us"
            className="block text-gray-800 hover:text-[#F26422]"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact Us
          </Link>
        </li>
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
          <div className="bg-white rounded-lg p-3 sm:p-2 w-2/3 max-w-md md:max-w-2xl relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl sm:text-2xl"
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