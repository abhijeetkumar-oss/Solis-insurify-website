import Term from '../../PlanIcon/term.png';
import Ulip from '../../PlanIcon/ulip.png';
import Gur from '../../PlanIcon/gurplan.png';
import Parti from '../../PlanIcon/parti.png';
import Retire from '../../PlanIcon/retirement.png';
import Child from '../../PlanIcon/child.png';


export const plansData = {
  terminsurance: {
    title: 'Term Plan',
    icon: Term,
    description: 'Term insurance provides life cover for a specified period at affordable rates.',
    hero: {
      title: "Protect Your Family's Future",
      subtitle: "Affordable term insurance for peace of mind.",
      button: { text: "Get Term Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
     plans: [
      {
        icon: "fas fa-star", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Starter Plan", tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999", coverage: "₹1,00,00,000", premium: "₹999"
      },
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
      },
     
    ],
  },
  ulip: {
    title: 'ULIP (Unit Linked Insurance Plan )',
    icon: Ulip,
    description: 'ULIP combines insurance and investment in one plan.',
    hero: {
      title: "Grow & Protect Your Wealth",
      subtitle: "Investment + insurance in one plan.",
      button: { text: "Get ULIP Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
     plans: [
      {
        icon: "fas fa-star", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Starter Plan", tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999", coverage: "₹1,00,00,000", premium: "₹999"
      },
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
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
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
      },
     
    ],
  },
  participating: {
    title: 'Participating Plans (Bonus Plans)',
    icon: Parti,
    description: 'Participating plans offer bonuses and guaranteed returns.',
    hero: {
      title: "Get Bonuses & Security",
      subtitle: "Earn bonuses with guaranteed returns.",
      button: { text: "Get Bonus Plan Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
     plans: [
      {
        icon: "fas fa-star", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Starter Plan", tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999", coverage: "₹1,00,00,000", premium: "₹999"
      },
    ],
    keyBenefits: [
      { icon: "fas fa-gift", title: "Bonuses", desc: "Earn regular bonuses." },
      { icon: "fas fa-shield-alt", title: "Guaranteed Returns", desc: "Assured maturity benefits." },
      { icon: "fas fa-users", title: "Family Security", desc: "Protect your loved ones." }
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
      },
     
    ],
  },
  child: {
    title: 'Child Plan',
    icon: Child,
    description: 'Child plans help you save for your child’s education and future.',
    hero: {
      title: "Secure Your Child's Dreams",
      subtitle: "Plan for your child’s education and future.",
      button: { text: "Get Child Plan Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
     plans: [
      {
        icon: "fas fa-star", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Starter Plan", tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999", coverage: "₹1,00,00,000", premium: "₹999"
      },
    ],
    keyBenefits: [
      { icon: "fas fa-child", title: "Education Fund", desc: "Save for your child’s education." },
      { icon: "fas fa-calendar-check", title: "Milestone Benefits", desc: "Payouts at key milestones." },
      { icon: "fas fa-user-shield", title: "Life Cover", desc: "Protect your child’s future." }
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
      },
     
    ],
  },
  retirement: {
    title: 'Retirement Plan',
    icon: Retire,
    description: 'Retirement plans help you build a pension for your golden years.',
    hero: {
      title: "Retire Worry-Free",
      subtitle: "Build your retirement corpus.",
      button: { text: "Get Retirement Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
     plans: [
      {
        icon: "fas fa-star", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Starter Plan", tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999", coverage: "₹1,00,00,000", premium: "₹999"
      },
    ],
    keyBenefits: [
      { icon: "fas fa-coins", title: "Regular Income", desc: "Get pension after retirement." },
      { icon: "fas fa-piggy-bank", title: "Tax Benefits", desc: "Save tax while you save for retirement." },
      { icon: "fas fa-user-shield", title: "Life Cover", desc: "Insurance protection for your family." }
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
      },
     
    ],
  },
  guaranteed: {
    title: 'Guaranteed plan',
    icon: Gur,
    description: 'Guaranteed plans offer assured returns and life cover.',
    hero: {
      title: "Assured Returns, Zero Worries",
      subtitle: "Get guaranteed returns with insurance.",
      button: { text: "Get Guaranteed Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
     plans: [
      {
        icon: "fas fa-star", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Starter Plan", tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999", coverage: "₹1,00,00,000", premium: "₹999"
      },
    ],
    keyBenefits: [
      { icon: "fas fa-check-circle", title: "Guaranteed Returns", desc: "Assured payouts at maturity." },
      { icon: "fas fa-lock", title: "Safety", desc: "No market risk." },
      { icon: "fas fa-user-shield", title: "Life Cover", desc: "Protect your family." }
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
      },
     
    ],
  }
};