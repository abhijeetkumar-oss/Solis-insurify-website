'use client';
import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaClock, FaMapMarkerAlt, FaTag, FaCalendarTimes } from "react-icons/fa";
import Update from '../../../../public/images/stayupdate.png'
import Image from "next/image";
import { H2Icon } from "@heroicons/react/24/solid";

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const workshops = [
    // ...same array as your code...
    {
        id: 1,
        date: new Date(2025, 5, 15),
        time: '10:00 AM - 12:00 PM',
        title: 'Understanding Health Insurance Basics',
        location: 'Mumbai',
        type: 'in-person',
        description: 'Learn the fundamentals of health insurance coverage and how to choose the right plan for your family.'
    },
    // ... rest of workshops ...
];

const UpcomingWorkshops = () => {
    const [selectedFilters, setSelectedFilters] = useState({
        type: 'all',
        location: 'all'
    });
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    const filteredWorkshops = workshops.filter(workshop => {
        const typeMatch = selectedFilters.type === 'all' || workshop.type === selectedFilters.type;
        const locationMatch = selectedFilters.location === 'all' || workshop.location === selectedFilters.location;
        const monthMatch = workshop.date.getMonth() === currentMonth && workshop.date.getFullYear() === currentYear;
        return typeMatch && locationMatch && monthMatch;
    });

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
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Upcoming Workshops & Events</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto lg:whitespace-nowrap">
                        Join our educational sessions to enhance your understanding of insurance and make informed decisions.
                    </p>
                </div>
                <div className="max-w-5xl mx-auto">
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center">
                                    <button onClick={handlePrevMonth} className="text-gray-500 hover:text-gray-700  ">
                                        <FaChevronLeft />
                                    </button>
                                    <h2 className="text-[11px] lg:text-[18px] font-regular text-gray-500 mx-2 lg:mx-4">
                                        {months[currentMonth]} {currentYear}
                                    </h2>
                                    <button onClick={handleNextMonth} className="text-gray-500 hover:text-gray-700  cursor-not-allowed">
                                        <FaChevronRight />
                                    </button>
                                </div>
                                <div className="flex space-x-1 lg:space-x-5">
                                    <select
                                        className="bg-[#F7F8FA] border border-gray-300 rounded-xl px-2 lg:px-4 py-2 pr-4 text-[12px] lg:text-[18px] text-gray-700 font-regular focus:outline-none focus:ring-2 focus:ring-[#2D3691] shadow-none transition-all duration-200"
                                        value={selectedFilters.type}
                                        onChange={e => setSelectedFilters({ ...selectedFilters, type: e.target.value })}
                                    >
                                        <option value="all">All Types</option>
                                        <option value="in-person">In-Person</option>
                                        <option value="virtual">Virtual</option>
                                    </select>
                                    <select
                                        className="bg-[#F7F8FA] border border-gray-300 rounded-xl px-2 lg:px-4 py-2 text-[12px] lg:text-[18px]  text-gray-700 font-regular focus:outline-none focus:ring-2 focus:ring-[#2D3691] shadow-none transition-all duration-200"
                                        value={selectedFilters.location}
                                        onChange={e => setSelectedFilters({ ...selectedFilters, location: e.target.value })}
                                    >
                                        <option value="all">Locations</option>
                                        <option value="Mumbai">Mumbai</option>
                                        <option value="Delhi">Delhi</option>
                                        <option value="Bangalore">Bangalore</option>
                                        <option value="Pune">Pune</option>
                                        <option value="Virtual">Virtual</option>
                                    </select>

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
                                                    <h4 className="text-left text-lg font-bold text-gray-700">{workshop.title}</h4>
                                                    <p className=" text-left text-gray-600 mb-2">{workshop.description}</p>
                                                    <div className="flex flex-wrap items-center text-sm text-gray-500">
                                                        <span className="flex items-center mr-4 mb-2 md:mb-0">
                                                            <FaClock className="mr-2" /> {workshop.time}
                                                        </span>
                                                        <span className="flex items-center mr-4 mb-2 md:mb-0">
                                                            <FaMapMarkerAlt className="mr-2" /> {workshop.location}
                                                        </span>
                                                        <span className="flex items-center mb-2 md:mb-0">
                                                            <FaTag className="mr-2" /> {workshop.type === 'virtual' ? 'Virtual' : 'In-Person'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="bg-[#F26422] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">
                                                Register Now
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8">
                                        <div className="flex flex-col items-center">
                                            <Image
                                                src={Update}
                                                alt="Literacy Hero"
                                                width={600}
                                                height={600}
                                                className="w-40 h-auto mb-4" // use mb-4 instead of mr-10
                                            />
                                            <p className="text-gray-700 text-center">Stay tuned for updates</p>
                                        </div>
                                        {/* <button
                                            onClick={() => setSelectedFilters({ type: 'all', location: 'all' })}
                                            className="mt-4 text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 cursor-pointer"
                                        >
                                            Clear filters
                                        </button> */}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UpcomingWorkshops;