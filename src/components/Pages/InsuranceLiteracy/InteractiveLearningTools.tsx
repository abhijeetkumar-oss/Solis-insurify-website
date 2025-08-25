'use client'; // if using app router

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from "next/link";
import { calculatorsData, iconMap } from '../../../utils/Datacalc';

import {
  FaCalculator, FaHeartbeat, FaCar, FaHome, FaArrowRight,
  FaFilePdf, FaDownload
} from 'react-icons/fa';
import { CalendarDays } from 'lucide-react';

import shareIcon from '../../../../public/images/share.png';
import viewIcon from '../../../../public/images/pdf.png';
import playIcon from '../../../../public/images/play.png';
// import termDoc from '../../../../public/doc/Term_Insurance_Guide.pdf';

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import FaqAccordion from './Faq';
import hdfcHealth from '../../../../public/images/Video Thumbnails/hdfc health thumbnail.png'
import hdfcLife from '../../../../public/images/Video Thumbnails/hdfc life thumbnail.png'
import credit from '../../../../public/images/Video Thumbnails/indusind bank credit card humbnail.jpg'
import india from '../../../../public/images/Video Thumbnails/indiafirst life insurance thumbnail.jpg'
import Travel from '../../../../public/images/Video Thumbnails/Insurify_Thumbnail_Travel Far worry less.jpg'


const files = [
  { title: "Insurance Terms Glossary", url: "/doc/Insurance Terms Glossary.pdf" },
  { title: "Term Insurance Guide", url: "/doc/Term Insurance Guide.pdf" },
  { title: "Rural Insurance Guide", url: "/doc/Rural Insurance Guide.pdf" },
  { title: "Claims Process Handbook", url: "/doc/Claim Process Handbook.pdf" },
];

