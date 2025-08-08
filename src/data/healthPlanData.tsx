// plansDataa.ts

import Term from '../../public/images/PlanIcon/term.png';
import Ulip from '../../public/images/PlanIcon/ulip.png';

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
}

export interface KeyBenefit {
  icon: string;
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
  icon: any; // PNG imported as a module, so 'any' (or 'StaticImageData' if using next/image)
  description: string;
  hero: HeroData;
  plans: Plan[];
  keyBenefits: KeyBenefit[];
  faq: FaqItem[];
  resources: Resource[];
}

// The actual data:
const plansDataa: Record<string, PlanData> = {
  'Health (Port Business)': {
    title: 'Health (Port Business)',
    icon: Term,
    description: 'Health (Port Business) insurance provides life cover for a specified period at affordable rates.',
    hero: {
      title: "Protect Your Family's Future",
      subtitle: "Affordable term insurance for peace of mind.",
      button: { text: "Get Term Quote", color: "bg-[#F26422]", textColor: "text-white" },
    },
    plans: [
      {
        title: "HDFC Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹6,000/year*",
        coverage: "₹10 Lakhs-1 Cr",
        details: [
          "Guaranteed maturity benefits with flexible payouts",
          "Premium waiver on death of parent",
          "Tax benefits under Section 80C & 10(10D)",
          "Investment + insurance combo plans",
          "ULIP and Traditional plan options available"
        ]
      },
      {
        title: "HDFC Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹6,000/year*",
        coverage: "₹10 Lakhs-1 Cr",
        details: [
          "Guaranteed maturity benefits with flexible payouts",
          "Premium waiver on death of parent",
          "Tax benefits under Section 80C & 10(10D)",
          "Investment + insurance combo plans",
          "ULIP and Traditional plan options available"
        ]
      },
      {
        title: "HDFC Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹6,000/year*",
        coverage: "₹10 Lakhs-1 Cr",
        details: [
          "Guaranteed maturity benefits with flexible payouts",
          "Premium waiver on death of parent",
          "Tax benefits under Section 80C & 10(10D)",
          "Investment + insurance combo plans",
          "ULIP and Traditional plan options available"
        ]
      },
      {
        title: "Axis Max Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999",
        coverage: "₹1 cr",
        premium: "₹999",
        details: [
          "Low-cost premium starting at ₹999",
          "High claim settlement ratio",
          "Option for riders like accidental cover",
          "Return of premium option available",
          "Online purchase in 5 minutes"
        ]
      }
    ],
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "High Coverage", desc: "Large sum assured at low premium." },
      { icon: "fas fa-user-shield", title: "Financial Security", desc: "Protects your family’s future." },
      { icon: "fas fa-clock", title: "Flexible Tenure", desc: "Choose policy term as per your need." }
    ],
    faq: [
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
    ],
    resources: [
      {
        image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900",
        title: "Business Insurance Basics",
        description: "Learn the fundamentals of business insurance.",
        link: "#"
      },
      {
        image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900",
        title: "How to File a Claim",
        description: "Step-by-step guide to filing your insurance claim.",
        link: "#"
      },
      {
        image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg?impolicy=website&width=1200&height=900",
        title: "Risk Management Tips",
        description: "Reduce your business risks with these tips.",
        link: "#"
      }
    ]
  },

  'Health (New Business)': {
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
        title: "HDFC Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹6,000/year*",
        coverage: "₹10 Lakhs-1 Cr",
        details: [
          "Guaranteed maturity benefits with flexible payouts",
          "Premium waiver on death of parent",
          "Tax benefits under Section 80C & 10(10D)",
          "Investment + insurance combo plans",
          "ULIP and Traditional plan options available"
        ]
      },
      {
        title: "HDFC Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹6,000/year*",
        coverage: "₹10 Lakhs-1 Cr",
        details: [
          "Guaranteed maturity benefits with flexible payouts",
          "Premium waiver on death of parent",
          "Tax benefits under Section 80C & 10(10D)",
          "Investment + insurance combo plans",
          "ULIP and Traditional plan options available"
        ]
      },
      {
        title: "HDFC Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹6,000/year*",
        coverage: "₹10 Lakhs-1 Cr",
        details: [
          "Guaranteed maturity benefits with flexible payouts",
          "Premium waiver on death of parent",
          "Tax benefits under Section 80C & 10(10D)",
          "Investment + insurance combo plans",
          "ULIP and Traditional plan options available"
        ]
      },
      {
        title: "Axis Max Life",
        icon: "fas fa-star",
        iconBg: "bg-blue-100",
        iconColor: "text-[#2D3691]",
        tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999",
        coverage: "₹1 cr",
        premium: "₹999",
        details: [
          "Low-cost premium starting at ₹999",
          "High claim settlement ratio",
          "Option for riders like accidental cover",
          "Return of premium option available",
          "Online purchase in 5 minutes"
        ]
      }
    ],
    keyBenefits: [
      { icon: "fas fa-chart-line", title: "Market Linked Returns", desc: "Grow your money with market performance." },
      { icon: "fas fa-exchange-alt", title: "Switch Funds", desc: "Switch between equity and debt funds." },
      { icon: "fas fa-lock", title: "Life Cover", desc: "Insurance protection for your family." }
    ],
    faq: [
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." }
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
    ]
  }
};

export default plansDataa;