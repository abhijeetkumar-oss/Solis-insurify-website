import Twow from '../../public/images/Two-Wheeler-Insurance.png';
import Four from '../../public/images/Four-Wheeler-Insurance.png';
import Com from '../../public/images/Commercial-Insurance.png';
import type { StaticImageData } from 'next/image';

//keybenifts icons
import Protection from '../../public/images/Motor Insurance/Two Wheeler Insurance/Comprehensive-Protection.png';
import Cashless from '../../public/images/Motor Insurance/Two Wheeler Insurance/Cashless-Service.png';
import Accident from '../../public/images/Motor Insurance/Two Wheeler Insurance/Personal-Accident-Cover.png';

import Coverage from '../../public/images/Motor Insurance/4 Wheeler Insurance/Comprehensive Coverage.png';
import Repairs from '../../public/images/Motor Insurance/4 Wheeler Insurance/Cashless-Repairs-at-Network-Garages.png';
import Policy from '../../public/images/Motor Insurance/4 Wheeler Insurance/Instant-Policy-&-Easy-Claims.png';

import CarAccident from '../../public/images/Motor Insurance/Commercial Vehicle Insurance/Accident-Protection.png';
import Custom from '../../public/images/Motor Insurance/Commercial Vehicle Insurance/Custom-Coverage.png';
import Legal from '../../public/images/Motor Insurance/Commercial Vehicle Insurance/Legal-Compliance.png';

// Optional: Define interfaces for type safety
export interface Plan {
  title: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  tags: { text: string; bg: string; color: string }[];
  starting: string;
  coverage: string;
  premium?: string;
  details: string[];
  subtitle?: string;
}