export default function InteractiveLearningTools() {
  const [activeTab, setActiveTab] = useState('workshops');
  const [play, setPlay] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const router = useRouter();

  type ResourceFile = {
    title: string;
    url: string;
  };


  // file sharing handlers (optional: adjust for SSR as needed)
  const handleShare = (file: ResourceFile) => {
    const fileUrl = window.location.origin + file.url;
    if (navigator.share) {
      navigator.share({
        title: file.title,
        text: "Check out this document",
        url: fileUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(fileUrl);
      alert("Link copied to clipboard!");
    }
  };
  const handleView = (file: ResourceFile) => window.open(file.url, "_blank");
  const handleDownload = (file: ResourceFile) => {
    const link = document.createElement("a");
    link.href = file.url;
    link.setAttribute("download", file.title + ".pdf");
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Interactive Learning Tools</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our range of interactive tools designed to make insurance concepts easier to understand.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {[
                { key: 'workshops', label: 'Video Tutorials' },
                // { key: 'calculators', label: 'Interactive Calculators' },
                { key: 'guides', label: 'Downloadable Guides' },
                { key: 'learn', label: 'Learn' },
                { key: 'faq', label: 'FAQ' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-4 font-medium whitespace-nowrap cursor-pointer ${activeTab === tab.key ? 'text-[#F26422] border-b-2 border-[#F26422]' : 'text-gray-600 hover:text-gray-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="p-6">
            {/* --- Video Tutorials --- */}
            {activeTab === 'workshops' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* YouTube Video Card */}
                <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden w-full max-w-sm">
                  {/* Image Section */}
                  <Link
                    href="https://www.youtube.com/shorts/nTdCQ6B4XKQ"
                    target="_blank"
                    className="block"
                  >
                    <div className="bg-white shadow-md rounded-lg overflow-hidden w-full max-w-sm hover:shadow-lg transition-shadow duration-200">
                      {/* Image Section */}
                      <div className="w-full h-56 relative">
                        <Image
                          src={hdfcHealth}
                          alt="HDFC Health"
                          fill
                          className="object-cover p-4"
                          priority
                        />
                      </div>
                      {/* Text Section */}
                      <div className="p-4">
                        <h4 className="text-lg font-bold text-gray-800">
                          HDFC Health Insurance
                        </h4>
                        <p className="text-gray-600 text-sm mt-2">
                          Watch this short video to understand the benefits of HDFC health
                          insurance.
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* More Example Tutorials */}
                <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden w-full max-w-sm">
                  {/* Image Section */}
                  <Link
                    href="https://www.youtube.com/shorts/l1onR-ZqWWo"
                    target="_blank"
                    className="block"
                  >
                    <div className="bg-white shadow-md rounded-lg overflow-hidden w-full max-w-sm hover:shadow-lg transition-shadow duration-200">
                      {/* Image Section */}
                      <div className="w-full h-56 relative">
                        <Image
                          src={hdfcLife}
                          alt="HDFC Life"
                          fill
                          className="object-cover p-4"
                          priority
                        />
                      </div>
                      {/* Text Section */}
                      <div className="p-4">
                        <h4 className="text-lg font-bold text-gray-800">
                          HDFC Life Insurance
                        </h4>
                        <p className="text-gray-600 text-sm mt-2">
                          Watch this short video to understand the benefits of HDFC life
                          insurance.
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
                 <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden w-full max-w-sm">
                  {/* Image Section */}
                  <Link
                    href="https://www.youtube.com/shorts/EgXLa7_yvQs"
                    target="_blank"
                    className="block"
                  >
                    <div className="bg-white shadow-md rounded-lg overflow-hidden w-full max-w-sm hover:shadow-lg transition-shadow duration-200">
                      {/* Image Section */}
                      <div className="w-full h-56 relative">
                        <Image
                          src={credit}
                          alt="HDFC Health"
                          fill
                          className="object-cover p-4"
                          priority
                        />
                      </div>
                      {/* Text Section */}
                      <div className="p-4">
                        <h4 className="text-lg font-bold text-gray-800">
                          Induslnd Credit Card Insurance
                        </h4>
                        <p className="text-gray-600 text-sm mt-2">
                          Watch this short video to understand the benefits of Induslnd Credit Card Insurance
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="bg-gray-50 shadow-md rounded-lg overflow-hidden w-full max-w-sm">
                  {/* Image Section */}
                  <Link
                    href="https://www.youtube.com/shorts/kXcNRh8EgCc"
                    target="_blank"
                    className="block"
                  >
                    <div className="bg-white shadow-md rounded-lg overflow-hidden w-full max-w-sm hover:shadow-lg transition-shadow duration-200">
                      {/* Image Section */}
                      <div className="w-full h-56 relative">
                        <Image
                          src={Travel}
                          alt="HDFC Health"
                          fill
                          className="object-cover p-4"
                          priority
                        />
                      </div>
                      {/* Text Section */}
                      <div className="p-4">
                        <h4 className="text-lg font-bold text-gray-800">
                          HDFC Travel Insurance
                        </h4>
                        <p className="text-gray-600 text-sm mt-2">
                          Watch this short video to understand the benefits of HDFC travel
                          insurance.
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            )}
            {/* --- Calculators --- */}
            {activeTab === 'calculators' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {calculatorsData.map((calc, idx) => {
                  const Icon = iconMap[calc.icon];
                  return (
                    <div key={idx} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                      <div className="flex items-center mb-4">
                        {Icon && <Icon className="text-2xl text-[#2D3691] mr-4" />}
                        <h4 className="text-lg font-bold text-gray-700">{calc.title}</h4>
                      </div>
                      <p className="text-left text-gray-600 mb-4">{calc.description}</p>
                      <button
                        onClick={() => router.push(calc.route)}
                        className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap"
                      >
                        Use Calculator <FaArrowRight className="ml-2" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
            {/* --- Downloadable Guides --- */}
            {activeTab === 'guides' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {files.map((file, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex items-center mb-4">
                      <FaFilePdf className="text-2xl text-[#F26422] mr-4" />
                      <h4 className="text-lg font-bold text-gray-700">{file.title}</h4>
                    </div>
                    <p className="text-left text-gray-600 mb-4">
                      {file.title === 'Insurance Terms Glossary' && "An easy-to-understand glossary explaining common insurance terms and concepts."}
                      {file.title === 'Term Insurance Guide' && "A comprehensive guide covering all aspects of insurance planning for individuals and families."}
                      {file.title === 'Rural Insurance Guide' && "Specialized guide for rural communities to understand insurance benefits and options."}
                      {file.title === 'Claims Process Handbook' && "Step-by-step guide to navigating the insurance claims process efficiently."}
                    </p>
                    <a
                      href={file.url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap">
                        Download PDF <FaDownload className="ml-2" />
                      </button>
                    </a>
                  </div>
                ))}
              </div>
            )}
            {/* --- Learn (Latest Updates) --- */}
            {activeTab === 'learn' && (
              <div className="px-4 py-4 sm:px-6 md:px-10 lg:px-20 bg-white rounded-lg max-w-full text-gray-700">
                <h2 className="text-base sm:text-lg font-semibold mb-4">Latest Updates</h2>
                <div className="border rounded-md p-4 bg-gray-50">
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                    <p className="text-sm font-semibold">New Product PDFs</p>
                    <div className="flex items-center gap-2 text-sm border px-1 py-1 rounded-md cursor-pointer">
                      <CalendarDays size={16} />
                      <DatePicker
                        selected={selectedDate}
                        onChange={(date: Date | null) => setSelectedDate(date)}
                        dateFormat="MMMM yyyy"
                        showMonthYearPicker
                        placeholderText="Select Month & Year"
                        className="outline-none bg-transparent cursor-pointer text-sm"
                      />

                    </div>
                  </div>
                  {/* List of Files */}
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white hover:bg-gray-100 p-3 border-t first:border-t-0"
                    >
                      <span className="mb-2 sm:mb-0">{file.title}</span>
                      <div className="flex gap-4 text-red-600">
                        <Image
                          src={shareIcon}
                          alt="Share"
                          width={20}
                          height={20}
                          className="w-5 h-5 cursor-pointer"
                          onClick={() => handleShare(file)}
                        />
                        <Image
                          src={viewIcon}
                          alt="View"
                          width={20}
                          height={20}
                          className="w-5 h-5 cursor-pointer"
                          onClick={() => handleView(file)}
                        />
                        {/* <Image
                          src={playIcon}
                          alt="Download"
                          width={20}
                          height={20}
                          className="w-5 h-5 cursor-pointer"
                          onClick={() => handleDownload(file)}
                        /> */}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* --- FAQ --- */}
            {activeTab === 'faq' && <FaqAccordion />}
          </div>
        </div>
      </div>
    </section>
  );
}