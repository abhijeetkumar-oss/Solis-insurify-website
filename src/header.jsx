import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { NavLink } from "react-router-dom";

const Header = () => {
     const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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
  { name: "About Us", path: "/about" },
  { name: "Products & Services", path: "/products" },
  { name: "Insurance Literacy", path: "/insuranceliteracy" },
  { name: "Advisory Services", path: "/advisory" },
  { name: "Key People", path: "/keypeople" },
  { name: "Contact Us", path: "/contactus" },
];
  return (
  <header
      className={`fixed top-0 left-0 right-0 bg-white shadow-md z-50 transition-opacity duration-300 ${
        isScrolled ? "opacity-100" : "opacity-85"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center h-20">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
          <img src="insurify.png" alt="SolisInsurify Logo" className="w-32" />
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="font-sora hidden lg:flex items-center space-x-8">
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
          <button className="bg-[#F26422] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">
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

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg ">
          <nav className="container mx-auto px-6 py-4">
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-gray-800 hover:text-[#F26422] font-[16px]">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-800 hover:text-[#F26422] font-[16px]">About Us</Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-800 hover:text-[#F26422] font-[16px]">Products & Services</Link>
              </li>
               <li>
                <Link to="/insuranceliteracy" className="text-gray-800 hover:text-[#F26422] font-[16px]">Insurance Literacy</Link>
              </li>
               <li>
                <Link to="/advisory" className="text-gray-800 hover:text-[#F26422] font-[16px]">Advisory Services</Link>
              </li>
              <li>
                <Link to ="/keypeople" className="block text-gray-800 hover:text-[#F26422] ">Key People</Link>
              </li>
              <li>
                <Link to="/contactus" className="block text-gray-800 hover:text-[#F26422] ">Contact Us</Link>
              </li>
              <li>
                <button className="w-full bg-[#F26422] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300">
                  Get a Quote
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>

  );
}   
export default Header;