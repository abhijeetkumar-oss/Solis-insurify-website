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

export const travelPlansData: Record<string, PlanData> = {
  'domestic-travel-insurance': {
    title: 'Domestic Travel Insurance',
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
