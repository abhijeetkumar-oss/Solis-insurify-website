// ICON IMPORTS
import Term from '../../PlanIcon/term.png';
import Ulip from '../../PlanIcon/ulip.png';
import Top from '../../PlanIcon/top.png';
import Pass from '../../PlanIcon/pass.png';

// PLAN DETAILS MAPPED TO TITLES
export const plansDataa = {
individual: {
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
      },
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
  },

  group: {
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
  },

  family: {
  title: "Family Floater",
  icon: Top, // You may change this to an appropriate one
  description: "Comprehensive insurance for the entire family under one plan.",
  hero: {
    title: "Cover Your Whole Family",
    subtitle: "One policy, all covered.",
    button: { text: "Get Family Quote", color: "bg-[#F26422]", textColor: "text-white" }
  },
  plans: [
    {
      icon: "fas fa-users",
      iconBg: "bg-blue-100",
      iconColor: "text-[#2D3691]",
      title: "Family Floater Basic",
      tags: [
        { text: "₹10L Cover", bg: "bg-blue-100", color: "text-blue-800" },
        { text: "Annual", bg: "bg-green-100", color: "text-green-800" }
      ],
      starting: "₹1,499",
      coverage: "₹10,00,000",
      premium: "₹1,499"
    }
  ],
  keyBenefits: [
    { icon: "fas fa-user-friends", title: "All-in-One Cover", desc: "One plan for your spouse, kids, and parents." },
    { icon: "fas fa-hospital", title: "Cashless Network", desc: "Wide network of hospitals for easy claims." },
    { icon: "fas fa-file-invoice", title: "Easy Claims", desc: "Simple and fast claims process." }
  ],
  faq: [
    { question: "Who can be covered?", answer: "Spouse, children, and dependent parents." },
    { question: "What are the tax benefits?", answer: "Premium paid qualifies for tax deduction under Section 80D." }
  ],
  resources: [
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
  ]
},
  student: {
    title: "Student Insurance",
    icon: Top,
    description: "Covers health, accident, and study interruptions for students.",
    hero: {
      title: "Protect Your Academic Journey",
      subtitle: "Secure your study plans with comprehensive coverage.",
      button: { text: "Get Student Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-graduation-cap",
        iconBg: "bg-yellow-100",
        iconColor: "text-yellow-700",
        title: "Student Shield",
        tags: [{ text: "₹5L Cover", bg: "bg-green-100", color: "text-green-800" }],
        starting: "₹499",
        coverage: "₹5,00,000",
        premium: "₹499"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-book", title: "Tuition Refund", desc: "Coverage for education disruption." },
      { icon: "fas fa-hospital", title: "Medical Cover", desc: "Hospitalization protection." },
      { icon: "fas fa-shield-alt", title: "24x7 Global Help", desc: "Support during emergencies abroad." }
    ],
    faq: [
      { question: "Does this work for overseas?", answer: "Yes, international students are covered." }
    ],
   resources: [
    {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
  ]
},

  employee: {
    title: "Employee Group Insurance",
    icon: Top,
    description: "Group life and health coverage for companies.",
    hero: {
      title: "Secure Your Team",
      subtitle: "Employee benefits made simple.",
      button: { text: "Get Employee Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-users-cog",
        iconBg: "bg-blue-100",
        iconColor: "text-blue-800",
        title: "Team Protect",
        tags: [{ text: "Group Policy", bg: "bg-purple-100", color: "text-purple-800" }],
        starting: "₹999",
        coverage: "Varies by group",
        premium: "Starts ₹999/employee"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-briefcase-medical", title: "Health + Life", desc: "Complete benefit package." },
      { icon: "fas fa-user-check", title: "Retention", desc: "Boost employee satisfaction." },
       { icon: "fas fa-briefcase-medical", title: "Health + Life", desc: "Complete benefit package." },
    ],
    faq: [{ question: "Can I add more employees later?", answer: "Yes, flexible enrollment options." }],
    resources: [{ image: "#", title: "Why Offer Insurance?", description: "Benefits of group plans.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },

  driver: {
    title: "Commercial Driver Insurance",
    icon: Top,
    description: "Covers on-road risks for drivers and conductors.",
    hero: {
      title: "Secure Your Road Heroes",
      subtitle: "Protection on and off the road.",
      button: { text: "Get Driver Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-truck-moving",
        iconBg: "bg-orange-100",
        iconColor: "text-orange-800",
        title: "Driver Safety Plan",
        tags: [{ text: "₹10L Cover", bg: "bg-orange-100", color: "text-orange-800" }],
        starting: "₹399",
        coverage: "₹10,00,000",
        premium: "₹399"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-road", title: "On-Duty Protection", desc: "Covers accidents during transit." },
      { icon: "fas fa-user-injured", title: "Medical Costs", desc: "For driver or conductor injuries." },
       { icon: "fas fa-briefcase-medical", title: "Health + Life", desc: "Complete benefit package." },
    ],
    faq: [{ question: "Who pays the premium?", answer: "Owner or employer usually does." }],
    resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },



  passenger:{
    title: "Passenger Protection Plan",
    icon: Pass,
    description: "Protects passengers in transit vehicles from accidental injury or death.",
    hero: {
      title: "Travel Smart, Travel Secure",
      subtitle: "Medical & baggage cover for trips.",
      button: { text: "Get Travel Plan", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-plane-departure",
        iconBg: "bg-blue-100",
        iconColor: "text-blue-800",
        title: "Basic Travel Plan",
        tags: [{ text: "₹5L Cover", bg: "bg-yellow-100", color: "text-yellow-700" }],
        starting: "₹199",
        coverage: "₹5,00,000",
        premium: "₹199"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-suitcase-rolling", title: "Lost Baggage", desc: "Claim for loss/delay." },
      { icon: "fas fa-hospital", title: "Medical", desc: "Covers overseas hospitalization." },
       { icon: "fas fa-briefcase-medical", title: "Health + Life", desc: "Complete benefit package." },
    ],
    faq: [{ question: "Is COVID covered?", answer: "Yes, on select plans." }],
      resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },

  travel: {
    title: "Travel Insurance",
    icon: Top,
    description: "Pays a lump sum on accidental death.",
    hero: {
      title: "Secure Your Family’s Tomorrow",
      subtitle: "Be prepared for life’s uncertainty.",
      button: { text: "Get ADC Plan", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-cross",
        iconBg: "bg-red-100",
        iconColor: "text-red-800",
        title: "Accident Shield",
        tags: [{ text: "₹25L Cover", bg: "bg-red-100", color: "text-red-800" }],
        starting: "₹399",
        coverage: "₹25,00,000",
        premium: "₹399"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-heart-broken", title: "Full Payout", desc: "Fixed sum to nominee." },
      { icon: "fas fa-file-medical", title: "Claim Simplicity", desc: "Fewer documents." },
       { icon: "fas fa-briefcase-medical", title: "Health + Life", desc: "Complete benefit package." }
    ],
    faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." }],
      resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },

  accidental: {
    title: "Accidental Disability Plan",
    icon: Top,
    description: "Provides financial support in case of total permanent disability.",
    hero: {
      title: "Live With Dignity",
      subtitle: "Income replacement after serious accidents.",
      button: { text: "Get Disability Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-wheelchair",
        iconBg: "bg-gray-100",
        iconColor: "text-gray-700",
        title: "Disability Plus",
        tags: [{ text: "₹20L Cover", bg: "bg-gray-100", color: "text-gray-800" }],
        starting: "₹299",
        coverage: "₹20,00,000",
        premium: "₹299"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-hands-helping", title: "Lump Sum", desc: "One-time payout for disability." },
      { icon: "fas fa-handshake", title: "Rehabilitation Support", desc: "Aid for therapy/equipment." },
      { icon: "fas fa-handshake", title: "Rehabilitation Support", desc: "Aid for therapy/equipment." },
    ],
     faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
     ],
       resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },

  "permanent-disability": {
    title: "Permanent Disability Cover",
    icon: Top,
    description: "Coverage for permanent physical impairment.",
    hero: {
      title: "Support for Minor Impacts",
      subtitle: "Get compensated even for partial loss.",
      button: { text: "Get Partial Plan", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-hand-paper",
        iconBg: "bg-yellow-100",
        iconColor: "text-yellow-700",
        title: "Partial Protect",
        tags: [{ text: "₹5L", bg: "bg-yellow-100", color: "text-yellow-800" }],
        starting: "₹149",
        coverage: "₹5,00,000",
        premium: "₹149"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-balance-scale", title: "Proportional Payout", desc: "Based on loss severity." },
      { icon: "fas fa-wheelchair", title: "Disability Coverage", desc: "Support for permanent disabilities." },
{ icon: "fas fa-crutch", title: "Mobility Support", desc: "Covers injury-related assistance." },
    ],
     faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
     ],
       resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },
  "partial-disability": {
    title: "Short-Term Disability",
    icon: Top,
    description: "Income replacement for temporary health issues.",
    hero: {
      title: "Don’t Let Injury Stop You",
      subtitle: "Get paid while you recover.",
      button: { text: "Get Temp Disability", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-hourglass-half",
        iconBg: "bg-indigo-100",
        iconColor: "text-indigo-700",
        title: "Recovery Aid",
        tags: [{ text: "Up to ₹15k/month", bg: "bg-indigo-100", color: "text-indigo-800" }],
        starting: "₹199/month",
        coverage: "Monthly payout",
        premium: "₹199"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-clock", title: "Monthly Benefit", desc: "For injury recovery downtime." },
      { icon: "fas fa-hourglass-half", title: "Monthly Benefit", desc: "For injury recovery downtime." },
      { icon: "fas fa-crutch", title: "Mobility Support", desc: "Partial disability coverage with rehab aid." }

    ],
    faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },],
        resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },

  "temporary-disability": {
    title: "Temporary Disability Plan",
    icon: Top,
    description: "Save for your child’s future needs.",
    hero: {
      title: "Build Their Tomorrow",
      subtitle: "Invest in dreams with protection.",
      button: { text: "Get Child Plan", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-child",
        iconBg: "bg-pink-100",
        iconColor: "text-pink-700",
        title: "Child Growth",
        tags: [{ text: "₹10L Maturity", bg: "bg-pink-100", color: "text-pink-800" }],
        starting: "₹499/month",
        coverage: "Savings + Protection",
        premium: "₹499"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-piggy-bank", title: "College Savings", desc: "Payout at 18/21 years." },
      { icon: "fas fa-shield-heart", title: "Parent Life Cover", desc: "Plan continues even after demise." }
    ],
     faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },],
        resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },

  children: {
    title: "Child Future Plan",
    icon: Top,
    description: "Insurance plan to secure your child's future.",
    hero: {
      title: "Invest in Their Dreams",
      subtitle: "No stress medical coverage.",
      button: { text: "Get Senior Plan", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-blind",
        iconBg: "bg-teal-100",
        iconColor: "text-teal-800",
        title: "Silver Shield",
        tags: [{ text: "₹5L Cover", bg: "bg-teal-100", color: "text-teal-700" }],
        starting: "₹999/month",
        coverage: "₹5,00,000",
        premium: "₹999"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-heart", title: "Chronic Illness", desc: "Covers diabetes, BP, etc." },
      { icon: "fas fa-user-nurse", title: "Home Care", desc: "Assistance at home." }
    ],
     faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },],
        resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },

  "senior": {
    title: "Senior Cover",
    icon: Top,
    description: "Insurance for individuals above 60.",
    hero: {
      title: "Healthy Golden Years",
      subtitle: "Peace of mind for your golden years.",
      button: { text: "Get Adventure Plan", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-mountain",
        iconBg: "bg-lime-100",
        iconColor: "text-lime-800",
        title: "Adrenaline Shield",
        tags: [{ text: "₹10L Cover", bg: "bg-lime-100", color: "text-lime-800" }],
        starting: "₹799",
        coverage: "₹10,00,000",
        premium: "₹799"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-person-booth", title: "Sport Injury", desc: "Skydiving, rafting, etc. covered." }
    ],
     faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },],
        resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  },
  adventure: {
    title: "Adventure Cover",
    icon: Top,
    description: "Insurance for thrill-seekers engaging in risky sports.",
    hero: {
      title: "Push Limits, Stay Protected",
      subtitle: "Extreme activities with peace of mind.",
      button: { text: "Get Adventure Plan", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
        icon: "fas fa-mountain",
        iconBg: "bg-lime-100",
        iconColor: "text-lime-800",
        title: "Adrenaline Shield",
        tags: [{ text: "₹10L Cover", bg: "bg-lime-100", color: "text-lime-800" }],
        starting: "₹799",
        coverage: "₹10,00,000",
        premium: "₹799"
      }
    ],
    keyBenefits: [
      { icon: "fas fa-person-booth", title: "Sport Injury", desc: "Skydiving, rafting, etc. covered." },
      { icon: "fas fa-person-hiking", title: "Adventure Activity", desc: "Skydiving, trekking, water sports, and more." },
{ icon: "fas fa-crutch", title: "Sport Injury", desc: "Covers fractures, sprains, and emergency care." }

    ],
 faq: [{ question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },
      { question: "What qualifies as accident?", answer: "Death by sudden external force." },],
        resources: [{ image: "#", title: "Driver Plan Guide", description: "Coverage for transport workers.", link: "#" },
       {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    },
     {
      image: "https://images.cnbctv18.com/wp-content/uploads/2022/05/life-insurance.jpg",
      title: "Why Family Plans Work",
      description: "Learn the advantages of covering all members together.",
      link: "#"
    }
    ]
  }
};

