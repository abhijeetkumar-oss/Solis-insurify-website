'use client';
import Term from '../../public/images/PlanIcon/term.png';
import Ulip from '../../public/images/PlanIcon/ulip.png';
import Gur from '../../public/images/PlanIcon/gurplan.png';
import Parti from '../../public/images/PlanIcon/parti.png';
import Retire from '../../public/images/PlanIcon/retirement.png';
import Child from '../../public/images/PlanIcon/child.png';
import type { StaticImageData } from 'next/image';

// Types for plan details, tags, and resources
type Tag = { text: string; bg: string; color: string };
type Plan = {
  title: string;
  subtitle?: string;
  icon: string; // For fontawesome, string (for image, use StaticImageData if needed)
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

export const plansData: Record<string, PlanData> = {
  terminsurance: {
    title: 'Term Plan',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Secure Their Tomorrow, Today',
      subtitle:
        'Affordable life cover that protects your family’s future with a tax-free lump sum.',
      button: { text: 'Get Term Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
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
      // ...other plans (same as you provided)
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Extensive Network', desc: 'Access 10,000+ hospitals and clinics across India for quality care, anytime, anywhere.' },
      { icon: 'fas fa-user-shield', title: 'Preventive Care', desc: 'Get 100% cover on check-ups, screenings & vaccines—because early detection saves lives.' },
      { icon: 'fas fa-clock', title: 'Digital Health', desc: 'Stay in control 24/7 with virtual consultations and a smart health app.' },
    ],
    faq: [
      { question: 'What is a term insurance plan and how does it work?', answer: 'A term insurance plan is a pure life insurance policy...' },
      // ...other faqs
    ],
    resources: [
      {
        image: 'https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      // ...other resources
    ],
  },
  ulip: {
    title: 'ULIP (Unit Linked Insurance Plan )',
    icon: Ulip,
    subheading: 'Invest in ULIPs that balance protection and growth, carefully chosen by Solis Insurify.',
    hero: {
      title: 'Invest Intelligently. Insure Completely.',
      subtitle: 'Invest smartly with ULIP plans that offer life insurance and market-linked returns, handpicked from India’s top insurers.',
      button: { text: 'Get ULIP Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      // ...as above
    ],
    keyBenefits: [
      // ...as above
    ],
    faq: [
      // ...as above
    ],
    resources: [
      // ...as above
    ],
  },
  participating: {
    title: 'Participating Plans (Bonus Plans)',
    icon: Parti,
    hero: {
      title: 'Invest in protection that grows your wealth.',
      subtitle: 'Ideal for conservative investors seeking guaranteed benefits and stable savings.',
      button: { text: 'Get Bonus Plan Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    // ...rest of fields
    plans: [
      // ...
    ],
    keyBenefits: [
      // ...
    ],
    faq: [
      // ...
    ],
    resources: [
      // ...
    ],
  },
  child: {
    title: 'Child Plan',
    icon: Child,
    hero: {
      title: "Secure Your Child's Dreams",
      subtitle: "Plan for your child’s education and future.",
      button: { text: "Get Child Plan Quote", color: "bg-[#F26422]", textColor: "text-white" },
    },
    plans: [
      // ...
    ],
    keyBenefits: [
      // ...
    ],
    faq: [
      // ...
    ],
    resources: [
      // ...
    ],
  },
  retirement: {
    title: 'Retirement Plan',
    icon: Retire,
    hero: {
      title: 'Retire Worry-Free',
      subtitle: 'Build your retirement corpus.',
      button: { text: 'Get Retirement Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      // ...
    ],
    keyBenefits: [
      // ...
    ],
    faq: [
      // ...
    ],
    resources: [
      // ...
    ],
  },
  guaranteed: {
    title: 'Guaranteed plan',
    icon: Gur,
    hero: {
      title: 'Assured Returns, Zero Worries',
      subtitle: 'Get guaranteed returns with insurance.',
      button: { text: 'Get Guaranteed Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      // ...
    ],
    keyBenefits: [
      // ...
    ],
    faq: [
      // ...
    ],
    resources: [
      // ...
    ],
  },
};
