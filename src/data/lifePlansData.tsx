import Term from '../../public/images/PlanIcon/term.png';
import Ulip from '../../public/images/PlanIcon/ulip.png';
import Gur from '../../public/images/PlanIcon/gurplan.png';
import Parti from '../../public/images/PlanIcon/parti.png';
import Retire from '../../public/images/PlanIcon/retirement.png';
import Child from '../../public/images/PlanIcon/child.png';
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

export const lifePlansData: Record<string, PlanData> = {
  'term-plan': {
    title: 'Term Plan',
    icon: Term,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Your Family with Affordable Term Insurance',
      subtitle:
        'Secure high life cover at low premiums—peace of mind for life’s uncertainties.',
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
  ulip: {
    title: 'ULIP (Unit Linked Insurance Plan )',
    icon: Ulip,
    subheading: 'Invest confidently in ULIP plans that blend market growth with life protection.',
    hero: {
      title: 'Maximize Your Wealth with ULIPs',
      subtitle: 'Invest & Insure for Smart Growth. Secure Your Future Now!',
      button: { text: 'Get ULIP Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'HDFC Life ULIP Plan',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,500/month*',
        coverage: '₹10 Lakhs – ₹1 Crore',
        details: [
          'Market-linked returns with multiple fund choices',
          'Loyalty additions to boost long-term growth',
          'Partial withdrawals after 5 years',
          'Zero allocation charges on premium top-ups',
          'Tax benefits under Sections 80C & 10(10D)',
        ],
      },
      {
        title: 'Axis Max Life ULIP Plan',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹1,500/month*',
        coverage: '₹5 Lakhs – ₹50 Lakhs',
        details: [
          ' Systematic Transfer Plan (STP) to manage risk',
          'Guaranteed loyalty additions and return boosters',
          'Investment options tailored to risk profiles',
          'Life cover continues even during fund market fluctuations',
          'Option to switch between funds anytime',
        ],
      },
      {
        title: 'ICICI Prudential ULIP Plan',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,000/month*',
        coverage: '₹10 Lakhs – ₹75 Lakhs',
        details: [
          'Smart portfolio strategies with auto rebalancing',
          'Wide range of equity and debt funds',
          'Additional loyalty and wealth boosters',
          'Unlimited free fund switches',
          'Strong digital tools for real-time tracking',
        ],
      },
      {
        title: 'Reliance Nippon Life ULIP Plan',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹1,800/month*',
        coverage: '₹7 Lakhs – ₹60 Lakhs',
        details: [
          'Enhanced fund value through periodic bonuses',
          'Life stage-based investment strategies',
          'Goal-oriented savings for education & retirement',
          'Tax-free returns at maturity',
          'Flexibility to increase cover or switch funds',
        ],
      },
      {
        title: 'IndiaFirst Life ULIP Plan',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹1,200/month*',
        coverage: '₹5 Lakhs – ₹40 Lakhs',
        details: [
          ' Life cover with investment across 7 fund options',
          'Return of mortality charges on maturity',
          'Fund rebalancing based on life stage',
          'Tax savings + flexibility to top-up anytime',
          'Transparent charges with zero policy admin fee',
        ],
      },
      {
        title: 'PNB MetLife ULIP Plan',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹15000/month*',
        coverage: '₹6 Lakhs – ₹50 Lakhs',
        details: [
          ' Tailored investment plans for child, retirement and wealth',
          'Loyalty additions every 5 years',
          'Goal-oriented fund allocation tools',
          'Multiple fund switch options',
          'Low-cost ULIP with high transparency',
        ],
      },
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Dual Benefit', desc: 'ULIPs offer life cover along with investment options in equity, debt, or hybrid funds—helping you grow wealth while staying protected.' },
      { icon: 'fas fa-user-shield', title: 'Long-Term Tax Efficiency', desc: 'Enjoy tax-free maturity under Section 10(10D) and zero LTCG tax, perfect for long-term wealth creation.' },
      { icon: 'fas fa-clock', title: 'Flexibility & Transparency', desc: 'Switch funds, customize premium payments and track your portfolio with full transparency.' },
    ],
    faq: [
      { question: 'What is a ULIP plan and how does it work?', answer: "A ULIP (Unit Linked Insurance Plan) is a dual-benefit financial product that combines life insurance with market-linked investments. A part of your premium goes toward life cover, while the rest is invested in equity, debt, or balanced funds based on your risk appetite. Over time, your investment grows with the market, offering potential for wealth creation along with financial protection." },
      { question: 'What are the key benefits of investing in a ULIP plan?', answer: "ULIPs offer the combined advantage of insurance and investment, tax benefits under Sections 80C and 10(10D), flexible fund-switching options, goal-based savings (like child education or retirement) and long-term wealth creation through market participation. Some plans also provide loyalty additions and return of mortality charges." },
      { question: ' Are ULIP plans suitable for short-term investments?', answer: "ULIP plans are best suited for long-term goals, typically with a minimum lock-in period of 5 years. While you can make partial withdrawals after the lock-in, the true potential of ULIPs is realized over a longer duration as it allows your investments to grow and compound through market cycles." },
      { question: 'Can I switch between funds in a ULIP plan?', answer: "Yes, ULIP plans offer the flexibility to switch between equity, debt and balanced funds based on market conditions or your changing risk appetite. Most insurers allow a certain number of free switches each year, enabling you to optimize your portfolio as needed." },
      { question: 'Are returns from ULIP plans taxable?', answer: "ULIP maturity proceeds are tax-free under Section 10(10D), provided the annual premium does not exceed ₹2.5 lakh (as per current tax laws). Death benefits are also tax-exempt. However, for high-premium ULIPs, returns may be taxable—consult a tax advisor for personalized advice." },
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
  'participating-bonus-plan': {
    title: 'Participating Plans (Bonus Plans)',
    icon: Parti,
    hero: {
      title: 'Invest in protection that grows your wealth.',
      subtitle: 'Ideal for conservative investors seeking guaranteed benefits and stable savings.',
      button: { text: 'Get Bonus Plan Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'HDFC Life',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹5,000/month*',
        coverage: '₹10–50 Lakhs',
        details: [
          'Guaranteed annual bonuses + maturity benefits',
          'Premium waiver on death of parent',
          'Flexible premium payment terms',
          'Enhanced protection with optional riders',
          'Trusted brand with high claim settlement ratio',
        ],
      },
      {
        title: 'Axis Max Life',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹4,500/month*',
        coverage: '₹5–25 Lakhs',
        details: [
          'Guaranteed benefits with annual bonuses',
          'Flexible payout options for education milestones',
          'Tax benefits under Section 80C & 10(10D)',
          'Life cover continues with premium waiver',
          'High policyholder satisfaction rate',
        ],
      },
      {
        title: 'ICICI Prudential',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹5,200/month*',
        coverage: '₹10–40 Lakhs',
        details: [
          'Annual reversionary bonus + final bonus at maturity',
          'Pay premiums for a limited term, enjoy long-term benefits',
          'Enhanced child education and marriage planning support',
          'Waiver of premium on parent’s death',
          'Strong digital claim support system',
        ],
      },
      {
        title: 'Reliance Nippon Life',
        subtitle: '',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹4,000/month*',
        coverage: '₹5–20 Lakhs',
        details: [
          'Steady wealth accumulation with bonus additions',
          'Life cover with automatic premium waiver',
          'Maturity payouts aligned with child’s education needs',
          'Additional riders for accidental and health protection',
          'Simplified claim process',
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
        starting: '₹4,200/month*',
        coverage: '₹7–30 Lakh',
        details: [
          'Assured returns with participating profits',
          'Child-focused benefits with milestone payouts',
          'Multiple policy term & premium options',
          'Waiver of future premiums in case of death',
          'Backed by Bank of Baroda & Union Bank of India',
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
        starting: '₹4,800/month*',
        coverage: '₹8–35 Lakhs',
        details: [
          'Participating plan with annual bonuses',
          'Customizable payment frequency (monthly/year*ly)',
          'Life cover + waiver benefits for uninterrupted protection',
          'Flexible plan terms to align with your child’s age',
          'High solvency and claim settlement track record',
        ],
      },
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Guaranteed Returns', desc: 'Secure your future with steady, guaranteed payouts.' },
      { icon: 'fas fa-user-shield', title: 'Profit Bonuses', desc: 'Earn additional returns through your share of the plan’s profits.' },
      { icon: 'fas fa-clock', title: 'Wealth Growth with Protection ', desc: 'Grow your savings while securing your family’s future.' },
    ],
    faq: [
      { question: 'What does “participating” mean in an insurance policy?', answer: 'A participating insurance policy lets you share in the insurance company’s profits in the form of bonuses or dividends in addition to your guaranteed benefits.' },
      { question: 'Are the bonuses guaranteed every year?', answer: 'No, bonuses in participating plans are not guaranteed annually. They depend on the insurer’s investment performance and surplus for that year. However, once a bonus is declared and added to your policy, it usually becomes guaranteed.' },
      { question: ' What’s the difference between a participating and non-participating plan?', answer: "A participating plan lets you earn bonuses or dividends based on the insurer’s profits, helping your savings grow over time. A non-participating plan offers fixed, guaranteed benefits only, without any bonuses, providing certainty but no profit-sharing." },
      {
        question: 'Is it better than a ULIP or term plan?',
        answer: `Participating Plan: Good for those seeking steady growth with bonuses and life cover in one plan.
        ULIP: Suits those looking for market-linked returns and flexibility, but involves investment risk.
        Term Plan: Best for pure protection at a low cost, without maturity benefits.
        Each serves a different need; choose based on your financial goals and risk appetite.`
      },
      { question: 'Are these policies suitable for retirement or children’s education planning?', answer: "Yes, participating plans can be suitable for both retirement and children’s education planning. They offer guaranteed benefits with potential bonuses, helping your savings grow steadily while providing life cover. This makes them a good option if you prefer stable, long-term growth with protection for future financial goals." },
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
  'child-plan': {
    title: 'Child Plan',
    icon: Child,
    subheading:
      'Invest smartly today to secure every milestone in your child’s journey.',
    hero: {
      title: "Secure Child’s Future with Confidence",
      subtitle: "Build a strong financial foundation for your child’s dreams with guaranteed savings and protection.",
      button: { text: "Get Child Plan Quote", color: "bg-[#F26422]", textColor: "text-white" },
    },
    plans: [
      {
        title: 'HDFC Life',
        subtitle: 'YoungStar Super Premium',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹12,000/year*',
        coverage: '₹10–50 Lakhs',
        details: [
          'Dual benefit: Lump sum + regular income for education milestones',
          'Waiver of future premiums on parent’s death',
          'Multiple fund options with market-linked returns',
          'Partial withdrawals allowed for emergencies',
          'Premium payment flexibility (limited or regular)',
        ],
      },
      {
        title: 'Max Life (Axis)',
        subtitle: 'Shiksha Plus Super',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹10,000/year*',
        coverage: '₹10–60 Lakhs',
        details: [
          'Long-term investment with market-linked growth',
          'Systematic withdrawals for school/college expenses',
          'Comprehensive life cover with premium waiver',
          'Tax savings under Section 80C & 10(10D)',
          'Fund management options with auto-switching',
        ],
      },
      {
        title: 'ICICI Prudential',
        subtitle: 'SmartKid Solution',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹9,500/year*',
        coverage: '₹5–40 Lakhs',
        details: [
          '  Goal-based planning with investment + insurance',
          'Loyalty additions and fund boosters',
          "Income benefit in case of parent's demise",
          'Choice of ULIP or traditional variant',
          'Tax benefits and flexible payout options',
        ],
      },
      {
        title: 'Reliance Nippon Life',
        subtitle: 'Child Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '8,000/year*',
        coverage: '₹5–25 Lakhs',
        details: [
          ' Guaranteed lump sum at maturity',
          'Premium waiver and continued investment on parent’s death',
          'Loyalty additions for long-term policies',
          'Annual bonuses to boost maturity corpus',
          'Life cover plus wealth accumulation',
        ],
      },
      {
        title: 'IndiaFirst Life',
        subtitle: 'Little Champ Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹7,500/year*',
        coverage: '₹3–15 Lakhs',
        details: [
          'Traditional plan with assured returns',
          'Enhanced security with waiver of premium benefit',
          'Policy term aligned with child’s future goals',
          'Option to add accidental & health riders',
          'Tax deductions under Section 80C',
        ],
      },
      {
        title: 'PNB MetLife',
        subtitle: 'Smart Child Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹9,000/year*',
        coverage: '₹10–30 Lakhs',
        details: [
          'ULIP-based growth with fund switch options',
          'Educational milestone payouts',
          'Family protection with waiver of premium',
          'Avail top-up options for higher savings',
          "Child remains financially covered even after parent's demise"
        ],
      },
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Financial Security', desc: 'Lump sum payouts at school and college milestones to keep your child’s dreams on track.' },
      { icon: 'fas fa-user-shield', title: 'Protection Even in Your Absence', desc: 'If you’re no longer around, premiums are waived and your child still receives promised benefits.' },
      { icon: 'fas fa-clock', title: 'Smart Savings with Tax Perks', desc: 'Disciplined savings with tax benefits under Sections 80C and 10(10D).' },
    ],
    faq: [
      { question: 'What is a Child Education Plan and how does it work?', answer: 'A Child Education Plan is an insurance-cum-investment policy that helps secure your child’s education. You pay premiums while your child is the beneficiary. Depending on the plan (traditional or ULIP), your money grows steadily or with the market. On maturity, it funds education, and if you pass away, future premiums are waived, ensuring continued benefits.' },
      { question: 'Why should I invest in a Child Education Plan?', answer: 'It helps you save systematically for your child’s education while providing life cover, ensuring their dreams stay on track even if you’re not around.' },
      {
        question: ' What types of Child Education Plans are available?', answer: `There are mainly two types:
          Traditional Plans – Offer guaranteed, steady returns.
           ULIP Plans – Invest in market-linked funds for potentially higher returns.
          Both help you save for your child’s education while providing life cover.
` },
      {
        question: 'How do I choose the right Child Plan for my needs?', answer: ` Assess your goals (school, college, marriage).
               Check your risk appetite (steady returns vs. market-linked growth).
               Review payout timings to match key milestones.
               Ensure sufficient life cover for protection.
               Compare plans and charges before deciding.
               Choosing the right plan ensures your child’s future stays secure.
              Solis Insurify lets you compare top-rated plans and receive personalized guidance.` },
      {
        question: 'How do I file a claim under a Child Education Plan?', answer: `To file a claim, follow these steps:
             Notify the insurer immediately.
             Submit required documents (claim form, death certificate, policy details, ID proof).
             The insurer will verify and process the claim as per policy terms.
             On approval, the payout or waiver of premiums will be activated for your child’s benefits.

` },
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
  'retirement-plan': {
    title: 'Retirement Plan',
    icon: Retire,
    subheading: 'Enjoy your golden years worry-free with reliable retirement plans backed by India’s leading insurers.',
    hero: {
      title: 'Retire with Confidence',
      subtitle: 'Build a steady income stream for a worry-free retirement.',
      button: { text: 'Get Retirement Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'HDFC Life',
        subtitle: 'Guaranteed Pension Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,000/month*',
        coverage: '₹1 Crore+',
        details: [
          'Guaranteed lifelong income after retirement',
          'Option to receive payouts monthly, quarterly, or annually',
          'Immediate or deferred annuity choices',
          'Return of purchase price option for loved ones',
          'Tax benefits under Section 80CCC',
        ],
      },
      {
        title: 'Axis Max Life',
        subtitle: 'Forever Young Pension Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹1,500/month*',
        coverage: '₹10 Lakhs – ₹1 Cr',
        details: [
          'Flexible vesting age to align with your goals',
          'Guaranteed loyalty additions to boost savings',
          'Choice between single and regular premium',
          'Option to add premium waiver rider',
          'Lifetime annuity with spouse cover',
        ],
      },
      {
        title: 'ICICI Prudential',
        subtitle: 'Guaranteed Pension Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,500/month*',
        coverage: '₹5 Lakhs – ₹2 Cr',
        details: [
          'Assured retirement corpus with guaranteed benefits',
          'Option to receive guaranteed income for life',
          'Choose from immediate or deferred annuity',
          'Return of premium option on death',
          'Tax savings under Section 80CCC and 10(10D)',
        ],
      },
      {
        title: 'Reliance Nippon Life',
        subtitle: 'Smart Pension Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹1,200/month*',
        coverage: '₹5 Lakhs – ₹1 Cr',
        details: [
          'Regular income post-retirement for financial independence',
          'Additional loyalty bonuses every 5 year*s',
          'Premium payment flexibility (limited, regular)',
          'Option to convert savings into annuity',
          'Tax benefits available',
        ],
      },
      {
        title: 'IndiaFirst Life',
        subtitle: 'Guaranteed Retirement Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹1,800/month*',
        coverage: '₹10 Lakhs – ₹1.5 Cr',
        details: [
          'Lifetime income after vesting age',
          'Joint life annuity available for spouse security',
          'High return potential with bonuses',
          'Single or limited pay options',
          'Flexible annuity payout modes',
        ],
      },
      {
        title: 'PNB MetLife',
        subtitle: 'Immediate Annuity Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,000/month*',
        coverage: '₹7.5 Lakhs – ₹1 Cr',
        details: [
          'Immediate lifelong income post-investment',
          'Option for joint life cover',
          'High entry age flexibility up to 75 year*s',
          'Return of purchase price on death',
          'Multiple annuity options to suit goals',
        ],
      },
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Steady Income', desc: 'Ensures regular payouts post-retirement.' },
      { icon: 'fas fa-user-shield', title: 'Financial Independence', desc: 'Live life on your terms without worry.' },
      { icon: 'fas fa-clock', title: 'Peace of Mind ', desc: 'Be prepared for medical and lifestyle needs.' },
    ],
    faq: [
      { question: 'What is a retirement or pension plan and how does it help?', answer: 'A retirement or pension plan helps you save systematically to build a fund for your post-retirement years. It provides regular income after you stop working, ensuring financial independence and helping you manage medical and lifestyle expenses during retirement.' },
      {
        question: 'What are the key advantages of investing in a retirement pension plan?', answer: `The advantages are as follows-
        Regular Income after retirement for daily needs.
        Financial Security during medical or unexpected expenses.
        Peace of Mind knowing your future is financially secure.
        ` },
      { question: ' Who should consider buying a retirement plan?', answer: "Anyone who wants financial independence and a secure lifestyle after retirement, including salaried, self-employed and business owners. Solis Insurify helps people across life stages choose the best retirement plan based on income, age and retirement goals." },
      { question: 'What are some of the best retirement plans in India?', answer: "India offers top retirement plans like LIC Jeevan Akshay VII, HDFC Click 2 Retire, ICICI Guaranteed Pension, SBI Saral Pension and government schemes like NPS and PPF. These plans offer guaranteed or market-linked returns based on your goals. Solis Insurify helps you compare and choose the best fit." },
      { question: 'Why should you choose Solis Insurify to buy your pension plan?', answer: "Solis Insurify makes retirement planning easy. Compare top plans from LIC, HDFC, ICICI and more, use smart tools, get expert guidance and enjoy seamless support—helping you secure financial freedom for tomorrow." },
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
  'guaranteed-plan': {
    title: 'Guaranteed plan',
    icon: Gur,
    subheading: 'Explore top guaranteed plans with fixed returns, life cover and premium waivers—secure your child’s future today.',
    hero: {
      title: 'Guaranteed Returns, Assured Peace of Mind',
      subtitle: 'A risk-free plan that ensures fixed returns and life-long protection.',
      button: { text: 'Get Guaranteed Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'HDFC Life',
        subtitle: 'Sanchay Plus (Guaranteed Maturity Plan)',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,500/month*',
        coverage: '₹10–25 Lakhs',
        details: [
          'Assured returns at maturity, no market risks',
          'Life cover throughout policy term',
          'Premium waiver on death',
          'Flexible payout options (lump sum or income)',
          'Tax benefits under 80C & 10(10D)',
        ],
      },
      {
        title: 'Max Life',
        subtitle: 'Assured Wealth Plan (Axis Max Life)',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,000/month*',
        coverage: '₹10–20 Lakhs',
        details: [
          'Guaranteed lump sum at maturity',
          '100% premium waiver in case of death',
          'Zero-risk investment, ideal for child education',
          'Loyalty additions boost returns',
          'Fixed policy terms for structured planning',
        ],
      },
      {
        title: 'ICICI Prudential',
        subtitle: 'Guaranteed Wealth Protector',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,500/month*',
        coverage: '₹10–30 Lakhs',
        details: [
          '  Dual benefits: guaranteed maturity + life cover',
          'Protection continues even if premiums stop due to death',
          'Tax-free returns on maturity',
          'Option to add riders (accident/death)',
          'Transparent return structure',
        ],
      },
      {
        title: 'Reliance Nippon Life',
        subtitle: 'Guaranteed Money Back Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹1,800/month*',
        coverage: '₹5–15 Lakhs',
        details: [
          'Regular income through guaranteed money-back payouts',
          'Life cover for full term',
          'Premium waiver ensures continuity',
          'Good option for milestone-based payouts',
          'Simple & low-risk plan',
        ],
      },
      {
        title: 'IndiaFirst Life',
        subtitle: 'Guaranteed Benefit Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,200/month*',
        coverage: '₹10–20 Lakhs',
        details: [
          '   Fixed returns with no market dependency',
          'Full premium waiver benefit',
          'Flexible policy and premium terms',
          'Covers education, marriage & more',
          'Designed for secure future planning',
        ],
      },
      {
        title: 'PNB MetLife',
        subtitle: 'Guaranteed Future Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2,000/month*',
        coverage: '₹7–20 Lakhs',
        details: [
          'Guaranteed benefits on maturity',
          'Premium waiver on death ensures child’s future',
          'Regular income or lump sum payout options',
          'Term flexibility to align with child’s age',
          'Strong claim settlement record',
        ],
      },
    ],
    keyBenefits: [
      { icon: 'fas fa-shield-alt', title: 'Assured Returns', desc: 'Fixed, risk-free returns from day one.' },
      { icon: 'fas fa-user-shield', title: 'Life Cover ', desc: 'Protects your family financially.' },
      { icon: 'fas fa-clock', title: 'Extra Income', desc: 'Earn bonuses or loyalty additions.' },
    ],
    faq: [
      { question: 'Who should consider buying a Guaranteed Plan?', answer: 'Anyone seeking risk-free, fixed returns with life cover should consider a Guaranteed Plan. It’s ideal for those who prefer stable, predictable growth and financial security for their family.' },
      { question: 'How is the maturity benefit calculated in a Guaranteed Plan?', answer: 'The maturity benefit in a Guaranteed Plan includes your guaranteed sum assured plus any guaranteed additions or bonuses, depending on the plan. This amount is fixed and known at the time of purchase, ensuring you know exactly what you will receive at maturity.' },
      { question: 'Are there any tax benefits associated with Guaranteed Plans?', answer: "Yes, premiums paid qualify for tax benefits under Section 80C and maturity proceeds may be tax-free under Section 10(10D), subject to prevailing tax laws." },
      { question: 'What happens if I stop paying premiums?', answer: "If you stop paying premiums, the plan may lapse or convert to a paid-up policy with reduced benefits, depending on how long you’ve paid premiums. You may also have the option to revive the policy within a specific period as per policy terms." },
      { question: 'Can I take a loan against my Guaranteed Plan?', answer: " Yes, most Guaranteed Plans allow you to take a loan against your policy’s surrender value after a minimum premium payment period, helping you access funds when needed while keeping your plan active." },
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
