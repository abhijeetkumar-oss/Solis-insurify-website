// plansDataa.ts

import Term from '../../public/images/PlanIcon/term.png';
import Ulip from '../../public/images/PlanIcon/ulip.png';
import Top from '../../public/images//PlanIcon/top.png'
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
// The actual data:
const plansData: Record<string, PlanData> = {
  'term-life': {
    title: 'Term Life',
    icon: Term,
    description: 'Term Life insurance provides life cover for a specified period at affordable rates.',
    hero: {
      title: "Protect Your Family's Future",
      subtitle: "Affordable term insurance for peace of mind.",
      button: { text: "Get Term Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
   plans: [
      {
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        title: "Starter Plan",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999",
        coverage: "₹1,00,00,000",
        premium: "₹999"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "High Coverage", desc: "Large sum assured at low premium." },
      { icon: "fas fa-user-shield", title: "Financial Security", desc: "Protects your family’s future." },
      { icon: "fas fa-clock", title: "Flexible Tenure", desc: "Choose policy term as per your need." }
    ],
    faq: [
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." }
    ],
    resources: [
      {
        image: "https://media.istockphoto.com/id/1226082621/photo/insurance-concept-stack-of-wooden-blocks-with-words-life-health-legal-expenses-business-house.jpg?s=612x612&w=0&k=20&c=5bKk7pRl9jewZM_nmIquyGOj4Q7BVNiYRcJC9H1smfE=",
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
    ]
  },

  "health": {
    title: 'Health (New Business)',
    icon: Ulip,
    description: 'Health (New Business) combines insurance and investment in one plan.',
    hero: {
      title: "Grow & Protect Your Wealth",
      subtitle: "Investment + insurance in one plan.",
      button: { text: "Get ULIP Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        title: "Starter Plan",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999",
        coverage: "₹1,00,00,000",
        premium: "₹999"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-chart-line", title: "Market Linked Returns", desc: "Grow your money with market performance." },
      { icon: "fas fa-exchange-alt", title: "Switch Funds", desc: "Switch between equity and debt funds." },
      { icon: "fas fa-lock", title: "Life Cover", desc: "Insurance protection for your family." }
    ],
    faq: [
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." }
    ],
    resources: [
      {
        image: "https://via.placeholder.com/400x250",
        title: "Business Insurance Basics",
        description: "Learn the fundamentals of business insurance.",
        link: "#"
      },
      {
        image: "https://via.placeholder.com/400x250",
        title: "How to File a Claim",
        description: "Step-by-step guide to filing your insurance claim.",
        link: "#"
      },
      {
        image: "https://via.placeholder.com/400x250",
        title: "Risk Management Tips",
        description: "Reduce your business risks with these tips.",
        link: "#"
      }
    ]
  },

  "personal-accidental": {
    title: 'Personal Accidental',
    icon: Ulip,
    description: 'Personal Accident insurance provides coverage against death or injury due to an accident.',
    hero: {
      title: "Secure Yourself Against Accidents",
      subtitle: "Affordable coverage for accidental risks.",
      button: { text: "Get Personal Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-user-injured",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        title: "Accident Shield",
        tags: [
          { text: "₹25L", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "Annual", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹499",
        coverage: "₹25,00,000",
        premium: "₹499"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-ambulance", title: "Emergency Support", desc: "Quick help during emergencies." },
      { icon: "fas fa-wheelchair", title: "Disability Coverage", desc: "Compensation for partial or full disability." },
      { icon: "fas fa-briefcase-medical", title: "Medical Expense", desc: "Covers hospitalization and treatment costs." }
    ],
    faq: [
      { question: "What does accidental insurance cover?", answer: "It covers death or disability due to an accident." },
      { question: "Do I need this if I already have health insurance?", answer: "It provides added protection focused only on accidents." }
    ],
    resources: [
      {
        image: "https://via.placeholder.com/400x250",
        title: "Accident Claims Simplified",
        description: "Understand how to claim accident insurance smoothly.",
        link: "#"
      }
    ]
  },

  "top-up-health": {
    title: 'Top-up Health',
    icon: Top,
    description: 'Top-up Health insurance gives you additional coverage above your base plan.',
    hero: {
      title: "Boost Your Health Coverage",
      subtitle: "Extend your protection with affordable top-up plans.",
      button: { text: "Get Top-up Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-plus-circle",
        iconBg: "bg-purple-100",
        iconColor: "text-purple-700",
        title: "Top-up Shield",
        tags: [
          { text: "₹5L Deductible", bg: "bg-yellow-100", color: "text-yellow-800" },
          { text: "₹20L Cover", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹599/year",
        coverage: "₹20,00,000",
        premium: "₹599"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-layer-group", title: "Supplemental Cover", desc: "Extend your base health policy affordably." },
      { icon: "fas fa-wallet", title: "Lower Premiums", desc: "Pay less for higher coverage above your base policy." },
      { icon: "fas fa-procedures", title: "Major Illness Support", desc: "Helpful in case of hospitalization for serious illness." }
    ],
    faq: [
      { question: "What is a Top-up Health plan?", answer: "It is an additional policy that covers expenses after a deductible amount from your base policy." },
      { question: "Who should buy a top-up?", answer: "Anyone who wants more health coverage without increasing base policy premium." }
    ],
    resources: [
      {
        image: "https://via.placeholder.com/400x250",
        title: "Why Top-Up Plans Matter",
        description: "Understand the value of top-up insurance in uncertain times.",
        link: "#"
      },
      {
        image: "https://via.placeholder.com/400x250",
        title: "Top-up vs Super Top-up",
        description: "Know the difference between top-up and super top-up plans.",
        link: "#"
      }
    ]
  }

};

export default plansData;