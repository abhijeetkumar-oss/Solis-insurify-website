import Term from '../../PlanIcon/term.png';
import Ulip from '../../PlanIcon/ulip.png';
import Gur from '../../PlanIcon/gurplan.png';
import Parti from '../../PlanIcon/parti.png';
import Retire from '../../PlanIcon/retirement.png';
import Child from '../../PlanIcon/child.png';


export const plansData = {
  terminsurance: {
    title: 'Term Insurance',
    icon: Term,
    subheading: 'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: "Secure Their Tomorrow, Today",
      subtitle: "Affordable life cover that protects your family’s future with a tax-free lump sum.",
      button: { text: "Get Term Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
plans: [
  {
    title: "HDFC Life",
    subtitle:"Click 2 Protect Super",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹450/month*",
    coverage: "₹1 Crore",
    details: [
      "Coverage up to ₹1 Cr with flexible payout options",
      "Premium waiver on critical illness or accidental disability",
      "Life Stage Protection to increase cover as responsibilities grow",
      "Option to add riders for enhanced protection",
      "Trusted claim settlement and digital servicing"
    ]
  },
   {
    title: "Axis Max Life",
    subtitle:"Smart Secure Plus",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹520/month*",
    coverage: "₹1 Cr",
    details: [
      "Dual death benefit options (lump sum or monthly income)",
      "Terminal illness cover included at no extra cost",
      "Premium back option available",
      "Add-on coverage for accidental death and critical illness",
      "99.35%* claim settlement ratio"
    ]
  },
   {
    title: "ICICI Prudential",
    subtitle:"iProtect Smart",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹490/month*",
    coverage: "₹1 Cr",
    details: [
      "All-in-one plan covering death, disease & disability",
      "Accelerated payout on terminal illness",
      "Option to cover spouse in the same plan",
      "Waiver of premium on permanent disability",
      "Covers COVID-19 claims with ease"
    ]
  },
  {
    title: "Reliance Nippon Life",
    subtitle:"Digi-Term Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: " ₹460/month*",
    coverage: "₹1 cr",
    premium: "₹999",
    details: [
      "Affordable premiums with high cover options",
      "Covers up to 75 years of age",
      "Family income benefit in case of claim",
      "Customizable plan duration and payout",
      "Quick online issuance"
    ]
  },
   {
    title: "IndiaFirst Life",
    subtitle:"Digi-Term Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹430/month*",
    coverage: "₹1 cr",
    details: [
      "Full-term coverage up to age 70",
      "Option to receive benefits as lump sum or income",
      "Accidental death rider available",
      "Hassle-free digital documentation",
      "Backed by Bank of Baroda group trust"
    ]
  },
   {
    title: "PNB MetLife",
    subtitle:"Mera Term Plan Plus",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: " ₹470/month*",
    coverage: "₹1 cr",
    details: [
      "Affordable premiums with high cover options",
      "Covers up to 75 years of age",
      "Family income benefit in case of claim",
      "Customizable plan duration and payout",
      "Quick online issuance",
      "Premiums are indicative for a 30-year-old healthy non-smoker male with ₹1 Cr cover for 30 years. Actual premiums may vary."
    ]
  }
],


    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "Extensive Network", desc: "Access 10,000+ hospitals and clinics across India for quality care, anytime, anywhere." },
      { icon: "fas fa-user-shield", title: "Preventive Care", desc: "Get 100% cover on check-ups, screenings & vaccines—because early detection saves lives." },
      { icon: "fas fa-clock", title: "Digital Health", desc: "Stay in control 24/7 with virtual consultations and a smart health app." }
    ],
     faq: [
      { question: "What is a term insurance plan and how does it work?", answer: "A term insurance plan is a pure life insurance policy that provides coverage for a specific period—typically 10, 20, or 30 year*s. If the policyholder passes away during this term, the nominee receives a tax-free lump sum payout to help manage expenses, pay off debts, and maintain financial stability. If the policyholder survives the term, no benefit is paid unless the “return of premium” option is selected." },
      { question: "Why do term insurance premiums increase with age?", answer: "Term insurance premiums rise with age because the risk of mortality increases over time. Older individuals are more likely to develop health issues or face life-threatening conditions, making them higher-risk applicants. Additionally, insurers may require medical tests, and premiums are adjusted accordingly. Buying a policy early helps lock in lower premiums for the entire term." },
       { question: "What are the main benefits of buying a term insurance plan?", answer: "Term insurance offers high coverage at low premiums, making it a cost-effective way to secure your family’s future. It provides a lump sum payout in the event of your death, helps repay loans, covers children’s education and marriage, and supports dependent family members. It also offers tax benefits under Sections 80C and 10(10D) of the Income Tax Act." },
      { question: "Who should consider buying a term insurance plan?", answer: "Anyone with financial dependents should consider term insurance. Whether you're a young professional, married individual, parent, home loan borrower, or the sole breadwinner, a term plan ensures your family remains financially secure in your absence. It's especially beneficial if you're self-employed or supporting aging parents or children." },
       { question: "How can I buy a term insurance plan online with Solis Insurify?", answer: "Buying a term plan with Solis Insurify is simple and fully digital. Just visit the website, enter your details, compare plans from top insurers, and select the best fit. Upload required documents, make a secure payment, and receive your e-policy instantly. The platform also helps with rider options and expert guidance for claims and plan selection." },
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
    subheading: "Invest in ULIPs that balance protection and growth, carefully chosen by Solis Insurify.",
    icon: Ulip,
    description: 'ULIP combines insurance and investment in one plan.',
    hero: {
      title: "Invest Intelligently. Insure Completely.",
      subtitle: "Invest smartly with ULIP plans that offer life insurance and market-linked returns, handpicked from India’s top insurers.",
      button: { text: "Get ULIP Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
   plans: [
  {
    title: "HDFC Life ULIP Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹2,500/month*",
    coverage: "₹10 Lakhs – ₹1 Crore",
    details: [
      "Market-linked returns with multiple fund choices",
      "Loyalty additions to boost long-term growth",
      "Partial withdrawals after 5 years",
      "Zero allocation charges on premium top-ups",
      "Tax benefits under Sections 80C & 10(10D)"
    ]
  },
   {
    title: "Axis Max Life ULIP Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹1,500/month*",
    coverage: "₹5 Lakhs – ₹50 Lakhs",
    details: [
      "Systematic Transfer Plan (STP) to manage risk",
      "Guaranteed loyalty additions and return boosters",
      "Investment options tailored to risk profiles",
      "Life cover continues even during fund market fluctuations",
      "Option to switch between funds anytime"
    ]
  },
   {
    title: "ICICI Prudential ULIP Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹2,000/month*",
    coverage: "₹10 Lakhs – ₹75 Lakhs",
    details: [
      "Smart portfolio strategies with auto rebalancing",
      "Wide range of equity and debt funds",
      "Additional loyalty and wealth boosters",
      "Unlimited free fund switches",
      "Strong digital tools for real-time tracking"
    ]
  },
  {
    title: "Reliance Nippon Life ULIP Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹1800/month*",
    coverage: "₹7 Lakhs – ₹60 Lakhs",
    details: [
      "Enhanced fund value through periodic bonuses",
      "Life stage-based investment strategies",
      "Goal-oriented savings for education & retirement",
      "Tax-free returns at maturity",
      "Flexibility to increase cover or switch funds"
    ]
  },
   {
    title: "IndiaFirst Ulip Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹1,200/month*",
    coverage: "₹5 Lakhs – ₹40 Lakhs",
    details: [
      "Life cover with investment across 7 fund options",
      "Return of mortality charges on maturity",
      "Fund rebalancing based on life stage",
      "Tax savings + flexibility to top-up anytime",
      "Transparent charges with zero policy admin fee"
    ]
  },
   {
    title: "PNB MetLife ULIP Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹1,500/month*",
    coverage: "6 Lakhs – ₹50 Lakhs",
    details: [
      "Tailored investment plans for child, retirement, and wealth",
      "Loyalty additions every 5 years",
      "Goal-oriented fund allocation tools",
      "Multiple fund switch options",
      "Low-cost ULIP with high transparency",
    ]
  }
],
    keyBenefits: [
      { icon: "fas fa-chart-line", title: " Dual Benefits", desc: "ULIPs offer life cover along with investment options in equity, debt, or hybrid funds—helping you grow wealth while staying protected." },
      { icon: "fas fa-exchange-alt", title: "Long-Term Tax Efficiency", desc: "ULIPs offer tax-free maturity under Section 10(10D) and zero LTCG tax, making them ideal for long-term wealth creation." },
      { icon: "fas fa-lock", title: "Flexibility & Transparency", desc: "Easily switch between funds, choose premium payment terms, and monitor your portfolio with complete transparency." }
    ],
    faq: [
      { question: "What is a ULIP plan and how does it work?", answer: "A ULIP (Unit Linked Insurance Plan) is a dual-benefit financial product that combines life insurance with market-linked investments. A part of your premium goes toward life cover, while the rest is invested in equity, debt, or balanced funds based on your risk appetite. Over time, your investment grows with the market, offering potential for wealth creation along with financial protection." },
      { question: "What are the key benefits of investing in a ULIP plan?", answer: "ULIPs offer the combined advantage of insurance and investment, tax benefits under Sections 80C and 10(10D), flexible fund-switching options, goal-based savings (like child education or retirement), and long-term wealth creation through market participation. Some plans also provide loyalty additions and return of mortality charges." },
       { question: "Are ULIP plans suitable for short-term investments?", answer: "ULIP plans are best suited for long-term goals, typically with a minimum lock-in period of 5 years. While you can make partial withdrawals after the lock-in, the true potential of ULIPs is realized over a longer duration as it allows your investments to grow and compound through market cycles." },
      { question: "Can I switch between funds in a ULIP plan?", answer: "Yes, ULIP plans offer the flexibility to switch between equity, debt, and balanced funds based on market conditions or your changing risk appetite. Most insurers allow a certain number of free switches each year, enabling you to optimize your portfolio as needed." },
       { question: " Are returns from ULIP plans taxable?", answer: "ULIP maturity proceeds are tax-free under Section 10(10D), provided the annual premium does not exceed ₹2.5 lakh (as per current tax laws). Death benefits are also tax-exempt. However, for high-premium ULIPs, returns may be taxable—consult a tax advisor for personalized advice." },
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
      },
     
    ],
  },
  participating: {
    title: 'Participating Plans (Bonus Plans)',
    subheading: "Secure your child’s future with trusted names and guaranteed growth.",
    icon: Parti,
    description: 'Participating plans offer bonuses and guaranteed returns.',
    hero: {
      title: "Invest in protection that grows your wealth.",
      subtitle: "Ideal for conservative investors seeking guaranteed benefits and stable savings.",
      button: { text: "Get Bonus Plan Quote", color: "bg-[#F26422]", textColor: "text-white" }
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
    starting: "₹5,000/month",
    coverage: "₹10–50 Lakhs",
    details: [
      "Guaranteed annual bonuses + maturity benefits",
      "Premium waiver on death of parent",
      "Flexible premium payment terms",
      "Enhanced protection with optional riders",
      "Trusted brand with high claim settlement ratio"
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
    starting: "₹4,500/month",
    coverage: "₹5–25 Lakhs",
    details: [
      "Guaranteed benefits with annual bonuses",
      "Flexible payout options for education milestones",
      "Tax benefits under Section 80C & 10(10D)",
      "Life cover continues with premium waiver",
      "High policyholder satisfaction rate"
    ]
  },
   {
    title: "ICICI Prudential",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹5,200/month*",
    coverage: " ₹10–40 Lakhs",
    details: [
      "Annual reversionary bonus + final bonus at maturity",
      "Pay premiums for a limited term, enjoy long-term benefits",
      "Enhanced child education and marriage planning support",
      "Waiver of premium on parent’s death",
      "Strong digital claim support system"
    ]
  },
  {
    title: "Reliance Nippon Life ULIP Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹1800/month*",
    coverage: "₹7 Lakhs – ₹60 Lakhs",
    details: [
      "Enhanced fund value through periodic bonuses",
      "Life stage-based investment strategies",
      "Goal-oriented savings for education & retirement",
      "Tax-free returns at maturity",
      "Flexibility to increase cover or switch funds"
    ]
  },
   {
    title: "IndiaFirst Ulip Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹1,200/month*",
    coverage: "₹5 Lakhs – ₹40 Lakhs",
    details: [
      "Life cover with investment across 7 fund options",
      "Return of mortality charges on maturity",
      "Fund rebalancing based on life stage",
      "Tax savings + flexibility to top-up anytime",
      "Transparent charges with zero policy admin fee"
    ]
  },
   {
    title: "PNB MetLife ULIP Plan",
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    tags: [
      { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
    ],
    starting: "₹1,500/month*",
    coverage: "6 Lakhs – ₹50 Lakhs",
    details: [
      "Tailored investment plans for child, retirement, and wealth",
      "Loyalty additions every 5 years",
      "Goal-oriented fund allocation tools",
      "Multiple fund switch options",
      "Low-cost ULIP with high transparency",
    ]
  }
],
    keyBenefits: [
      { icon: "fas fa-gift", title: "Bonus Income", desc: "Earn yearly bonuses that increase your policy value and boost maturity or death benefits." },
      { icon: "fas fa-shield-alt", title: "Life Cover + Savings", desc: "Get insurance protection and savings in one plan for financial security and future goals." },
      { icon: "fas fa-users", title: "Guaranteed & Low-Risk", desc: "Enjoy guaranteed returns with low risk perfect for long-term, stable financial growth." }
    ],
      faq: [
      { question: "What does “participating” mean in an insurance policy?", answer: "insurance policy refers to a life insurance plan where the policyholder is entitled to receive a share of the insurance company’s profits. These profits are distributed in the form of bonuses, which may be added to the policy's sum assured or paid out at maturity. Essentially, the insurer uses premiums from participating policies to invest in various assets, and a portion of the resulting surplus is shared with policyholders, thus offering additional returns over and above the guaranteed benefits." },
      { question: "Are the bonuses guaranteed every year?", answer: "No, bonuses in participating plans are not guaranteed annually. They are declared by the insurance company based on its financial performance, investment returns, and actuarial surplus for a given year. While the company may have a consistent history of declaring bonuses, the amount and frequency depend on various economic and business factors. However, once a bonus is declared and added to your policy (especially in the case of reversionary bonuses), it becomes a part of the guaranteed benefit and cannot be taken back." },
       { question: "What’s the difference between a participating and non-participating plan?", answer: "The key difference lies in profit sharing. A participating plan allows the policyholder to receive bonuses based on the insurer’s profit, making it a with-profits policy. On the other hand, a non-participating plan does not offer any such bonuses or dividends. It provides only the guaranteed benefits as specified in the policy document. Participating plans may have slightly higher premiums due to the profit-sharing component but offer long-term value and upside through accumulated bonuses." },
      { question: " Is it better than a ULIP or term plan?", answer: "Participating plans, ULIPs, and term plans serve different financial needs, so depends on your goals. A participating plan is ideal for those looking for stable, low-risk returns along with life cover and gradual wealth accumulation. ULIPs (Unit Linked Insurance Plans) are market-linked and suitable for individuals comfortable with investment risk. Term insurance, however, is a pure protection plan with no maturity benefit but offers high coverage at low premiums. If you're seeking guaranteed returns and bonus income without market exposure, a participating plan may be the most suitable option." },
       { question: "Are these policies suitable for retirement or children’s education planning?", answer: "Yes, participating insurance plans are well-suited for long-term financial goals like retirement planning or funding your child’s education. Their structure allows you to build a corpus over time through guaranteed benefits and accumulated bonuses. Since they are low-risk and offer disciplined savings along with life protection, they provide peace of mind and financial security for future milestones. Many people choose such plans to ensure a lump sum payout or a guaranteed income stream when they need it the most." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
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
      },
     
    ],
  }
};