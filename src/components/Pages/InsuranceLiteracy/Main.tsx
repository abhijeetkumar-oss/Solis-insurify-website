import React from 'react';
import Image from 'next/image';
import LitImg from '../../../../public/images/insurance-literacy.svg';
import Play from '../../../../public/images/play.gif';
import InteractiveLearningTools from './InteractiveLearningTools';
import UpcomingWorkshops from './Workshops&Events';
import { FaBook, FaBalanceScale, FaInfoCircle, FaHome, FaMapMarkedAlt, FaUsers, FaLaptop } from "react-icons/fa";


export default function InsuranceLiteracy() {
    const educationalResources = [
        {
            id: 1,
            title: 'Insurance Basics Guide',
            description: 'A comprehensive introduction to different types of insurance and their importance.',
            icon: 'book'
        },
        {
            id: 2,
            title: 'Policy Comparison ',
            description: 'Interactive tools to help you compare different insurance policies and their benefits.',
            icon: 'balance-scale'
        },
        // {
        //     id: 3,
        //     title: 'Insurance Glossary',
        //     description: 'A detailed glossary explaining common insurance terms and concepts in simple language.',
        //     icon: 'info-circle'
        // },
        {
            id: 4,
            title: 'Rural Insurance Guide',
            description: 'Special resources designed for rural communities to understand insurance benefits.',
            icon: 'home'
        }
    ];

    const getIcon = (icon: string) => {
        switch (icon) {
            case 'book': return <FaBook className="text-2xl text-[#2D3691]" />;
            case 'balance-scale': return <FaBalanceScale className="text-2xl text-[#2D3691]" />;
            case 'info-circle': return <FaInfoCircle className="text-2xl text-[#2D3691]" />;
            case 'home': return <FaHome className="text-2xl text-[#2D3691]" />;
            default: return null;
        }
    }

    const initiatives = [
        {
            id: 1,
            icon: <FaMapMarkedAlt className="text-3xl text-[#2D3691]" />,
            title: "Campaigns",
            badge: "Coming Soon",
            description: "Focused initiatives targeting rural and semi-rural India to increase insurance awareness and accessibility.",
        },
        {
            id: 2,
            icon: <FaUsers className="text-3xl text-[#2D3691]" />,
            title: "Workshops",
            badge: "Coming Soon",
            description: "Engaging seminars and workshops conducted in local communities to educate about insurance benefits.",
        },
        {
            id: 3,
            icon: <FaLaptop className="text-3xl text-[#2D3691]" />,
            title: "Online Resources",
            badge: null, // Only the play icon is a badge here, handled in JSX
            description: "Digital tools and educational materials that simplify complex insurance terms and conditions.",
            playBadge: false,
        },
    ];

    return (
        <div className="min-h-screen bg-white mt-14">
            {/* Hero Section */}
            <section className="relative bg-[#FFF4E7] py-12">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-center justify-between gap-8">

                    {/* Text Column */}
                    <div className="w-full md:w-1/2 text-center md:text-left">
                        <h1 className="text-xl md:text-3xl lg:text-5xl font-black text-gray-900 leading-snug">
                            <span className="text-[#F26422]">KNOW INSURANCE </span><br />
                            <span className="text-[#2A3390] lg:whitespace-nowrap font-black">GROW SECURE</span>
                        </h1>

                    </div>

                    {/* Image Column */}
                    <div className="w-full md:w-1/2 flex justify-center md:justify-end text-center">
                        <Image
                            src={LitImg}
                            alt="Literacy Hero"
                            width={600}
                            height={600}
                            className="w-80 h-auto lg:mr-8"  // keep proportions
                            priority
                        />
                    </div>

                </div>
            </section>

            {/* Insurance Literacy Programs Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-5">
                        <h2 className="text-3xl font-bold text-[#2D3691] mb-4">
                            Insurance Awareness Programs
                        </h2>
                        <p className="text-gray-600 mx-auto text-lg leading-relaxed max-w-5xl">
                            At <span className="text-gray-900 font-bold">Solis Insurify IMF Pvt. Ltd.</span>,
                            we are on a mission to enhance insurance awareness across India, especially in
                            underserved communities. Our dedicated insurance awareness campaigns aim to educate
                            individuals and businesses about the importance of insurance and how to select the
                            best policies.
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
                            Our dedicated insurance awareness campaigns aim to educate individuals and businesses about the importance of insurance and how to select the appropriate policies.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {initiatives.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-xl p-8 text-center transition-transform duration-300 hover:shadow-lg hover:-translate-y-1"
                            >
                                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                                    {item.icon}
                                </div>
                                <div className="flex justify-center gap-3 mb-4">
                                    <h3 className="text-md lg:text-xl font-bold text-gray-700">{item.title}</h3>
                                    {item.badge && (
                                        <span className="bg-red-100 text-red-600 border border-red-300 rounded-lg px-2 py-1 text-[12px] font-semibold">
                                            {item.badge}
                                        </span>
                                    )}
                                    {item.playBadge && (
                                        <span className="flex items-center ml-1">
                                            <span className=" inline-flex items-center">
                                                <Image
                                                    src={Play}
                                                    alt="Play"
                                                    width={12}
                                                    height={12}
                                                    className="w-8 h-8 object-contain"
                                                    priority
                                                />
                                            </span>
                                        </span>
                                    )}
                                </div>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Educational Resources */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Educational Resources</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto lg:whitespace-nowrap">Access our comprehensive collection of resources designed to help you understand insurance better.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {educationalResources.map(resource => (
                            <div key={resource.id} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                                <div className="p-6 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 rounded-full bg-[#2D3691]/10 flex items-center justify-center mb-4">
                                        {getIcon(resource.icon)}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-700 mb-2">{resource.title}</h3>
                                    <p className="text-gray-600 mb-4">{resource.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Split Components */}
            <UpcomingWorkshops />
            <InteractiveLearningTools />
            {/* ...Rest (Learn, FAQ, etc.) */}
        </div>
    );
}