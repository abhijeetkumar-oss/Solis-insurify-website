// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LitImg from '../assets/images/literacy.jpg';
import Play from '../assets/images/play.gif';
import shareIcon from '../assets/images/share.png';
import viewIcon from '../assets/images/pdf.png';
import PlayIcon from '../assets/images/play.png';
import calculatorsData from '../utiles/Datacal';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CalendarDays } from "lucide-react";
import { Helmet } from 'react-helmet';


const App = () => {
  const [activeTab, setActiveTab] = useState('workshops');
  const [openCalculator, setOpenCalculator] = useState(null); // null or 'life'/'health'/'auto'/'home'
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState({
    type: 'all',
    location: 'all'
  });
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const workshops = [
    {
      id: 1,
      date: new Date(2025, 5, 15),
      time: '10:00 AM - 12:00 PM',
      title: 'Understanding Health Insurance Basics',
      location: 'Mumbai',
      type: 'in-person',
      description: 'Learn the fundamentals of health insurance coverage and how to choose the right plan for your family.'
    },
    {
      id: 2,
      date: new Date(2025, 5, 18),
      time: '2:00 PM - 4:00 PM',
      title: 'Life Insurance Planning Workshop',
      location: 'Delhi',
      type: 'in-person',
      description: 'Discover how life insurance can protect your family\'s financial future and provide peace of mind.'
    },
    {
      id: 3,
      date: new Date(2025, 5, 20),
      time: '11:00 AM - 1:00 PM',
      title: 'Rural Insurance Awareness Program',
      location: 'Pune',
      type: 'in-person',
      description: 'Special program designed to help rural communities understand insurance benefits and options.'
    },
    {
      id: 4,
      date: new Date(2025, 5, 22),
      time: '3:00 PM - 4:30 PM',
      title: 'Insurance Policy Terms Explained',
      location: 'Virtual',
      type: 'virtual',
      description: 'Breaking down complex insurance terminology into simple, understandable concepts.'
    },
    {
      id: 5,
      date: new Date(2025, 5, 25),
      time: '1:00 PM - 3:00 PM',
      title: 'Small Business Insurance Essentials',
      location: 'Bangalore',
      type: 'in-person',
      description: 'Learn how to protect your small business with the right insurance coverage.'
    },
    {
      id: 6,
      date: new Date(2025, 5, 28),
      time: '10:00 AM - 11:30 AM',
      title: 'Insurance Claims Process Simplified',
      location: 'Virtual',
      type: 'virtual',
      description: 'Step-by-step guidance on navigating the insurance claims process efficiently.'
    }
  ];
  const files = [
    { title: "Term Insurance Guide", url: "/Term_Insurance_Guide.pdf" },
    { title: "Insurance Terms Glossary", url: "/Insurance_Terms_Glossary.pdf" },
    { title: "Claims Process Handbook", url: "/Claims_Process_Handbook.pdf" },
    { title: "Rural Insurance Guide", url: "/Rural_Insurance_Guide.pdf" },
  ];


  const [selectedDate, setSelectedDate] = useState(new Date());
  const filteredWorkshops = workshops.filter(workshop => {
    const typeMatch = selectedFilters.type === 'all' || workshop.type === selectedFilters.type;
    const locationMatch = selectedFilters.location === 'all' || workshop.location === selectedFilters.location;
    const monthMatch = workshop.date.getMonth() === currentMonth && workshop.date.getFullYear() === currentYear;
    return typeMatch && locationMatch && monthMatch;
  });
  const educationalResources = [
    {
      id: 1,
      title: 'Insurance Basics Guide',
      description: 'A comprehensive introduction to different types of insurance and their importance.',
      icon: 'fa-book'
    },
    {
      id: 2,
      title: 'Policy Comparison ',
      description: 'Interactive tools to help you compare different insurance policies and their benefits.',
      icon: 'fa-balance-scale'
    },
    {
      id: 3,
      title: 'Insurance Glossary',
      description: 'A detailed glossary explaining common insurance terms and concepts in simple language.',
      icon: 'fas fa-info-circle'
    },
    {
      id: 4,
      title: 'Rural Insurance Guide',
      description: 'Special resources designed for rural communities to understand insurance benefits.',
      icon: 'fa-home'
    }
  ];
  //file downloading sharing//

  // Share file
  const handleShare = (file) => {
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

  // View file in new tab
  const handleView = (file) => {
    window.open(file.url, "_blank");
  };

  // Download file
  const handleDownload = (file) => {
    const link = document.createElement("a");
    link.href = `${process.env.PUBLIC_URL}${file.url}`;
    link.setAttribute("download", file.title + ".pdf");
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };
  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Helmet>
        <title>Insurance-Literacy - solis</title>
      </Helmet>
      {/* Hero Section */}
      <section className="relative pt-20 overflow-hidden" style={{
        backgroundImage: `url(${LitImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'bottom',
        height: '400px'
      }}></section>

      {/* Insurance Literacy Programs Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-5">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Insurance Literacy Programs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              At Solis Insurify IMF Pvt. Ltd., we are on a mission to enhance insurance
              awareness across India, especially in underserved communities. Our
              dedicated insurance literacy campaigns aim to educate individuals and
              businesses about the importance of insurance and how to select the best
              policies.
            </p>
          </div>
        </div>
      </section>

      {/* Our Key Initiatives Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Key Initiatives</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our dedicated insurance literacy campaigns aim to educate individuals and businesses about the importance of insurance and how to select the best policies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                <i className="fas fa-map-marked-alt text-3xl text-[#2D3691]"></i>
              </div>
              <div className="flex justify-center gap-4 mb-4">
                <h3 className="text-md lg:text-xl font-bold text-gray-800">Campaigns</h3>
                <span className="bg-red-100 text-red-600 border border-red-300 rounded-lg px-2 py-1 text-[12px] font-semibold">
                  Coming Soon
                </span>
              </div>
              <p className="text-gray-600">Focused initiatives targeting rural and semi-rural India to increase insurance awareness and accessibility.</p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                <i className="fas fa-users text-3xl text-[#2D3691]"></i>
              </div>
              <div className="flex justify-center gap-4 mb-4">
                <h3 className="text-md lg:text-xl font-bold text-gray-800">Workshops</h3>
                <span className="bg-red-100 text-red-600 border border-red-300 rounded-lg px-2 py-1 text-[12px] font-semibold">
                  Coming Soon
                </span>
              </div>
              <p className="text-gray-600">Engaging seminars and workshops conducted in local communities to educate about insurance benefits.</p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                <i className="fas fa-laptop text-3xl text-[#2D3691]"></i>
              </div>
              <div className="flex justify-center gap-3 mb-4">
                <h3 className="text-md lg:text-xl font-bold text-gray-800">Online Resources</h3>
                <img
                  src={Play}
                  alt="Video Icon"
                  className="w-8 h-8 mt-0 inline-block"
                />
              </div>
              <p className="text-gray-600">Digital tools and educational materials that simplify complex insurance terms and conditions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Resources */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Educational Resources</h2>
            <p className="  text-gray-600 max-w-2xl mx-auto">Access our comprehensive collection of resources designed to help you understand insurance better.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {educationalResources.map(resource => (
              <div
                key={resource.id}
                className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="p-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#2D3691]/10 flex items-center justify-center mb-4">
                    <i className={`fas ${resource.icon} text-2xl text-[#2D3691]`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 mb-4">{resource.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Calendar */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Upcoming Workshops & Events</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Join our educational sessions to enhance your understanding of insurance and make informed decisions.</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center">
                    <button onClick={handlePrevMonth} className="text-gray-500 hover:text-gray-700 cursor-pointer">
                      <i className="fas fa-chevron-left text-sm lg:text-lg"></i>
                    </button>
                    <h3 className="text-xl font-bold text-gray-800 mx-4">{months[currentMonth]} {currentYear}</h3>
                    <button onClick={handleNextMonth} className="text-gray-500 hover:text-gray-700 cursor-pointer">
                      <i className="fas fa-chevron-right text-sm lg:text-lg"></i>
                    </button>
                  </div>
                  <div className="flex space-x-4">
                    <div className="relative">
                      <select
                        className="appearance-none bg-gray-50  border border-gray-300 text-gray-700 py-2 py-2 px-3 lg:py-2 lg:px-4 pr-6 lg:pr-8  rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                        value={selectedFilters.type}
                        onChange={(e) => setSelectedFilters({ ...selectedFilters, type: e.target.value })}
                      >
                        <option value="all">All Types</option>
                        <option value="in-person">In-Person</option>
                        <option value="virtual">Virtual</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i className="fas fa-chevron-down text-sm"></i>
                      </div>
                    </div>
                    <div className="relative">
                      <select
                        className="appearance-none bg-gray-50 border border-gray-300 text-gray-700 py-2 px-3 lg:py-2 lg:px-4 pr-6 lg:pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                        value={selectedFilters.location}
                        onChange={(e) => setSelectedFilters({ ...selectedFilters, location: e.target.value })}
                      >
                        <option value="all">Locations</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Pune">Pune</option>
                        <option value="Virtual">Virtual</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i className="fas fa-chevron-down text-sm"></i>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  {filteredWorkshops.length > 0 ? (
                    filteredWorkshops.map(workshop => (
                      <div key={workshop.id} className="bg-gray-50 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between hover:bg-gray-100 transition-colors duration-200">
                        <div className="flex flex-col md:flex-row md:items-center mb-4 md:mb-0">
                          <div className="bg-white rounded-lg p-3 text-center mr-0 md:mr-6 mb-4 md:mb-0 w-full md:w-auto">
                            <span className="block text-lg font-bold text-[#2D3691]">{workshop.date.getDate()}</span>
                            <span className="block text-sm text-gray-600">{months[workshop.date.getMonth()].substring(0, 3)}</span>
                          </div>
                          <div>
                            <h4 className="text-left text-lg font-bold text-gray-800">{workshop.title}</h4>
                            <p className=" text-left text-gray-600 mb-2">{workshop.description}</p>
                            <div className="flex flex-wrap items-center text-sm text-gray-500">
                              <span className="flex items-center mr-4 mb-2 md:mb-0">
                                <i className="fas fa-clock mr-2"></i> {workshop.time}
                              </span>
                              <span className="flex items-center mr-4 mb-2 md:mb-0">
                                <i className="fas fa-map-marker-alt mr-2"></i> {workshop.location}
                              </span>
                              <span className="flex items-center mb-2 md:mb-0">
                                <i className="fas fa-tag mr-2"></i> {workshop.type === 'virtual' ? 'Virtual' : 'In-Person'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button className="bg-[#F26422] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">
                          Register Now
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <i className="fas fa-calendar-times text-4xl text-gray-400 mb-4"></i>
                      <p className="text-gray-600">No workshops scheduled for this month with the selected filters.</p>
                      <button
                        onClick={() => setSelectedFilters({ type: 'all', location: 'all' })}
                        className="mt-4 text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 cursor-pointer"
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Learning Tools */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Interactive Learning Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our range of interactive tools designed to make insurance concepts easier to understand.</p>
          </div>
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex overflow-x-auto">
                <button
                  onClick={() => setActiveTab('workshops')}
                  className={`px-6 py-4 font-medium whitespace-nowrap cursor-pointer ${activeTab === 'workshops' ? 'text-[#F26422] border-b-2 border-[#F26422]' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Video Tutorials
                </button>
                {/* <button
                  onClick={() => setActiveTab('calculators')}
                  className={`px-6 py-4 font-medium whitespace-nowrap cursor-pointer ${activeTab === 'calculators' ? 'text-[#F26422] border-b-2 border-[#F26422]' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Interactive Calculators
                </button> */}
                <button
                  onClick={() => setActiveTab('guides')}
                  className={`px-6 py-4 font-medium whitespace-nowrap cursor-pointer ${activeTab === 'guides' ? 'text-[#F26422] border-b-2 border-[#F26422]' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Downloadable Guides
                </button>
                <button
                  onClick={() => setActiveTab('learn')}
                  className={`px-6 py-4 font-medium whitespace-nowrap cursor-pointer ${activeTab === 'learn' ? 'text-[#F26422] border-b-2 border-[#F26422]' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Learn
                </button>
                <button
                  onClick={() => setActiveTab('faq')}
                  className={`px-6 py-4 font-medium whitespace-nowrap cursor-pointer ${activeTab === 'faq' ? 'text-[#F26422] border-b-2 border-[#F26422]' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  FAQ
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-6"></div>
              {activeTab === 'workshops' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200">
                    <div className="aspect-w-16 aspect-h-9 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                     <div className="relative w-full pt-[56.25%] mb-4 rounded-lg overflow-hidden">
  <iframe
    src="https://www.youtube.com/embed/jpAY1f_1A5M?start=120"
    title="Health Insurance Basics"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    className="absolute top-0 left-0 w-full h-full"
  ></iframe>
</div>

                    </div>
                    <h4 className="text-lg font-bold text-gray-800 mb-2">Health Insurance Basics</h4>

                    <p className="text-gray-600 text-sm">Learn the fundamentals of health insurance and how to choose the right coverage for your needs.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200">
                    <div className="aspect-w-16 aspect-h-9 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src="https://readdy.ai/api/search-image?query=A%2520professional%2520video%2520tutorial%2520screenshot%2520showing%2520an%2520instructor%2520explaining%2520life%2520insurance%2520concepts%2520with%2520visual%2520aids%2520and%2520graphics.%2520The%2520scene%2520appears%2520educational%2520and%2520informative.%2520Clean%252C%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones.%2520The%2520image%2520conveys%2520educational%2520content%2520about%2520life%2520insurance%2520in%2520a%2520professional%2520context.&width=600&height=338&seq=video2&orientation=landscape"
                        alt="Life Insurance Planning"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-lg font-bold text-gray-800 mb-2">Life Insurance Planning</h4>
                    <p className="text-gray-600 text-sm">Understand how life insurance works and how to secure your family's financial future.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200">
                    <div className="aspect-w-16 aspect-h-9 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src="https://readdy.ai/api/search-image?query=A%2520professional%2520video%2520tutorial%2520screenshot%2520showing%2520an%2520instructor%2520explaining%2520auto%2520insurance%2520concepts%2520with%2520visual%2520aids%2520and%2520graphics.%2520The%2520scene%2520appears%2520educational%2520and%2520informative.%2520Clean%252C%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones.%2520The%2520image%2520conveys%2520educational%2520content%2520about%2520auto%2520insurance%2520in%2520a%2520professional%2520context.&width=600&height=338&seq=video3&orientation=landscape"
                        alt="Auto Insurance Coverage"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-lg font-bold text-gray-800 mb-2">Auto Insurance Coverage</h4>
                    <p className="text-gray-600 text-sm">Learn about different types of auto insurance coverage and what's right for you.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200">
                    <div className="aspect-w-16 aspect-h-9 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src="https://readdy.ai/api/search-image?query=A%2520professional%2520video%2520tutorial%2520screenshot%2520showing%2520an%2520instructor%2520explaining%2520home%2520insurance%2520concepts%2520with%2520visual%2520aids%2520and%2520graphics.%2520The%2520scene%2520appears%2520educational%2520and%2520informative.%2520Clean%252C%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones.%2520The%2520image%2520conveys%2520educational%2520content%2520about%2520home%2520insurance%2520in%2520a%2520professional%2520context.&width=600&height=338&seq=video4&orientation=landscape"
                        alt="Home Insurance Guide"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-lg font-bold text-gray-800 mb-2">Home Insurance Guide</h4>
                    <p className="text-gray-600 text-sm">Discover how to protect your home and belongings with the right insurance coverage.</p>
                  </div>
                </div>
              )}
              {activeTab === 'calculators' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {calculatorsData.map((calc, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                      <div className="flex items-center mb-4">
                        <i className={`fas ${calc.icon} text-2xl text-[#2D3691] mr-4`}></i>
                        <h4 className="text-lg font-bold text-gray-800">{calc.title}</h4>
                      </div>
                      <p className="text-left text-gray-600 mb-4">{calc.description}</p>
                      <button
                        onClick={() => navigate(calc.route)}
                        className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap"
                      >
                        Use Calculator <i className="fas fa-arrow-right ml-2"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'guides' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-file-pdf text-2xl text-[#F26422] mr-4"></i>
                      <h4 className="text-lg font-bold text-gray-800">Complete Insurance Guide</h4>
                    </div>
                    <p className="text-left text-gray-600 mb-4">A comprehensive guide covering all aspects of insurance planning for individuals and families.</p>
                    <a
                      href="/Term_Insurance_Guide.pdf"
                      download="Term_Insurance_Guide.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap">
                        Download PDF <i className="fas fa-download ml-2"></i>
                      </button>
                    </a>



                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-file-pdf text-2xl text-[#F26422] mr-4"></i>
                      <h4 className="text-lg font-bold text-gray-800">Insurance Terms Glossary</h4>
                    </div>
                    <p className="text-left text-gray-600 mb-4">An easy-to-understand glossary explaining common insurance terms and concepts.</p>
                    <a
                      href="/Insurance_Terms_Glossary.pdf"
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap">
                        Download PDF <i className="fas fa-download ml-2"></i>
                      </button>
                    </a>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-file-pdf text-2xl text-[#F26422] mr-4"></i>
                      <h4 className="text-lg font-bold text-gray-800">Claims Process Handbook</h4>
                    </div>
                    <p className="text-left text-gray-600 mb-4">Step-by-step guide to navigating the insurance claims process efficiently.</p>
                    <a
                      href="/Claims_Process_Handbook.pdf"
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap">
                        Download PDF <i className="fas fa-download ml-2"></i>
                      </button>
                    </a>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-file-pdf text-2xl text-[#F26422] mr-4"></i>
                      <h4 className="text-lg font-bold text-gray-800">Rural Insurance Guide</h4>
                    </div>
                    <p className="text-left text-gray-600 mb-4">Specialized guide for rural communities to understand insurance benefits and options.</p>
                    <a
                      href="/Rural_Insurance_Guide.pdf"
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap">
                        Download PDF <i className="fas fa-download ml-2"></i>
                      </button>
                    </a>
                  </div>
                </div>
              )}

              {activeTab === 'learn' && (
                <div className="px-4 py-4 sm:px-6 md:px-10 lg:px-20 bg-white rounded-lg max-w-full">
                  <h2 className="text-base sm:text-lg font-semibold mb-4">Latest Updates</h2>
                  <div className="border rounded-md p-4 bg-gray-50">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                      <p className="text-sm font-semibold">New Product PDFs</p>
                      <div className="flex items-center gap-2 text-sm border px-3 py-1 rounded-md cursor-pointer">
                        <CalendarDays size={16} />
                        <DatePicker
                          selected={selectedDate}
                          onChange={date => setSelectedDate(date)}
                          dateFormat="MMMM yyyy"
                          showMonthYearPicker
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
                          <img
                            src={shareIcon}
                            alt="Share"
                            className="w-5 h-5 cursor-pointer"
                            onClick={() => handleShare(file)}
                          />

                          {/* View */}
                          <img
                            src={viewIcon}
                            alt="View"
                            className="w-5 h-5 cursor-pointer"
                            onClick={() => handleView(file)}
                          />

                          {/* Download (was PlayIcon in your code) */}
                          <img
                            src={PlayIcon}
                            alt="Download"
                            className="w-5 h-5 cursor-pointer"
                            onClick={() => handleDownload(file)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'faq' && (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <h4 className="text-lg font-bold text-gray-800 mb-2">What is insurance and why do I need it?</h4>
                    <p className="text-gray-600">Insurance is a financial arrangement that provides protection against financial losses from specific risks. You need insurance to protect yourself, your family, and your assets from unexpected events that could cause significant financial hardship.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <h4 className="text-lg font-bold text-gray-800 mb-2">How do I choose the right insurance policy?</h4>
                    <p className="text-gray-600">Choosing the right policy involves assessing your specific needs, comparing different options, understanding the coverage details, and considering factors like premium costs, deductibles, and the insurer's reputation for customer service and claims handling.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <h4 className="text-lg font-bold text-gray-800 mb-2">What factors affect my insurance premium?</h4>
                    <p className="text-gray-600">Insurance premiums are affected by various factors including your age, location, past claims history, coverage amount, deductible level, and risk factors specific to the type of insurance (such as driving record for auto insurance or health conditions for health insurance).</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <h4 className="text-lg font-bold text-gray-800 mb-2">How do I file an insurance claim?</h4>
                    <p className="text-gray-600">To file a claim, contact your insurance provider as soon as possible after the incident. Provide all required documentation, including proof of loss, police reports (if applicable), and any other supporting evidence. Follow your insurer's specific claims process and keep records of all communications.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                    <h4 className="text-lg font-bold text-gray-800 mb-2">What insurance types are essential for most people?</h4>
                    <p className="text-gray-600">Most individuals should consider having health insurance, life insurance (especially if you have dependents), auto insurance (if you own a vehicle), and home/renters insurance to protect your property. The specific needs may vary based on your personal situation.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default App;