export interface KeyBenefit {
  image?: StaticImageData;
  title: string;
  desc: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Resource {
  image: string;
  title: string;
  description: string;
  link: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  button: { text: string; color: string; textColor: string };
}

export interface PlanData {
  title: string;
  icon: string | import("next/image").StaticImageData;
  description: string;
  hero: HeroData;
  plans: Plan[];
  keyBenefits: KeyBenefit[];
  faq: FaqItem[];
  resources: Resource[];
  subheading?: string;
}

// The actual data:
const motorPlansData: Record<string, PlanData> = {
 "2-wheeler-insurance": {
  title: 'Two Wheeler Insurance',
  icon: Twow,
  description:
    'Insurance that protects your bike from accidents, theft, fire, natural disasters and third-party liabilities',
  hero: {
    title: "Ride Worry-Free, Stay Fully Covered",
    subtitle:
      "Insurance that protects your bike from accidents, theft and liabilities",
    button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
  },
  plans: [
    {
      title: 'IFFCO Tokio',
      subtitle: 'Two Wheeler Secure Plan',
      icon: 'Iffcotokio',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: 'Up to ₹10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts ₹720/year*', bg: 'bg-green-100', color: 'text-green-800' }
      ],
      starting: '₹720/year*',
      coverage: '₹1 Lakh – ₹10 Lakhs',
      details: [
        'Comprehensive coverage for own damage + third-party',
        'Zero depreciation add-on available',
        'Cashless claim at 4,300+ garages',
        'Instant policy issuance with minimal paperwork',
        'No Claim Bonus (NCB) benefits up to 50%'
      ]
    },
    {
      title: 'New India Assurance',
      subtitle: 'Two Wheeler Package Policy',
      icon: 'NewIndia',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: 'Up to ₹7.5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts ₹800/year*', bg: 'bg-green-100', color: 'text-green-800' }
      ],
      starting: '₹800/year*',
      coverage: 'Up to ₹7.5 Lakhs',
      details: [
        'Government-backed reliability and wide network',
        'Protection against theft, fire and accidents',
        'Personal accident cover for owner-driver',
        'Third-party legal liability coverage',
        'Optional add-ons for enhanced protection'
      ]
    },
    {
      title: 'United India Insurance',
      subtitle: 'Bike Secure Plan',
      icon: 'United',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: 'Up to ₹10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts ₹750/year*', bg: 'bg-green-100', color: 'text-green-800' }
      ],
      starting: '₹750/year*',
      coverage: '₹1 Lakh – ₹10 Lakhs',
      details: [
        'All-round protection: own damage + third-party',
        'Personal accident cover up to ₹15 Lakhs',
        'Quick digital policy issuance',
        'Option for long-term policy up to 3 years',
        'Trusted public-sector insurer with wide service reach'
      ]
    },
    {
      title: 'ICICI Lombard',
      subtitle: 'Two Wheeler Insurance Policy',
      icon: 'Icicilom',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: 'Up to ₹15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts ₹950/year*', bg: 'bg-green-100', color: 'text-green-800' }
      ],
      starting: '₹950/year*',
      coverage: '₹1 Lakh – ₹15 Lakhs',
      details: [
        'Cashless repairs at 8,800+ garages nationwide',
        'Instant policy with smartphone-based inspection',
        'No Claim Bonus retention option',
        'Coverage for natural disasters, theft & vandalism',
        '24x7 roadside assistance available as add-on'
      ]
    },
    {
      title: 'HDFC ERGO',
      subtitle: 'Two Wheeler Long-Term Policy',
      icon: 'Hdfc',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: 'Up to ₹10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts ₹900/year*', bg: 'bg-green-100', color: 'text-green-800' }
      ],
      starting: '₹900/year*',
      coverage: '₹1 Lakh – ₹10 Lakhs',
      details: [
        'Coverage up to 5 years with no renewal hassle',
        'Zero paperwork, 3-step online issuance',
        'Own damage + third-party + theft cover',
        'Digital claims with same-day settlement options',
        'Add-ons: pillion rider cover, engine protection'
      ]
    },
    {
      title: 'Oriental Insurance',
      subtitle: 'Motor Two Wheeler Policy',
      icon: 'Orintal',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: 'Up to ₹7.5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts ₹780/year*', bg: 'bg-green-100', color: 'text-green-800' }
      ],
      starting: '₹780/year*',
      coverage: '₹1 Lakh – ₹7.5 Lakhs',
      details: [
        'Low-cost premiums with wide coverage',
        'Personal accident cover up to ₹15 Lakhs',
        'Long-term policy available for up to 3 years',
        'Instant claim support via mobile app and branches',
        'Trusted government insurer with solid claim track record'
      ]
    }
  ],
  keyBenefits: [
    { image: Protection, title: "Comprehensive Protection", desc: "Covers accident, theft, fire, natural disasters & third-party liability." },
    { image: Cashless, title: "Cashless Service", desc: "Quick, hassle-free claims at network garages across India." },
    { image: Accident, title: "Personal Accident Cover", desc: "Financial protection for you and optional cover for pillion riders." }
  ],
  faq: [
    { question: "What is two-wheeler insurance and why do I need it?", answer: "Two-wheeler insurance protects your bike or scooter from accidents, theft and third-party liabilities. It’s also legally mandatory in India to ride on public roads." },
    { question: "What’s the difference between third-party and comprehensive insurance?", answer: "Third-party insurance covers only damage or injury caused to others, while comprehensive insurance also covers your own two-wheeler against accidents, theft, fire and natural disasters." },
    { question: "How is the premium for my two-wheeler insurance calculated?", answer: "The premium is based on factors like the vehicle's make, model, age, location, type of coverage and the No-Claim Bonus (NCB)." },
    { question: "Can I transfer my existing insurance to a new owner if I sell my bike?", answer: "Yes, you can transfer your two-wheeler insurance to the new owner by submitting the required documents to your insurer and completing the transfer process." },
    { question: "What is No Claim Bonus (NCB) and how does it benefit me?", answer: "NCB is a discount on your premium for not making any claims during the policy period. It rewards safe riding by reducing the cost of your renewal premium." }
  ],
  resources: [
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900",
      title: "Two Wheeler Insurance Basics",
      description: "Learn the essentials of protecting your bike and yourself.",
      link: "#"
    },
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900",
      title: "How to File a Two Wheeler Claim",
      description: "Step-by-step guide to filing and tracking your claim.",
      link: "#"
    },
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900",
      title: "Riding Safety & Risk Management",
      description: "Reduce risks and keep your rides safe and enjoyable.",
      link: "#"
    }
  ]
},
  "4-wheeler-insurance": {
  title: "4 Wheeler Insurance",
  icon: Four,
  description:
    "Protect your car with comprehensive coverage, cashless repairs and hassle-free claims",
  hero: {
    title: "Your Car Deserves the Best Protection",
    subtitle: "Comprehensive coverage, cashless repairs & hassle-free claims",
    button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
  },
  subheading:
    "Pick from trusted car insurance plans—easy renewals, wide garage networks and solid claim support.",
  plans: [
    {
      title: "IFFCO Tokio",
      subtitle: "Private Car Package Policy",
      icon: "Iffcotokio",
      iconBg: "bg-blue-50",
      iconColor: "text-[#2D3691]",
      tags: [
        { text: "₹2–15 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
        { text: "Cashless 4,300+*", bg: "bg-green-100", color: "text-green-800" }
      ],
      starting: "₹2,500/year*",
      coverage: "₹2–15 Lakhs",
      details: [
        "Comprehensive coverage for own damage and third-party liability",
        "Zero depreciation and engine protection add-ons available",
        "Instant policy issuance with cashless repairs across 4,300+ garages",
        "No Claim Bonus (NCB) up to 50%",
        "24x7 roadside assistance support"
      ]
    },
    {
      title: "New India Assurance",
      subtitle: "Motor Private Car Policy",
      icon: "NewIndia",
      iconBg: "bg-blue-50",
      iconColor: "text-[#2D3691]",
      tags: [
        { text: "₹2–20 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
        { text: "Govt-backed", bg: "bg-green-100", color: "text-green-800" }
      ],
      starting: "₹2,800/year*",
      coverage: "₹2–20 Lakhs",
      details: [
        "Wide network of authorized garages for cashless service",
        "Covers theft, fire, natural calamities and third-party liability",
        "Option to include return-to-invoice and personal accident cover",
        "High claim settlement ratio for trust and reliability",
        "Government-backed and IRDAI-regulated"
      ]
    },
    {
      title: "United India Insurance",
      subtitle: "Private Car Insurance Policy",
      icon: "United",
      iconBg: "bg-blue-50",
      iconColor: "text-[#2D3691]",
      tags: [
        { text: "₹3–15 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
        { text: "Nationwide Network", bg: "bg-green-100", color: "text-green-800" }
      ],
      starting: "₹2,700/year*",
      coverage: "₹3–15 Lakhs",
      details: [
        "Protection against accidental damage, theft and natural disasters",
        "Personal accident cover for owner-driver included",
        "Customizable add-ons like zero dep and engine safeguard",
        "Quick claim settlement process",
        "Nationwide garage network for hassle-free service"
      ]
    },
    {
      title: "ICICI Lombard",
      subtitle: "Private Car Insurance",
      icon: "Icicilom",
      iconBg: "bg-blue-50",
      iconColor: "text-[#2D3691]",
      tags: [
        { text: "₹2.5–25 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
        { text: "24x7 Towing", bg: "bg-green-100", color: "text-green-800" }
      ],
      starting: "₹3,200/year*",
      coverage: "₹2.5–25 Lakhs",
      details: [
        "Instant digital policy and paperless claims process",
        "Coverage for own damage, third-party liability & theft",
        "Value-added services like cashless garages and 24x7 towing",
        "No Claim Bonus retention add-on available",
        "Self-inspection through mobile app"
      ]
    },
    {
      title: "HDFC ERGO",
      subtitle: "Comprehensive Car Insurance",
      icon: "Hdfc",
      iconBg: "bg-blue-50",
      iconColor: "text-[#2D3691]",
      tags: [
        { text: "₹3–30 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
        { text: "Zero Dep Add-on", bg: "bg-green-100", color: "text-green-800" }
      ],
      starting: "₹2,900/year*",
      coverage: "₹3–30 Lakhs",
      details: [
        "Covers accidents, theft, natural disasters and third-party claims",
        "Zero depreciation, consumables and tyre protection available",
        "Instant claim approval with online inspection",
        "24x7 support and wide network of partner garages",
        "Fast renewals with NCB transfer"
      ]
    },
    {
      title: "Oriental Insurance",
      subtitle: "Private Car Package Policy",
      icon: "Orintal",
      iconBg: "bg-blue-50",
      iconColor: "text-[#2D3691]",
      tags: [
        { text: "₹2–18 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
        { text: "PSU Insurer", bg: "bg-green-100", color: "text-green-800" }
      ],
      starting: "₹2,600/year*",
      coverage: "₹2–18 Lakhs",
      details: [
        "Robust coverage for vehicle damage and third-party liability",
        "Add-ons like NIL depreciation, loss of personal belongings",
        "Optional cover for legal liability to paid driver",
        "Competitive premium with strong customer service",
        "Trusted PSU insurer with long-standing reputation"
      ]
    }
  ],
  keyBenefits: [
    { image: Coverage, title: "Comprehensive Coverage", desc: "Covers accidents, theft, fire, natural calamities & third-party liabilities." },
    { image: Repairs, title: "Cashless Repairs at Network Garages", desc: "Access 7,500+ authorized garages with no upfront payment." },
    { image: Policy, title: "Instant Policy & Easy Renewals", desc: "Quick, digital process for buying and renewing your policy." }
  ],
  faq: [
    {
      question: "What is four wheeler insurance and why is it important?",
      answer:
        "Four-wheeler insurance protects your car against accidents, theft, fire and third-party liabilities. It’s mandatory by law and provides financial security in case of unforeseen events."
    },
    {
      question: "What is the difference between third-party and comprehensive car insurance?",
      answer:
        "Third-party insurance covers damages or injuries to others caused by your car, while comprehensive insurance covers both third-party liabilities and damages to your own car from accidents, theft or natural disasters."
    },
    {
      question: "How is the car insurance premium calculated?",
      answer:
        "The premium is calculated based on factors like the car’s make, model, age, location, type of coverage and your driving history."
    },
    {
      question: "Can I transfer my No Claim Bonus (NCB) if I switch insurers?",
      answer:
        "Yes, you can transfer your NCB to a new insurer when you switch, as long as there’s no break in coverage."
    },
    {
      question: "What should I do in case of an accident or claim?",
      answer:
        "Immediately inform your insurer, file an FIR (if necessary), take photos of the damage and submit the required documents to initiate the claim process."
    }
  ],
  resources: [
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Car Insurance Basics",
      description: "Understand coverage types and how to choose the right one.",
      link: "#"
    },
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Cashless Repairs Explained",
      description: "How cashless garage networks and claims actually work.",
      link: "#"
    },
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Maximise Your NCB",
      description: "Tips to retain and grow your No Claim Bonus year over year.",
      link: "#"
    }
  ]
},
 'commercial-vehicle-insurance': {
  title: 'Commercial Vehicle Insurance',
  icon: Com,
  description: 'Commercial Insurance for trucks, taxis, delivery vans & more — drive safe, drive smart',
  hero: {
    title: "We Have Got Your Business Covered",
    subtitle: "Commercial Insurance for trucks, taxis, delivery vans & more — drive safe, drive smart",
    button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
  },
  plans: [
    {
      title: 'IFFCO Tokio',
      subtitle: 'Commercial Vehicle Package Policy',
      icon: 'Iffcotokio',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: '₹10–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts at ₹9,500/year*', bg: 'bg-green-100', color: 'text-green-800' },
      ],
      starting: '₹9,500/year*',
      coverage: '₹10–50 Lakhs',
      details: [
        'Covers own damage, third-party liability and legal liabilities',
        'Cashless claims at 4,000+ network garages',
        'Optional add-ons: Engine Protect, Zero Depreciation',
        'Quick claim processing with 24x7 customer support',
        'Suited for taxis, trucks, goods carriers and more',
      ],
    },
    {
      title: 'New India Assurance',
      subtitle: 'Commercial Vehicle Comprehensive Plan',
      icon: 'NewIndia',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: '₹7–40 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts at ₹8,000/year*', bg: 'bg-green-100', color: 'text-green-800' },
      ],
      starting: '₹8,000/year*',
      coverage: '₹7–40 Lakhs',
      details: [
        'Full protection for damage, theft and third-party injury',
        'Government-backed insurer with wide network trust',
        'Coverage for natural calamities, riots and fire',
        'Add-ons: Legal liability for driver/employee',
        'Fast approval for fleet and individual commercial use',
      ],
    },
    {
      title: 'United India Insurance',
      subtitle: 'Motor Commercial Vehicle Policy',
      icon: 'United',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: '₹8–45 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts at ₹8,500/year*', bg: 'bg-green-100', color: 'text-green-800' },
      ],
      starting: '₹8,500/year*',
      coverage: '₹8–45 Lakhs',
      details: [
        'Comprehensive cover for goods and passenger-carrying vehicles',
        'Includes personal accident cover and third-party damage',
        'Customizable add-ons for route-specific coverage',
        'Wide acceptance across transport authorities',
        'Claim assistance with regional support offices',
      ],
    },
    {
      title: 'ICICI Lombard',
      subtitle: 'Commercial Vehicle Insurance',
      icon: 'Icicilom',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: '₹10–60 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts at ₹10,000/year*', bg: 'bg-green-100', color: 'text-green-800' },
      ],
      starting: '₹10,000/year*',
      coverage: '₹10–60 Lakhs',
      details: [
        'Instant policy issuance with minimal paperwork',
        'Covers theft, accident, fire and natural calamities',
        'Cashless servicing at 5,000+ garages nationwide',
        '24x7 roadside assistance and towing cover',
        'Highly rated claim settlement service',
      ],
    },
    {
      title: 'HDFC ERGO',
      subtitle: 'Commercial Motor Comprehensive Plan',
      icon: 'Hdfcergo',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: '₹12–65 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts at ₹11,000/year*', bg: 'bg-green-100', color: 'text-green-800' },
      ],
      starting: '₹11,000/year*',
      coverage: '₹12–65 Lakhs',
      details: [
        'Wide-ranging protection for all types of commercial vehicles',
        'Fast claim processing with AI-enabled systems',
        'Zero Depreciation and Return to Invoice add-ons available',
        'Covers damage due to flood, fire or accidents',
        'Nationwide cashless network garages',
      ],
    },
    {
      title: 'Oriental Insurance',
      subtitle: 'Commercial Vehicle Comprehensive Policy',
      icon: 'Orintal',
      iconBg: 'bg-blue-50',
      iconColor: 'text-[#2D3691]',
      tags: [
        { text: '₹9–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
        { text: 'Starts at ₹9,000/year*', bg: 'bg-green-100', color: 'text-green-800' },
      ],
      starting: '₹9,000/year*',
      coverage: '₹9–50 Lakhs',
      details: [
        'Covers vehicle loss/damage, third-party legal liability',
        'Protection during transit, loading/unloading incidents',
        'Optional cover for drivers, cleaners and passengers',
        'Government-owned insurer with strong claim support',
        'Suitable for trucks, buses, tankers and heavy-load vehicles',
      ],
    },
  ],
  keyBenefits: [
    { image: CarAccident, title: "Accident Protection", desc: "Covers vehicle damage, third-party liability and injuries from unforeseen business accidents." },
    { image: Custom, title: "Custom Coverage", desc: "Tailor policies for single taxis or fleets with add-ons like zero depreciation, roadside help and engine cover." },
    { image: Legal, title: "Legal Compliance", desc: "Stay compliant with the Motor Vehicles Act to avoid fines and disruptions." }
  ],
  faq: [
    { question: "What is commercial vehicle insurance and who needs it?", answer: "Commercial vehicle insurance covers vehicles used for business purposes against damage, theft and third-party liabilities. It's essential for business owners, transporters and anyone using vehicles for commercial activities." },
    { question: "What types of vehicles are covered under commercial vehicle insurance?", answer: "It covers a wide range of business vehicles, including taxis, auto-rickshaws, trucks, buses, delivery vans and other goods or passenger-carrying vehicles." },
    { question: "Is third-party insurance enough for commercial vehicles?", answer: "Third-party insurance is legally mandatory, but it only covers damage to others. For complete protection, comprehensive coverage is recommended." },
    { question: "What factors affect the premium for commercial vehicle insurance?", answer: "Premiums depend on vehicle type, usage, age, insured declared value (IDV), location and chosen add-ons or coverage options." },
    { question: "Can I transfer my existing commercial vehicle insurance to a new vehicle?", answer: "Yes, you can transfer the policy to a new vehicle by informing the insurer and updating the vehicle details, subject to approval." }
  ],
  resources: [
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Business Insurance Basics",
      description: "Learn the fundamentals of business insurance.",
      link: "#"
    },
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "How to File a Claim",
      description: "Step-by-step guide to filing your insurance claim.",
      link: "#"
    },
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Risk Management Tips",
      description: "Reduce your business risks with these tips.",
      link: "#"
    }
  ],
},

};

export default motorPlansData;