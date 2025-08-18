import Term from '../../public/images/PlanIcon/term.png';
import type { StaticImageData } from 'next/image';

type Tag = { text: string; bg: string; color: string };
type Plan = {
  title: string;
  subtitle?: string;
  icon: string;
  iconBg?: string;
  iconColor?: string;
  tags?: Tag[];
  starting?: string;
  coverage?: string;
  premium?: string;
  details?: string[];
};
type KeyBenefit = { icon: string; title: string; desc: string };
type FAQ = { question: string; answer: string };
type Resource = {
  image: string;
  title: string;
  description: string;
  link: string;
};
type HeroSection = {
  title: string;
  subtitle: string;
  button: { text: string; color: string; textColor: string };
};

type PlanData = {
  title: string;
  icon: StaticImageData;
  subheading?: string;
  description?: string;
  hero: HeroSection;
  plans: Plan[];
  keyBenefits: KeyBenefit[];
  faq: FAQ[];
  resources: Resource[];
};

export const travelPlansData: Record<string, PlanData> = {
  'domestic-travel-insurance': {
    title: 'Domestic Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Your Trip, Protect Yourself',
      subtitle:
        'Secure Your Domestic Travels with the Right Insurance',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
 plans: [
  {
    title: 'Iffco-Tokio',
    subtitle: 'Domestic Travel Guard',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50,000–₹5,00,000', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹100–₹200/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹100/day*',
    coverage: 'Medical up to ₹5,00,000, Baggage ₹80,000',
    details: [
      'Emergency medical & hospital allowance',
      'Loss or delay of checked baggage (incl. passport)',
      'Daily hospital cash benefit',
      'Personal accident cover',
      'Personal liability cover',
    ],
  },
  {
    title: 'GBCA Iffco-Tokio',
    subtitle: 'Travel Protector Platinum',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹85.8L–₹4.29Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹900–₹3,000/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹900/day*',
    coverage: 'Medical up to ₹4.29 Crore, Baggage ₹85,800',
    details: [
      'Emergency medical & hospitalisation cover',
      'Baggage/personal items loss or delay protection',
      'Trip cancellation/interruption assistance',
      'Personal accident & third-party liability',
      'Emergency evacuation & repatriation support',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Overseas Travel Ease (Plan B-2)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹42L–₹4Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹800–₹2,800/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹800/day*',
    coverage: 'Medical up to ₹4 Crore, Baggage ₹85,800, Passport ₹17,000',
    details: [
      'Worldwide medical & evacuation cover',
      'Trip delay/cancellation/missed connections',
      'Baggage & passport loss/delay protection',
      'Personal accident & liability insurance',
      'Emergency cash advance support',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Global Travel Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹68 Lakh', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹700–₹2,200/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹700/day*',
    coverage: 'Medical up to ₹68 Lakh, Baggage ₹64,000',
    details: [
      'Emergency overseas medical and hospital cover',
      'Checked baggage/passport loss or delay',
      'Trip curtailment/interruption assistance',
      'Personal accident cover',
      'Personal liability protection',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Global Single or Multi-Trip Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹42L–₹4.29Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,000–₹3,500/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,000/day*',
    coverage: 'Medical up to ₹4.29 Crore, Baggage ₹85,000',
    details: [
      'Emergency medical & evacuation (global)',
      'Trip cancellation/interruption cover',
      'Baggage loss or delay reimbursement',
      'Personal accident & personal liability',
      'Hijack/hotel confinement assistance',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Worldwide Travel Cover Elite',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹85.8L–₹2.15Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,000–₹3,000/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,000/day*',
    coverage: 'Medical up to ₹2.15 Crore, Baggage ₹85,800',
    details: [
      'Global medical & evacuation cover',
      'Loss/delay of baggage & travel documents',
      'Trip delay, cancellation & missed connections',
      'Personal accident & third-party liability',
      'Passport/document loss assistance',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'International Travel Protector',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹68.64 Lakh', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹900–₹2,500/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹900/day*',
    coverage: 'Medical up to ₹68.64 Lakh, Baggage ₹42,900',
    details: [
      'Emergency overseas medical & hospitalization',
      'Baggage/passport loss or delay protection',
      'Trip cancellation/interruption support',
      'Personal accident & liability cover',
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Trip Protection', desc: 'Covers delays, cancellations and missed connections.' },
      { icon: 'fas fa-user-shield', title: 'Medical Coverage', desc: 'Emergency medical expenses and hospital stays are taken care of.' },
      { icon: 'fas fa-hand-holding-usd', title: 'Baggage Safety', desc: 'Compensation for lost, stolen or delayed luggage.' },
    ],
   faq: [
  {
    question: "What does Domestic Travel Insurance cover?",
    answer: "Domestic travel insurance typically covers trip cancellations or interruptions, medical emergencies, lost or delayed baggage, travel delays and accidental injuries while traveling within your home country. Coverage may vary by provider, so always check the policy details."
  },
  {
    question: "Do I need Domestic Travel Insurance if I already have health insurance?",
    answer: "Yes, domestic travel insurance offers more than just medical coverage. It can protect you against trip cancellations, travel delays, lost baggage and other travel-related risks that health insurance doesn’t cover."
  },
  {
    question: "Can I purchase Domestic Travel Insurance for a one-way trip?",
    answer: "Yes, domestic travel insurance can be purchased for one-way trips, as long as the coverage period includes your travel dates and destination."
  },
  {
    question: "Does Domestic Travel Insurance cover cancellations due to personal reasons?",
    answer: "Typically, no. Most policies only cover cancellations for specific reasons like illness, injury or emergencies. Some insurers offer optional 'Cancel for Any Reason' coverage at an additional cost."
  },
  {
    question: "How much does Domestic Travel Insurance cost?",
    answer: "The cost typically ranges from 4% to 10% of your total trip cost, depending on factors like trip duration, coverage amount, age and add-ons selected."
  },
  {
    question: "Can I extend my Domestic Travel Insurance during my trip?",
    answer: "Yes, many insurers allow extensions, but you must request it before your policy expires. Approval may depend on your current coverage and claim history."
  },
  {
    question: "Is Domestic Travel Insurance mandatory?",
    answer: "No, domestic travel insurance is not mandatory, but it is highly recommended to protect against unexpected cancellations, medical emergencies and travel-related losses."
  }
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
   'international-travel-insurance': {
    title: 'International Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'One Policy. Global Protection',
      subtitle:
        'International coverage for unexpected delays and medical emergencies.',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
  plans: [
  {
    title: 'Iffco-Tokio',
    subtitle: 'Travel Protector (Gold 100)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹85.8 Lakh Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹900–₹3,000/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹900/day*',
    coverage: 'Medical ₹85.8 Lakh, Baggage ₹85,800, PA ₹21.45 Lakh',
    details: [
      'Emergency medical & hospitalisation worldwide',
      'Lost/delayed baggage and passport cover',
      'Hijack distress allowance',
      'Financial emergency assistance (lost wallet)',
      'Personal accident & third-party liability protection',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Overseas Travel Ease (Plan B-2)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹42.9L–₹4.29Cr Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹800–₹2,800/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹800/day*',
    coverage: 'Medical ₹42.9L–₹4.29Cr, Baggage ₹85,800, Passport ₹17,160',
    details: [
      'Global medical & evacuation cover',
      'Trip cancellation, delay, missed connection cover',
      'Baggage & passport loss/delay coverage',
      'Personal accident & liability cover',
      'Emergency cash advance assistance',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Global Travel Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹68.64 Lakh Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹700–₹2,200/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹700/day*',
    coverage: 'Medical ₹68.64 Lakh, Baggage ₹64,350',
    details: [
      'Emergency overseas medical & hospitalisation',
      'Baggage/passport loss or delay reimbursement',
      'Trip curtailment/interruption cover',
      'Personal accident benefit',
      'Third-party liability protection',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'International Travel Plans (Platinum/Gold/Silver)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹42.9L–₹4.29Cr Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹300–₹2,500/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹300/day*',
    coverage: 'Medical ₹42.9L–₹4.29Cr, Baggage ₹42,900–₹1.7L, PA ₹85.8L',
    details: [
      'Emergency medical & evacuation',
      'Trip cancellation/interruption cover',
      'Baggage delay/loss reimbursement (up to ₹1 Lakh)',
      'Personal accident & liability insurance',
      'Hijack distress, missed flight, compassionate visit support',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Worldwide Travel Cover Elite',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹85.8L–₹2.15Cr Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,000–₹3,000/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,000/day*',
    coverage: 'Medical ₹85.8L–₹2.15Cr, Baggage ₹85,800',
    details: [
      'Emergency medical & worldwide evacuation',
      'Baggage/passport loss or delay protection',
      'Trip delay, cancellation & missed connections',
      'Personal accident & third-party liability',
      'Passport/document loss assistance',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'International Travel Protector',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹68.64 Lakh Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹900–₹2,500/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹900/day*',
    coverage: 'Medical ₹68.64 Lakh, Baggage ₹42,900',
    details: [
      'Emergency overseas medical coverage',
      'Baggage/passport loss or delay protection',
      'Trip cancellation/interruption support',
      'Personal accident cover',
      'Third-party liability protection',
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Emergency Medical Coverage ', desc: 'Covers hospital bills, accidents and evacuation abroad.' },
      { icon: 'fas fa-user-shield', title: 'Trip Protection', desc: ' Reimburses cancellations, delays or missed connections.' },
      { icon: 'fas fa-clock', title: 'Baggage & Document Safety', desc: ' Compensation for lost/delayed luggage or passports.' },
    ],
    faq: [
  {
    question: "What is International Travel Insurance?",
    answer: "International travel insurance provides coverage for unexpected events like medical emergencies, trip cancellations, lost luggage and travel delays while you're traveling abroad."
  },
  {
    question: "Is travel insurance mandatory for international trips?",
    answer: "Yes, many countries (like Schengen nations, the UAE and Canada) require valid travel insurance with minimum medical coverage. Even where it's not mandatory, it’s highly recommended for peace of mind."
  },
  {
    question: "What does International Travel Insurance typically cover?",
    answer: "It usually covers medical emergencies, trip cancellations, lost or delayed baggage, travel delays and emergency evacuation while traveling abroad."
  },
  {
    question: "Does it cover COVID-19-related expenses?",
    answer: "Many policies now cover COVID-19-related medical expenses, trip cancellations and quarantine costs, but coverage varies. Always check the policy details for specific COVID-19 coverage."
  },
  {
    question: "Can I buy travel insurance after starting my trip?",
    answer: "Generally, no. Travel insurance should be purchased before you begin your trip to cover unforeseen events from the start of your journey. Some policies may offer limited coverage if bought while traveling."
  },
  {
    question: "What is the difference between Single Trip and Multi-Trip policies?",
    answer: "A Single Trip policy covers one specific trip, while a Multi-Trip policy covers multiple trips within a year, offering convenience and cost savings for frequent travelers."
  },
  {
    question: "How much does international travel insurance cost?",
    answer: "The cost typically ranges from 4% to 10% of your total trip cost, depending on factors like trip duration, coverage limits, age and destination."
  }
],
    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'single-trip-travel-insurance': {
    title: 'Single Trip Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'One Trip. Total Protection',
      subtitle:
        'One trip, full coverage—protect yourself from the unexpected.',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
plans: [
  {
    title: 'Iffco-Tokio',
    subtitle: 'Travel Protector (Gold 100)',
    icon: 'fas fa-plane',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹85.8 Lakh Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹900–₹3,000/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹900/day*',
    coverage: 'Medical ₹85.8 Lakh, Baggage ₹85,800, Passport cover included',
    details: [
      'Emergency medical coverage up to ₹85.8 lakh',
      'Hospital daily cash & repatriation of remains',
      'Baggage/passport loss or delay protection',
      'Personal accident (₹21.45 lakh) & personal liability (₹85.8 lakh)',
      'Hijack and emergency cash assistance',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Single-Trip International (Platinum/Gold/Silver)',
    icon: 'fas fa-globe',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹43L–₹5Cr Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹300–₹2,500/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹300/day*',
    coverage: 'Medical ₹43L–₹5Cr, Baggage ₹42,900–₹1.7L, Passport ₹25,740',
    details: [
      'Emergency medical & global evacuation support',
      'Trip cancellation/interruption & missed flight protection',
      'Baggage/passport loss or delay indemnity',
      'Personal accident & third-party liability',
      'Hijack distress and emergency cash advance',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Overseas Travel Ease (Plan B-2)',
    icon: 'fas fa-plane-departure',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹42L–₹4.29Cr Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹800–₹2,800/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹800/day*',
    coverage: 'Medical ₹42L–₹4.29Cr, Baggage up to ₹85K, Passport up to ₹17K',
    details: [
      'Worldwide medical expenses & evacuation',
      'Trip delay, cancellation & missed connections',
      'Baggage & passport loss/delay reimbursement',
      'Personal accident & liability coverage',
      'Emergency cash assistance',
    ],
  },
  {
    title: 'United India',
    subtitle: 'Global Travel Plan',
    icon: 'fas fa-suitcase-rolling',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Up to ₹69 Lakh Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹700–₹2,200/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹700/day*',
    coverage: 'Medical up to ₹69L, Baggage up to ₹64K',
    details: [
      'Emergency overseas medical & hospitalisation',
      'Baggage and passport loss/delay protection',
      'Trip interruption or curtailment',
      'Personal accident cover',
      'Third-party liability protection',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Worldwide Elite Single Trip',
    icon: 'fas fa-passport',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹85.8L–₹2.15Cr Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,000–₹3,000/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,000/day*',
    coverage: 'Medical ₹85.8L–₹2.15Cr, Baggage up to ₹85K',
    details: [
      'Global medical and evacuation cover',
      'Baggage/passport loss or delay protection',
      'Trip cancellation, delay & missed connection safeguard',
      'Personal accident & third-party liability',
      'Emergency document assistance',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'International Travel Protector',
    icon: 'fas fa-shield-alt',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Up to ₹69 Lakh Medical', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹900–₹2,500/day*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹900/day*',
    coverage: 'Medical up to ₹69L, Baggage up to ₹42K',
    details: [
      'Emergency overseas medical/hospital costs',
      'Baggage and passport loss/delay',
      'Trip cancellation/interruption cover',
      'Personal accident protection',
      'Third-party liability insurance',
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Emergency Medical Cover', desc: 'One trip, full coverage—protect yourself from the unexpected.' },
      { icon: 'fas fa-user-shield', title: 'Trip Cancellation/Delay', desc: 'Reimburses costs for cancelled or interrupted travel plans.' },
      { icon: 'fas fa-clock', title: 'Baggage Protection', desc: ' Covers loss, theft or delay of checked-in luggage.' },
    ],
   faq: [
  {
    question: "What is Single Trip Travel Insurance?",
    answer: "Single Trip Travel Insurance provides coverage for one specific journey, protecting you from risks like trip cancellations, medical emergencies and lost baggage during that trip only."
  },
  {
    question: "What does a Single Trip policy typically cover?",
    answer: "A Single Trip policy typically covers medical emergencies, trip cancellations, travel delays, lost baggage and personal liability for the duration of one planned trip."
  },
  {
    question: "Is Single Trip Travel Insurance valid for any destination?",
    answer: "Yes, but coverage depends on the insurer and your chosen destination. Always check if your destination is included in the policy's coverage area."
  },
  {
    question: "How long does a Single Trip policy remain valid?",
    answer: "A Single Trip policy is valid from the start of your journey until you return, typically covering the exact travel dates specified when you purchase the policy."
  },
  {
    question: "Can I extend a Single Trip policy during my trip?",
    answer: "In many cases, yes—but you must request the extension before the policy expires. Approval depends on the insurer’s terms and your claim history."
  },
  {
    question: "Does it cover trip cancellations due to personal reasons?",
    answer: "Generally, no. Most single trip policies cover cancellations for specific reasons like illness or emergencies. Personal reasons are usually not covered unless you add 'Cancel for Any Reason' (CFAR) coverage."
  },
  {
    question: "How much does Single Trip Travel Insurance cost?",
    answer: "It typically costs 4% to 10% of your total trip cost, depending on factors like destination, trip duration, age and coverage options."
  }
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
     'multi-trip-travel-insurance': {
    title: 'Multi-Trip Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Go Far, Go Often, Stay Insured',
      subtitle:
        'Multi-trip coverage that follows you wherever you go, all year long',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
   plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Travel Protector Plus (Multi-Trip)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Coverage ₹50L', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹1,200/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,200/year*',
    coverage: 'Coverage up to ₹50 Lakhs',
    details: [
      'Covers unlimited trips in a year (up to 30/45 days per trip)',
      'Emergency medical, evacuation and repatriation coverage',
      'Loss of passport, baggage and personal liability cover',
      'Trip cancellation and delay benefits included',
      '24x7 global assistance and claim support',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Overseas Mediclaim Business & Holiday Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Coverage ₹75L', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹1,500/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,500/year*',
    coverage: 'Coverage up to ₹75 Lakhs',
    details: [
      'Ideal for frequent international travelers',
      'Comprehensive medical coverage including dental and evacuation',
      'Covers trip delay, loss of baggage and passport',
      'Hijack distress and personal liability included',
      'Pre-existing condition coverage (limited) under specific conditions',
    ],
  },
  {
    title: 'United India',
    subtitle: 'Gold Multi-Trip Travel Insurance',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Coverage ₹60L', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹1,350/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,350/year*',
    coverage: 'Coverage up to ₹60 Lakhs',
    details: [
      'Unlimited trips with a fixed trip duration cap',
      'Covers medical emergencies, hospital stay and evacuation',
      'Delay, cancellation and interruption protection',
      'Personal accident and third-party liability cover',
      'Hassle-free global claims settlement process',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Annual Multi-Trip Travel Insurance',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Coverage ₹50L', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹1,800/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,800/year*',
    coverage: 'Coverage up to ₹50 Lakhs',
    details: [
      'Unlimited overseas trips in a year (up to 30/45/60 days per trip)',
      'Comprehensive health, baggage and trip-related cover',
      'COVID-19 covered under medical expenses',
      'Automatic policy extension during medical emergencies',
      'Cashless hospitalization across global network hospitals',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Annual Multi-Trip Travel Insurance',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Coverage ₹75L', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹1,750/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,750/year*',
    coverage: 'Coverage up to ₹75 Lakhs',
    details: [
      'Designed for business and frequent leisure travelers',
      'Covers medical emergencies, trip delays and missed connections',
      'Adventure sports and study interruption optional cover',
      'Fast and cashless claim settlements worldwide',
      'Complimentary global concierge services',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Overseas Mediclaim (Multi-Trip Plan)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: 'Coverage ₹50L', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹1,400/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1,400/year*',
    coverage: 'Coverage up to ₹50 Lakhs',
    details: [
      'Valid for frequent flyers across business or leisure trips',
      'Extensive medical coverage, including repatriation',
      'Loss of checked-in baggage, trip delay and personal liability cover',
      'Optional covers: home burglary during travel, maternity (conditions apply)',
      'Premium waiver for trip curtailment due to emergencies',
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-globe', title: 'Unlimited Trips, Single Premium', desc: 'Cover all trips for a year with a single policy.' },
      { icon: 'fas fa-briefcase-medical', title: 'Emergency Medical Coverage', desc: '24/7 support for medical emergencies and evacuation.' },
      { icon: 'fas fa-briefcase', title: 'Loss & Delay Protection', desc: 'Coverage for delays, lost baggage and cancellations.' },
    ],
   faq: [
  {
    question: 'What is Multi-Trip Travel Insurance and how does it work?',
    answer: "It's an insurance policy that covers multiple trips within a year, so you don’t need to buy a separate policy for each journey."
  },
  {
    question: 'Who should buy a Multi-Trip Travel Insurance policy?',
    answer: 'It is ideal for frequent travelers who take two or more trips per year, such as business travelers or frequent holidaymakers.'
  },
  {
    question: 'Is there a limit to the number of trips covered in a year?',
    answer: 'No, most policies allow unlimited trips within the policy year, subject to maximum trip duration limits (e.g., 30/45/60 days per trip).'
  },
  {
    question: 'Does this insurance cover both domestic and international travel?',
    answer: 'Yes, multi-trip policies typically cover multiple international trips during the policy year. Some may also include domestic trips depending on the provider.'
  },
  {
    question: 'What documents do I need to make a claim?',
    answer: 'Usually you will need proof of travel (tickets/boarding passes), policy details, receipts, medical or police reports, and any documents related to the incident.'
  }
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'student-travel-insurance': {
    title: 'Student Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Explore the World, Stay Protected',
      subtitle:
        'Student travel insurance for health, travel and peace of mind.',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Student Travel Protector Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,200/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    details: [
      'Covers medical expenses, hospitalization & emergencies abroad',
      'Protection against study interruption & sponsor loss',
      'Reimbursement for checked-in baggage loss or delay',
      'Covers passport loss & personal liability',
      '24x7 worldwide assistance services',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Student Travel Policy',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹75 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,000/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    details: [
      'Medical coverage including pre-existing conditions in life-threatening cases',
      'Tuition fee reimbursement on study interruption',
      'Coverage for personal accident & legal liability',
      'Loss of passport, documents or baggage included',
      'Worldwide cashless network of hospitals',
    ],
  },
  {
    title: 'United India',
    subtitle: 'Overseas Student Travel Insurance',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹950/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    details: [
      'Comprehensive medical cover including hospitalization',
      'Loss of checked-in baggage and travel documents',
      'Study interruption and sponsor protection included',
      'Personal liability coverage abroad',
      'Cashless treatment facility overseas',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Student Overseas Travel Insurance',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹75 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,500/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    details: [
      'Covers medical emergencies, evacuation & repatriation',
      'Sponsor protection & compassionate visit included',
      'Loss of study fees due to early return or emergencies',
      'Secure coverage for personal accident & third-party liability',
      'No medical test required up to age 56',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Student Suraksha Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹60 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,300/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    details: [
      'Comprehensive medical and health cover abroad',
      'Study interruption & sponsor protection benefit',
      'Personal liability and bail bond coverage',
      'Compensation for lost luggage & travel delays',
      '24/7 global claim assistance and support',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Overseas Mediclaim (Students)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹1,100/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    details: [
      'Health coverage including accident & sickness hospitalization',
      'Includes cost of repatriation and evacuation',
      'Loss of passport, baggage & documents covered',
      'Coverage for tuition fee loss due to emergencies',
      'Available for students aged 16–35 years',
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Medical Coverage ', desc: 'Protection against unexpected health issues or emergencies abroad.' },
      { icon: 'fas fa-user-shield', title: 'Trip Protection', desc: 'Covers cancellations, delays or interruptions for a stress-free journey.' },
      { icon: 'fas fa-clock', title: 'Lost or Stolen Belongings', desc: 'Compensation for lost luggage or personal items during travel.' },
    ],
   faq: [
  { 
    question: "Why do I need travel insurance as an international student?", 
    answer: "It provides coverage for unexpected medical emergencies, trip disruptions and lost belongings, ensuring peace of mind while studying abroad." 
  },
  { 
    question: "What is typically covered under student travel insurance?", 
    answer: "It typically covers medical emergencies, trip cancellations or delays, lost or stolen belongings and emergency evacuation." 
  },
  { 
    question: "How long does student travel insurance last?", 
    answer: "It typically lasts for the duration of your studies or trip, ranging from a few months to a year." 
  },
  { 
    question: "Can I buy travel insurance after reaching the destination country?", 
    answer: "Yes, but it's best to buy it before departure to ensure coverage from the start of your trip." 
  },
  { 
    question: "Does student travel insurance cover COVID-19-related treatment?", 
    answer: "Many policies now include coverage for COVID-19-related medical treatment, including hospitalization and medical expenses." 
  }
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'senior-citizen-travel-insurance': {
    title: 'Senior Citizen Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Trusted Travel Insurance for Seniors',
      subtitle:
        'Stay covered abroad with plans designed specifically for senior travelers.',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
plans: [
  {
    title: "IFFCO Tokio",
    subtitle: "Travel Protector Senior Citizen Plan",
    icon: "fas fa-user-shield",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-700",
    tags: [
      { text: "₹50 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹1,250/week", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹50 Lakhs",
    starting: "Premium: ₹1,250/week",
    details: [
      "Worldwide coverage for medical emergencies",
      "Covers trip cancellation, delay and loss of baggage",
      "Emergency cash support during travel",
      "Pre-existing disease cover in life-threatening situations",
      "24x7 international claim assistance"
    ]
  },
  {
    title: "New India Assurance",
    subtitle: "Overseas Mediclaim (Senior Citizen)",
    icon: "fas fa-briefcase-medical",
    iconBg: "bg-red-100",
    iconColor: "text-red-700",
    tags: [
      { text: "₹75 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹1,500/week", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹75 Lakhs",
    starting: "Premium: ₹1,500/week",
    details: [
      "Comprehensive medical cover including hospitalization",
      "Covers personal accident and repatriation expenses",
      "Hijack distress allowance included",
      "Optional cover for pre-existing conditions",
      "Quick and paperless claim process"
    ]
  },
  {
    title: "United India",
    subtitle: "Travel Insurance for Senior Citizens",
    icon: "fas fa-plane-departure",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-700",
    tags: [
      { text: "₹50 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹1,200/week", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹50 Lakhs",
    starting: "Premium: ₹1,200/week",
    details: [
      "Medical cover for illness, injury and hospitalization abroad",
      "Coverage for passport loss, trip delay and baggage loss",
      "Personal liability cover included",
      "Emergency medical evacuation & repatriation",
      "Affordable premiums with reliable support"
    ]
  },
  {
    title: "ICICI Lombard",
    subtitle: "Travel Secure Senior Plan",
    icon: "fas fa-hospital-user",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-800",
    tags: [
      { text: "₹50 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹1,350/week", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹50 Lakhs",
    starting: "Premium: ₹1,350/week",
    details: [
      "Covers hospitalization, evacuation and dental treatment",
      "Cashless claim settlement across global network hospitals",
      "Reimbursement for trip interruption and missed connections",
      "Personal accident and third-party liability cover",
      "No medical tests up to 85 years"
    ]
  },
  {
    title: "HDFC ERGO",
    subtitle: "Travel Insurance for Senior Citizens",
    icon: "fas fa-ambulance",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-700",
    tags: [
      { text: "₹60 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹1,400/week", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹60 Lakhs",
    starting: "Premium: ₹1,400/week",
    details: [
      "Emergency medical care including pre-existing illness cover (life-threatening only)",
      "Coverage for trip delays, missed flights and lost documents",
      "Daily allowance for hospitalization abroad",
      "Automatic extension of policy in medical emergency",
      "24x7 multilingual travel assistance"
    ]
  },
  {
    title: "Oriental Insurance",
    subtitle: "Overseas Travel Insurance (Senior)",
    icon: "fas fa-globe",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
    tags: [
      { text: "₹50 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹1,300/week", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹50 Lakhs",
    starting: "Premium: ₹1,300/week",
    details: [
      "Medical cover for sickness, injury and repatriation",
      "Loss of passport, baggage and personal liability cover",
      "Optional add-on for pre-existing conditions",
      "Trip delay and cancellation benefits",
      "Hassle-free claim process with global reach"
    ]
  }
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Medical Coverage', desc: 'Protection for emergency treatments, hospitalization and doctor visits abroad.' },
      { icon: 'fas fa-user-shield', title: 'Trip Protection', desc: 'Covers cancellations, delays or interruptions due to unforeseen events.' },
      { icon: 'fas fa-clock', title: 'Baggage & Belongings', desc: 'Compensation for lost, stolen or delayed luggage and personal items.' },
    ],
   faq: [
  {
    question: "What is Senior Citizen Travel Insurance?",
    answer:
      "It’s a travel insurance policy designed for people aged 60 and above, offering coverage for medical emergencies, trip cancellations and baggage loss while traveling."
  },
  {
    question: "Does the policy cover pre-existing illnesses?",
    answer:
      "Some policies offer limited coverage for pre-existing conditions, but it often requires a medical assessment or additional premium—always check the policy terms."
  },
  {
    question: "What is the age limit to buy a Senior Citizen Travel Insurance policy?",
    answer:
      "Most policies are available for travelers aged 60 to 85, though the limit may vary by insurer. Some may offer coverage beyond 85 with specific conditions."
  },
  {
    question: "Is medical screening required before purchasing the policy?",
    answer:
      "Some insurers may require a medical screening, especially for travelers with pre-existing conditions or above a certain age—check the policy terms."
  },
  {
    question: "Can I buy a multi-trip plan as a senior citizen?",
    answer:
      "Yes, many insurers offer multi-trip plans for seniors, though age limits and trip duration caps may apply."
  }
],
    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'family-travel-insurance': {
    title: 'Family Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Your Whole Family, Wherever You Go',
      subtitle:
        'Comprehensive travel insurance for your entire family',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
  plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Travel Protector Family Plan',
    icon: 'fas fa-suitcase-rolling',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹550/week*',
    coverage: '₹50 Lakhs',
    details: [
      'Comprehensive medical emergency cover including hospitalization',
      'Trip cancellation, interruption & delay coverage',
      'Coverage for loss of baggage and passport',
      'Emergency cash allowance & personal liability cover',
      'Worldwide assistance 24x7',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Overseas Mediclaim Policy (Family Floater)',
    icon: 'fas fa-passport',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹75 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹600/week*',
    coverage: '₹75 Lakhs',
    details: [
      'Covers medical expenses abroad due to illness or accident',
      'Compensation for trip cancellation and missed connection',
      'Loss of passport and checked-in baggage coverage',
      'Emergency repatriation and evacuation',
      'Hijack distress allowance included',
    ],
  },
  {
    title: 'United India',
    subtitle: 'Family Overseas Travel Policy',
    icon: 'fas fa-plane-departure',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹520/week*',
    coverage: '₹50 Lakhs',
    details: [
      'Hospitalization and medical emergency treatment abroad',
      'Baggage loss, passport loss and personal liability covered',
      'Trip delays and missed flight connection compensation',
      'Coverage for repatriation of mortal remains',
      'Affordable for Schengen visa requirements',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Family Travel Insurance Plan',
    icon: 'fas fa-globe',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1 Crore', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹750/week*',
    coverage: '₹1 Crore',
    details: [
      'Emergency medical and dental treatment abroad',
      'Trip interruption, flight delay and baggage delay benefits',
      'Compassionate visit in case of hospitalization',
      'Personal accident and legal liability coverage',
      'Covers adventure sports injuries (optional)',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Family Travel Suraksha Plan',
    icon: 'fas fa-shield-alt',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1 Crore', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹680/week*',
    coverage: '₹1 Crore',
    details: [
      'Global medical cover with cashless hospitalization',
      'Loss of baggage, documents and flight delay support',
      'Covers trip curtailment, cancellation and emergency evacuation',
      'Automatic extension in case of trip delay',
      'Instant policy issuance with 24x7 support',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Overseas Family Travel Insurance',
    icon: 'fas fa-umbrella-beach',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹75 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹590/week*',
    coverage: '₹75 Lakhs',
    details: [
      'Medical cover including dental and hospitalization abroad',
      'Personal liability and accident cover included',
      'Loss of passport and baggage compensation',
      'Delay of checked-in baggage and trip cancellation coverage',
      'Coverage for home burglary during travel',
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Family Coverage', desc: 'One policy for medical, cancellations, baggage & more—covering the whole family.' },
      { icon: 'fas fa-user-shield', title: 'Easy Claims', desc: '24/7 global support for fast, stress-free claims.' },
      { icon: 'fas fa-clock', title: 'Flexible Plans', desc: 'Affordable options for holidays, getaways & international travel.' },
    ],
   faq: [
  {
    question: "What does Family Travel Insurance cover?",
    answer: "It usually covers medical emergencies, trip cancellations, baggage loss, travel delays, and personal liability—for all insured family members under one policy.",
  },
  {
    question: "Is it better to buy a group family policy instead of individual plans?",
    answer: "Yes, a family travel insurance policy is generally more cost-effective and convenient. It provides shared coverage under one plan, making management simpler than handling multiple individual policies.",
  },
  {
    question: "Can Family Travel Insurance be used for international trips?",
    answer: "Yes. Most family travel insurance plans cover both domestic and international trips, including medical emergencies and travel disruptions abroad.",
  },
  {
    question: "Are pre-existing medical conditions covered?",
    answer: "Coverage for pre-existing conditions varies. Some insurers may include them if declared in advance (possibly with an extra premium), while others may exclude them. Always review the policy terms carefully.",
  },
  {
    question: "What is the maximum number of members that can be covered under a Family Travel Insurance policy?",
    answer: "Typically, up to 2 adults and 4 dependent children can be covered under one family policy, but the exact limit depends on the insurer.",
  },
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'business-travel-insurance': {
    title: 'Business Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Worldwide Protection for Business Travellers',
      subtitle:
        'Comprehensive coverage for your business travel needs',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
 plans: [
  {
    title: "IFFCO Tokio",
    subtitle: "Travel Protector Plan",
    icon: "fas fa-plane-departure",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹50 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "Starts ₹450/7 days", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "₹50 Lakhs",
    starting: "₹450 for 7 days",
    details: [
      "Covers medical emergencies including hospitalization abroad",
      "Trip cancellation, delay & baggage loss covered",
      "Emergency cash advance & personal liability benefits",
      "Multiple trip options for business travelers",
      "24x7 international assistance",
    ],
  },
  {
    title: "New India Assurance",
    subtitle: "Overseas Mediclaim Policy",
    icon: "fas fa-briefcase-medical",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹75 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "Starts ₹500/7 days", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "₹75 Lakhs",
    starting: "₹500 for 7 days",
    details: [
      "Comprehensive medical cover for sudden illness or accidents",
      "Loss of passport, baggage delay & personal liability included",
      "Business travel and family floater options available",
      "Optional cover for pre-existing conditions",
      "Available for individuals, families & corporate groups",
    ],
  },
  {
    title: "United India",
    subtitle: "Overseas Travel Insurance Plan",
    icon: "fas fa-globe-americas",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹60 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "Starts ₹480/7 days", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "₹60 Lakhs",
    starting: "₹480 for 7 days",
    details: [
      "Covers medical expenses, evacuation & repatriation",
      "Baggage loss, trip delay and personal accident cover",
      "Hassle-free claim process for business travelers",
      "Customizable policy duration & destination zones",
      "Affordable family travel add-on options",
    ],
  },
  {
    title: "ICICI Lombard",
    subtitle: "Travel Insurance Plan",
    icon: "fas fa-passport",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹1 Crore", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "Starts ₹550/7 days", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "₹1 Crore",
    starting: "₹550 for 7 days",
    details: [
      "Cashless hospitalization & COVID-19 coverage abroad",
      "Passport loss, trip interruption and missed connections covered",
      "Schengen visa-compliant coverage",
      "Multi-trip and business-specific policies available",
      "24x7 global claim assistance",
    ],
  },
  {
    title: "HDFC ERGO",
    subtitle: "Travel Protect Plan",
    icon: "fas fa-suitcase-rolling",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹1 Crore", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "Starts ₹525/7 days", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "₹1 Crore",
    starting: "₹525 for 7 days",
    details: [
      "Emergency medical and dental expense coverage",
      "Covers trip cancellation, baggage loss and passport loss",
      "Adventure sports & cruise coverage available",
      "No medical test required up to 60 years of age",
      "Custom plans for family vacations and business travel",
    ],
  },
  {
    title: "Oriental Insurance",
    subtitle: "Overseas Mediclaim Business & Holiday Plan",
    icon: "fas fa-plane",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹50 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "Starts ₹460/7 days", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "₹50 Lakhs",
    starting: "₹460 for 7 days",
    details: [
      "Medical treatment, repatriation & personal accident cover",
      "Baggage loss, flight delay and trip interruption included",
      "Wide eligibility across age groups and destinations",
      "Suitable for both family leisure and business trips",
      "Option to extend coverage while abroad",
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Worldwide Protection', desc: 'Global coverage for emergencies, delays and baggage.' },
      { icon: 'fas fa-user-shield', title: 'Preventive Care', desc: '100% cover on check-ups, screenings and vaccines—early detection saves lives.' },
      { icon: 'fas fa-clock', title: 'Digital Health', desc: '24/7 virtual consultations and a smart health app to stay in control.' },
    ],
   faq: [
  {
    question: "What is Business Travel Insurance and who needs it?",
    answer:
      "Business Travel Insurance covers medical emergencies, trip delays and lost baggage for business trips. It’s essential for professionals, executives and teams traveling for work, ensuring peace of mind on the go.",
  },
  {
    question: "Does business travel insurance cover COVID-19-related expenses?",
    answer:
      "Coverage varies by policy. Some plans cover medical expenses and trip cancellations due to COVID-19, while others may require additional coverage. Always check the terms before purchasing.",
  },
  {
    question: "Is a single-trip policy or an annual multi-trip policy better for business travelers?",
    answer:
      "An annual multi-trip policy is ideal for frequent travelers, offering convenience and cost savings. A single-trip policy works best for occasional trips.",
  },
  {
    question: "What is typically excluded in a business travel insurance plan?",
    answer:
      "Common exclusions include pre-existing medical conditions, extreme sports, personal items not declared and certain high-risk destinations. Always check the policy details for specifics.",
  },
  {
    question: "Can a company buy group business travel insurance for employees?",
    answer:
      "Yes, companies can purchase group business travel insurance to cover multiple employees, offering cost savings and streamlined coverage for all business trips.",
  },
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'pilgrimage-travel-insurance': {
    title: 'Pilgrimage Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Your Pilgrimage, Fully Protected',
      subtitle:
        'Travel safely with tailored protection for pilgrimages and religious trips',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
   plans: [
  {
    title: "IFFCO Tokio",
    subtitle: "Travel Protector Pilgrimage Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹10 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹450/trip", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹10 Lakhs",
    starting: "₹450/trip",
    details: [
      "Coverage for medical emergencies during Hajj, Umrah & Char Dham",
      "Trip cancellation & interruption reimbursement",
      "Personal accident & repatriation included",
      "Emergency cash advance in case of theft/loss",
      "24x7 multilingual travel assistance",
    ],
  },
  {
    title: "New India Assurance",
    subtitle: "Pilgrimage Travel Cover",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹15 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹500/trip", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹15 Lakhs",
    starting: "₹500/trip",
    details: [
      "Medical expense cover including hospitalization",
      "Loss of passport, documents & checked baggage",
      "Personal accident cover in India and abroad",
      "Flight delay & missed connection benefits",
      "Hassle-free claim assistance via Solis Insurify",
    ],
  },
  {
    title: "United India",
    subtitle: "Domestic Yatra Suraksha Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹5 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹300/trip", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹5 Lakhs",
    starting: "₹300/trip",
    details: [
      "Ideal for Char Dham and other Indian pilgrimages",
      "Accidental death & permanent disability cover",
      "Medical expense coverage including evacuation",
      "Daily hospital cash allowance",
      "Covers trip interruption and baggage loss",
    ],
  },
  {
    title: "ICICI Lombard",
    subtitle: "Travel Secure Pilgrimage Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹20 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹600/trip", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹20 Lakhs",
    starting: "₹600/trip",
    details: [
      "Covers Hajj, Umrah and other religious journeys",
      "Overseas emergency hospitalization & treatment",
      "Baggage loss, trip delays and personal liability cover",
      "Optional cover for high-risk zones or activities",
      "Cashless hospital network in major countries",
    ],
  },
  {
    title: "HDFC ERGO",
    subtitle: "Pilgrimage Suraksha Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹25 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹550/trip", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹25 Lakhs",
    starting: "₹550/trip",
    details: [
      "Comprehensive protection for domestic and international pilgrimages",
      "Emergency medical evacuation and hospitalization",
      "Loss/delay of checked-in baggage cover",
      "Personal accident and repatriation benefits",
      "24/7 travel and medical support worldwide",
    ],
  },
  {
    title: "Oriental Insurance",
    subtitle: "Sacred Journey Insurance Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "₹10 Lakhs", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "₹400/trip", bg: "bg-green-100", color: "text-green-800" },
    ],
    coverage: "Up to ₹10 Lakhs",
    starting: "₹400/trip",
    details: [
      "Tailored coverage for Char Dham, Hajj and Umrah pilgrims",
      "Accidental injury & emergency hospitalization",
      "Trip delay, cancellation or curtailment cover",
      "Loss of baggage and travel documents",
      "Special cover for senior citizen pilgrims",
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Medical Security', desc: 'Coverage for medical expenses, hospitalization and emergency treatment.' },
      { icon: 'fas fa-user-shield', title: 'Emergency Assistance', desc: '24/7 help for evacuation, repatriation and travel disruptions.' },
      { icon: 'fas fa-clock', title: 'Travel Disruption', desc: 'Protection for trip delays, cancellations or missed connections.' },
    ],
    faq: [
  {
    question: "Why is pilgrimage travel insurance important for trips like Hajj, Umrah or Char Dham Yatra?",
    answer: "It provides protection against medical emergencies, travel delays and unexpected events—ensuring a safe and stress-free spiritual journey.",
  },
  {
    question: "What does a pilgrimage travel insurance policy typically cover?",
    answer: "It usually covers medical emergencies, hospitalisation, trip cancellations, delays, lost baggage and emergency assistance during your pilgrimage.",
  },
  {
    question: "Is travel insurance mandatory for Hajj or Umrah?",
    answer: "Yes, travel insurance is mandatory for Hajj and Umrah visas, covering medical emergencies, including COVID-19-related expenses.",
  },
  {
    question: "Can senior citizens get pilgrimage travel insurance?",
    answer: "Yes, senior citizens can get pilgrimage travel insurance, often with age-specific plans and medical coverage tailored to their needs.",
  },
  {
    question: "How soon should I purchase pilgrimage travel insurance before the trip?",
    answer: "It's best to buy it as soon as you book your trip to ensure coverage for cancellations and pre-departure emergencies.",
  },
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'adventure-travel-insurance': {
    title: 'Adventure Travel Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Insurance for the Fearless.',
      subtitle:
        'Adventure-ready insurance that keeps up with you.',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
   plans: [
  {
    title: "IFFCO Tokio",
    subtitle: "Travel Protector Policy",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    details: [
      "Covers high-risk adventure activities like trekking, paragliding, skiing",
      "Emergency medical & evacuation coverage included",
      "Trip delay, cancellation & baggage loss protection",
      "Personal accident cover for accidental injuries abroad",
      "Worldwide 24x7 assistance and claims support",
    ],
    coverage: "Up to ₹50 Lakhs",
    starting: "₹400/trip",
  },
  {
    title: "New India Assurance",
    subtitle: "Overseas Mediclaim Policy (Adventure Add-on)",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    details: [
      "Custom cover for adventure sports under leisure travel",
      "Cashless hospitalization and medical evacuation",
      "Loss of passport, baggage and personal liability cover",
      "Trip interruption/delay protection",
      "Affordable add-on premium for sports inclusion",
    ],
    coverage: "Up to ₹75 Lakhs",
    starting: "₹500/trip",
  },
  {
    title: "United India",
    subtitle: "Overseas Travel Insurance Policy",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    details: [
      "Adventure sports covered under special travel rider",
      "Coverage for emergency hospitalization and repatriation",
      "Delayed departure and trip cancellation benefit",
      "Loss/delay of baggage and passport included",
      "24x7 global emergency support",
    ],
    coverage: "Up to ₹50 Lakhs",
    starting: "₹450/trip",
  },
  {
    title: "ICICI Lombard",
    subtitle: "International Travel Insurance (Adventure Cover)",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    details: [
      "Comprehensive protection for adventure sports mishaps",
      "Covers emergency medical evacuation & hospitalization",
      "Optional coverage for mountaineering, skiing and scuba diving",
      "No medical tests required up to 85 years of age",
      "Covers both leisure and professional adventure trips",
    ],
    coverage: "Up to ₹1 Crore",
    starting: "₹550/trip",
  },
  {
    title: "HDFC ERGO",
    subtitle: "Travel Insurance Explore Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    details: [
      "Dedicated adventure sports rider with medical coverage",
      "Covers trip interruption, loss of gear and equipment damage",
      "Cashless hospital network worldwide",
      "24/7 support for emergency evacuation",
      "Additional cover for accidental disability",
    ],
    coverage: "Up to ₹75 Lakhs",
    starting: "₹480/trip",
  },
  {
    title: "Oriental Insurance",
    subtitle: "Overseas Travel Policy (Adventure Extension)",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    details: [
      "Add-on coverage for high-risk activities and extreme sports",
      "Emergency medical and repatriation included",
      "Trip delay, cancellation and lost luggage protection",
      "Daily allowance during hospital stay abroad",
      "Suitable for both solo and group adventure trips",
    ],
    coverage: "Up to ₹60 Lakhs",
    starting: "₹420/trip",
  },
],

    keyBenefits: [
      { icon: 'fas fa-mountain', title: 'Extreme Sports Coverage', desc: 'Protection for high-risk activities like climbing, diving, skiing and more.' },
      { icon: 'fas fa-ambulance', title: 'Emergency Medical & Evacuation', desc: 'Coverage for medical expenses and evacuation from remote areas.' },
      { icon: 'fas fa-suitcase-rolling', title: 'Gear & Trip Protection', desc: 'Covers gear loss/damage and trip cancellations due to unexpected events..' },
    ],
  faq: [
  {
    question: "What types of adventure sports are covered under this insurance?",
    answer:
      "Coverage typically includes activities like mountain climbing, skiing, scuba diving, bungee jumping, hiking and more. Always check the policy for specific exclusions.",
  },
  {
    question: "Will I be covered if I get injured during a trek in a remote area?",
    answer:
      "Yes, if your policy includes emergency medical and evacuation coverage, you'll be covered for injuries during a trek in remote areas.",
  },
  {
    question: "Is adventure gear like cameras or climbing equipment covered?",
    answer:
      "Yes, many adventure travel insurance plans cover loss or damage to gear like cameras, climbing equipment and other high-value items. Check your policy for specifics.",
  },
  {
    question: "Can I buy this insurance if I am traveling solo?",
    answer:
      "Yes, adventure travel insurance is available for solo travelers, offering coverage for extreme activities, medical emergencies and more.",
  },
  {
    question: "Does this insurance cover trip cancellations due to bad weather or injury?",
    answer:
      "Yes, many adventure travel insurance plans cover trip cancellations caused by bad weather, injury or unforeseen events. Be sure to check the policy for specific conditions.",
  },
],
    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'cruise-Travel-Insurance': {
    title: 'Cruise-Travel-Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Sail Safe with Cruise Travel Insurance',
      subtitle:
        'Custom coverage designed to protect you every step of your cruise journey',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
 plans: [
  {
    title: 'Iffco Tokio',
    subtitle: 'Travel Protector International',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹550/week',
    coverage: '₹50 Lakhs',
    details: [
      'Covers medical emergencies and hospitalisation abroad',
      'Protection against trip cancellations and delays',
      'Loss of passport and baggage covered',
      '24x7 worldwide assistance',
      'Covers cruise-specific interruptions and evacuation',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Overseas Mediclaim (Holiday Travel)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹75 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹600/week',
    coverage: '₹75 Lakhs',
    details: [
      'Comprehensive cover for medical and dental emergencies',
      'Trip delay and baggage loss coverage',
      'Personal accident and repatriation included',
      'Cruise disruption due to weather or illness covered',
      'Policy approved by most international embassies',
    ],
  },
  {
    title: 'United India',
    subtitle: 'Overseas Travel Insurance Policy',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹525/week',
    coverage: '₹50 Lakhs',
    details: [
      'Medical expenses, evacuation and hospitalisation covered',
      'Trip cancellation, curtailment and missed departures',
      'Cruise-specific coverage for cabin confinement and delays',
      'Covers loss/delay of checked-in baggage',
      'Emergency cash assistance abroad',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Travel Secure Cruise Cover',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1 Crore', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹650/week',
    coverage: '₹1 Crore',
    details: [
      'Medical and personal liability protection worldwide',
      'Cruise-specific cover: missed port, excursions, delays',
      'Emergency hotel extension & compassionate visit covered',
      'Automatic extension for delayed return',
      'Digital policy issuance within minutes',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'International Cruise Insurance Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1 Crore', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹625/week',
    coverage: '₹1 Crore',
    details: [
      'Cashless hospitalisation and emergency care on cruise',
      'Trip curtailment, cancellation and delay benefits',
      'Covers loss of travel documents and personal belongings',
      'Cruise interruption due to weather or medical conditions',
      '24x7 multilingual global support',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Overseas Travel Insurance (Leisure)',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹60 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Weekly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹500/week',
    coverage: '₹60 Lakhs',
    details: [
      'Covers cruise medical emergencies and evacuation',
      'Trip delay, missed connections and personal accident',
      'Lost baggage and passport assistance',
      'Pre-approved cruise travel endorsement',
      'Ideal for families and solo travelers',
    ],
  },
],

    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Medical Cover', desc: '24/7 protection for medical emergencies, hospitalization and sea evacuations.' },
      { icon: 'fas fa-user-shield', title: 'Trip Protection', desc: 'Reimbursement for cancellations or interruptions due to illness or emergencies.' },
      { icon: 'fas fa-clock', title: 'Baggage Safety', desc: 'Coverage for loss, theft or damage to your belongings during the trip.' },
    ],
   faq: [
  {
    question: 'What does cruise travel insurance cover?',
    answer:
      'Cruise travel insurance typically covers medical emergencies, trip cancellations, baggage loss, missed connections and emergency evacuations during your cruise.',
  },
  {
    question: 'Why do I need special insurance for a cruise trip?',
    answer:
      'Cruise travel insurance provides coverage for unique situations like medical emergencies at sea, trip cancellations and missed ports, ensuring you are protected throughout your journey.',
  },
  {
    question: 'Is medical treatment on a cruise ship covered under the policy?',
    answer:
      'Yes, most cruise travel insurance policies cover medical treatment on the ship, including emergencies and hospital visits during the voyage.',
  },
  {
    question: 'What if I miss my cruise due to a flight delay?',
    answer:
      'Many cruise travel insurance policies cover missed connections, including flight delays and provide reimbursement for rebooking or trip interruption.',
  },
  {
    question: 'Can I buy cruise travel insurance after booking the cruise?',
    answer:
      "Yes, you can purchase cruise travel insurance after booking, but it's best to buy it soon after to ensure coverage for cancellations or pre-departure issues.",
  },
],

    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
    'schengen-travel-insurance': {
    title: 'schengen-travel-insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Your Family with Affordable Term Insurance',
      subtitle:
        'Secure high life cover at low premiums—peace of mind for life’s uncertainties.',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'HDFC Life',
        subtitle: 'Click 2 Protect Super',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹450/month*',
        coverage: '₹1 Crore',
        details: [
          'Coverage up to ₹1 Cr with flexible payout options',
          'Premium waiver on critical illness or accidental disability',
          'Life Stage Protection to increase cover as responsibilities grow',
          'Option to add riders for enhanced protection',
          'Trusted claim settlement and digital servicing',
        ],
      },
      {
        title: 'Axis Max Life',
        subtitle: 'Smart Secure Plus',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹520/month*',
        coverage: '₹1 Crore',
        details: [
          'Dual death benefit options (lump sum or monthly income)',
          'Terminal illness cover included at no extra cost',
          'Premium back option available',
          'Add-on coverage for accidental death and critical illness',
          '99.35%* claim settlement ratio',

        ],
      },
      {
        title: 'ICICI Prudential',
        subtitle: 'iProtect Smart',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹490/month*',
        coverage: '₹1 Crore',
        details: [
          ' All-in-one plan covering death, disease & disability',
          'Accelerated payout on terminal illness',
          'Option to cover spouse in the same plan',
          'Waiver of premium on permanent disability',
          'Covers COVID-19 claims with ease',
        ],
      },
      {
        title: 'Reliance Nippon Life',
        subtitle: 'Digi-Term Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹460/month*',
        coverage: '₹1 Crore',
        details: [
          'Affordable premiums with high cover options',
          'Covers up to 75 years of age',
          'Family income benefit in case of claim',
          'Customizable plan duration and payout',
          'Quick online issuance',
        ],
      },
      {
        title: 'IndiaFirst Life',
        subtitle: 'e-Term Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹430/month*',
        coverage: '₹1 Crore',
        details: [
          'Full-term coverage up to age 70',
          'Option to receive benefits as lump sum or income',
          'Accidental death rider available',
          'Hassle-free digital documentation',
          'Backed by Bank of Baroda group trust',
        ],
      },
      {
        title: 'PNB MetLife',
        subtitle: 'Mera Term Plan Plus',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹470/month*',
        coverage: '₹1 Crore',
        details: [
          ' Flexibility to increase cover at key life milestones',
          'Whole life coverage up to age 99',
          'Choice of 3 death benefit options',
          'Optional child education and spouse coverage riders',
          'Backed by PNB’s strong distribution',
        ],
      },
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Extensive Network', desc: 'Access 10,000+ hospitals and clinics for quality care, anytime.' },
      { icon: 'fas fa-user-shield', title: 'Preventive Care', desc: '100% cover on check-ups, screenings and vaccines—early detection saves lives.' },
      { icon: 'fas fa-clock', title: 'Digital Health', desc: '24/7 virtual consultations and a smart health app to stay in control.' },
    ],
    faq: [
      { question: 'What is a term insurance plan and how does it work?', answer: 'Term insurance is a pure life cover that provides financial protection for a fixed period (10, 20, or 30 years). If the policyholder dies during the term, the nominee gets a tax-free lump sum. No payout is made if the term ends—unless a return of premium option is chosen.' },
      { question: 'Why do term insurance premiums increase with age?', answer: 'As you age, the risk of health issues and mortality rises, leading to higher premiums. Insurers may also require medical tests, adjusting premiums accordingly. Buying term insurance early helps secure lower premiums for the entire policy term.' },
      { question: ' What are the main benefits of buying a term insurance plan?', answer: "Term insurance offers high coverage at low premiums when purchased early, securing your family's future. As you age, the risk of health issues increases, so insurers charge higher premiums to cover the increased risk. Buying a policy earlier helps lock in lower premiums for the entire policy term, ensuring a lump sum payout for your family's needs and additional tax benefits under Sections 80C and 10(10D) of the Income Tax Act." },
      { question: 'Who should consider buying a term insurance plan?', answer: "Term insurance is ideal for anyone with financial dependents—young professionals, parents, home loan borrowers, or sole breadwinners. It ensures your family’s financial security, especially if you're self-employed or supporting aging parents or children." },
      { question: 'How can I buy a term insurance plan online with Solis Insurify?', answer: "Buying a term plan is easy and digital from Solis Insurify. Visit our website, compare plans from top insurers, select the best fit, upload documents and make a secure payment. Receive your e-policy instantly, with expert guidance on riders, claims and plan selection." },
    ],
    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
  'medical-travel-insurance': {
    title: 'medical-Travel-Insurance',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Your Family with Affordable Term Insurance',
      subtitle:
        'Secure high life cover at low premiums—peace of mind for life’s uncertainties.',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'HDFC Life',
        subtitle: 'Click 2 Protect Super',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹450/month*',
        coverage: '₹1 Crore',
        details: [
          'Coverage up to ₹1 Cr with flexible payout options',
          'Premium waiver on critical illness or accidental disability',
          'Life Stage Protection to increase cover as responsibilities grow',
          'Option to add riders for enhanced protection',
          'Trusted claim settlement and digital servicing',
        ],
      },
      {
        title: 'Axis Max Life',
        subtitle: 'Smart Secure Plus',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹520/month*',
        coverage: '₹1 Crore',
        details: [
          'Dual death benefit options (lump sum or monthly income)',
          'Terminal illness cover included at no extra cost',
          'Premium back option available',
          'Add-on coverage for accidental death and critical illness',
          '99.35%* claim settlement ratio',

        ],
      },
      {
        title: 'ICICI Prudential',
        subtitle: 'iProtect Smart',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹490/month*',
        coverage: '₹1 Crore',
        details: [
          ' All-in-one plan covering death, disease & disability',
          'Accelerated payout on terminal illness',
          'Option to cover spouse in the same plan',
          'Waiver of premium on permanent disability',
          'Covers COVID-19 claims with ease',
        ],
      },
      {
        title: 'Reliance Nippon Life',
        subtitle: 'Digi-Term Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹460/month*',
        coverage: '₹1 Crore',
        details: [
          'Affordable premiums with high cover options',
          'Covers up to 75 years of age',
          'Family income benefit in case of claim',
          'Customizable plan duration and payout',
          'Quick online issuance',
        ],
      },
      {
        title: 'IndiaFirst Life',
        subtitle: 'e-Term Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹430/month*',
        coverage: '₹1 Crore',
        details: [
          'Full-term coverage up to age 70',
          'Option to receive benefits as lump sum or income',
          'Accidental death rider available',
          'Hassle-free digital documentation',
          'Backed by Bank of Baroda group trust',
        ],
      },
      {
        title: 'PNB MetLife',
        subtitle: 'Mera Term Plan Plus',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹470/month*',
        coverage: '₹1 Crore',
        details: [
          ' Flexibility to increase cover at key life milestones',
          'Whole life coverage up to age 99',
          'Choice of 3 death benefit options',
          'Optional child education and spouse coverage riders',
          'Backed by PNB’s strong distribution',
        ],
      },
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Extensive Network', desc: 'Access 10,000+ hospitals and clinics for quality care, anytime.' },
      { icon: 'fas fa-user-shield', title: 'Preventive Care', desc: '100% cover on check-ups, screenings and vaccines—early detection saves lives.' },
      { icon: 'fas fa-clock', title: 'Digital Health', desc: '24/7 virtual consultations and a smart health app to stay in control.' },
    ],
    faq: [
      { question: 'What is a term insurance plan and how does it work?', answer: 'Term insurance is a pure life cover that provides financial protection for a fixed period (10, 20, or 30 years). If the policyholder dies during the term, the nominee gets a tax-free lump sum. No payout is made if the term ends—unless a return of premium option is chosen.' },
      { question: 'Why do term insurance premiums increase with age?', answer: 'As you age, the risk of health issues and mortality rises, leading to higher premiums. Insurers may also require medical tests, adjusting premiums accordingly. Buying term insurance early helps secure lower premiums for the entire policy term.' },
      { question: ' What are the main benefits of buying a term insurance plan?', answer: "Term insurance offers high coverage at low premiums when purchased early, securing your family's future. As you age, the risk of health issues increases, so insurers charge higher premiums to cover the increased risk. Buying a policy earlier helps lock in lower premiums for the entire policy term, ensuring a lump sum payout for your family's needs and additional tax benefits under Sections 80C and 10(10D) of the Income Tax Act." },
      { question: 'Who should consider buying a term insurance plan?', answer: "Term insurance is ideal for anyone with financial dependents—young professionals, parents, home loan borrowers, or sole breadwinners. It ensures your family’s financial security, especially if you're self-employed or supporting aging parents or children." },
      { question: 'How can I buy a term insurance plan online with Solis Insurify?', answer: "Buying a term plan is easy and digital from Solis Insurify. Visit our website, compare plans from top insurers, select the best fit, upload documents and make a secure payment. Receive your e-policy instantly, with expert guidance on riders, claims and plan selection." },
    ],
    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
  },
};
