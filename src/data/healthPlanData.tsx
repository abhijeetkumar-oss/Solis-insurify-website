import Term from '../../public/images/PlanIcon/term.png';
import Ulip from '../../public/images/PlanIcon/ulip.png';
import type { StaticImageData } from 'next/image';
import Cashless from '../../public/images/Health Insurance/Health – New Business/Cashless-Access.png';
import Tax from '../../public/images/Health Insurance/Health – New Business/Tax-Saving.png';
import Coverage from '../../public/images/Health Insurance/Health – New Business/Wide-Coverage.png';
import Better from '../../public/images/Health Insurance/Health – Port Business/Better-Coverage.png';
import Support from '../../public/images/Health Insurance/Health – Port Business/Expert-Support.png';
import Porting from '../../public/images/Health Insurance/Health – Port Business/Seamless-Porting.png';

export interface Plan {
  title: string;
  icon: string;                    // "Aditya" or "fas fa-star"
  iconBg: string;
  iconColor: string;
  tags: { text: string; bg: string; color: string }[];
  starting: string;
  coverage: string;
  premium?: string;
  details: string[];
  subtitle?: string;
}

export interface KeyBenefit { title: string; desc: string; image?: StaticImageData; }
export interface FaqItem { question: string; answer: string }
export interface Resource { image: string; title: string; description: string; link: string }
export interface HeroData { title: string; subtitle: string; button: { text: string; color: string; textColor: string } }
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

const healthPlansData: Record<string, PlanData> = {
  'new-business': {
    title: 'Health – New Business',
    icon: Ulip,
    description:
      'Get comprehensive health insurance for hospital bills, cashless treatment and peace of mind for your family',
    hero: {
      title: 'Protect Your Health with the Right Cover',
      subtitle:
        'Get comprehensive health insurance for hospital bills, cashless treatment and peace of mind for your family',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    subheading:
      'Your search for the perfect health plan ends here—affordable premiums, wide coverage and zero stress',
    plans: [
      {
        title: 'ManipalCigna',
        subtitle: 'ProHealth Prime Advantage',
        icon: 'Manipal',                 // <-- this triggers the Aditya PNG in PlansSection
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '₹10–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: 'Cashless', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹14,915/year*',
        coverage: '₹5 Lakhs-1 Crores',
        details: [
          'Comprehensive cover with no room rent limit',
          'Unlimited reinstatement of sum insured',
          'Annual health check-ups from day 1',
          'Coverage for mental illness and OPD treatments',
          'Optional global coverage add-on',
        ],
      },
      {
        title: 'Niva Bupa',
        subtitle: 'ReAssure 2.0 Plan',
        icon: 'Niva',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '₹5–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: 'Cashless', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹6,600/year*',
        coverage: '₹5 Lakhs-1 Crores',
        details: [
          'ReAssure benefit: unlimited cover reuse for future claims',
          'Lock your entry age premium for life',
          'Health check-ups every policy year',
          'Coverage for modern treatments and day care procedures',
          'No-claim bonus up to 200%',
        ],
      },
      {
        title: 'Reliance General ',
        subtitle: 'Health Infinity Plan',
        icon: 'Relience',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '₹3–30 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: 'Cashless', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹7,472/year*',
        coverage: '₹3 Lakhs–5 Crores',
        details: [
          'Unlimited sum insured restoration',
          'Wellness rewards and fitness-based discounts',
          'Maternity and newborn cover included',
          'No room rent capping, private room covered',
          'Pre- and post-hospitalization up to 90/180 days',
        ],
      },
      {
        title: 'Care Health',
        subtitle: 'Care Supreme Plan',
        icon: 'Care',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '₹5–40 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: 'Cashless', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹7,800/year*',
        coverage: '₹5 Lakhs– 1 Crore ',
        details: [
          'No claim-based loading, even after multiple claims',
          'Free annual health check-up',
          'Advanced treatments like robotic surgery covered',
          'Earn wellness points for healthy habits',
          'Unlimited automatic recharge of sum insured',
        ],
      },
      {
        title: 'Aditya Birla',
        subtitle: 'Activ Health Platinum Enhanced Plan',
        icon: 'Aditya',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: 'Cashless', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹8,215/year*',
        coverage: '₹2 Lakhs–2 Crores',
        details: [
          'Chronic care management with day 1 cover',
          '150% booster on sum insured for claim-free years',
          'Earn HealthReturns™ for fitness activities',
          'Optional critical illness and wellness coaching riders',
          'Organ donor expenses covered',
        ],
      },
    ],
    keyBenefits: [
      { image: Coverage, title: 'Wide Coverage', desc: 'Hospitalisation, pre/post-treatment and more.' },
      { image: Cashless, title: 'Cashless Access', desc: '10,000+ hospitals across India.' },
      { image: Tax, title: 'Tax Savings', desc: 'Save up to ₹50,000+₹20,000 under Section 80D.' },
    ],
    faq: [
      { question: 'What is health insurance and why do I need it?', answer: 'Health insurance covers medical and hospital expenses, protecting you from high healthcare costs. It ensures cashless treatment and financial security for your family during medical emergencies.' },
      { question: 'Who can be covered under a health insurance policy?', answer: 'You can cover yourself, your spouse, children and parents under a health insurance policy, ensuring protection for the entire family.' },
      { question: 'What is a cashless hospital network?', answer: 'It’s a network of hospitals where you can get treatment without paying upfront, as the insurer settles the bills directly with the hospital.' },
      { question: 'Are pre-existing diseases covered?', answer: 'Yes, but pre-existing diseases are covered after a waiting period, typically 2–4 years, depending on the policy.' },
      { question: 'Can I buy health insurance online?', answer: 'Yes, you can easily compare, choose and buy health insurance online with instant policy issuance.' },
      { question: 'Do I get tax benefits on health insurance?', answer: 'Yes, you get tax benefits under Section 80D on premiums paid for yourself and your family.' },
    ],
    resources: [
      { image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop', title: 'Choosing the Right Health Plan', description: 'Learn how to compare and pick the best health coverage.', link: '#' },
      { image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop', title: 'Cashless Hospital Networks Explained', description: 'Understand how cashless health insurance works.', link: '#' },
      { image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop', title: 'Tax Benefits of Health Insurance', description: 'Save on taxes while protecting your health.', link: '#' },
    ],
  },

  'port-business': {
    title: 'Health – Port Business',
    icon: Term,
    description:
      'Port to a better health insurance plan seamlessly while retaining your waiting period and coverage benefits',
    hero: {
      title: 'Switch Your Health Insurance, Keep Your Benefits',
      subtitle:
        'Port to a better plan seamlessly while retaining your waiting period and coverage benefits',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    subheading:
      'Switch smartly with Solis Insurify, explore port-ready plans that offer greater value and complete protection',
 plans: [
  {
    title: 'ManipalCigna',
    subtitle: 'ProHealth Protect',
    icon: 'Manipal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Port-ready', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: ' ₹12,010/year*',
    coverage: '₹2.50–50 Lakhs',
    details: [
      'Comprehensive hospitalization coverage including daycare procedures',
      'Free annual health check-up for all insured members',
      'Worldwide emergency cover',
      'Unlimited restoration of sum insured',
      'Cashless network across 7500+ hospitals',
    ],
  },
  {
    title: 'Niva Bupa',
    subtitle: 'ReAssure 2.0 Plan',
    icon: 'Niva',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹10–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Port-ready', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹10,000/year*',
    coverage: '₹5 Lakhs- ₹1 crore',
    details: [
      'Unlimited reinstatement of sum insured post every claim',
      'No capping on room rent or disease-specific limits',
      'Health coach & wellness rewards',
      'Pre- and post-hospitalization coverage up to 60 & 180 days',
      'Lifetime renewability with no claim-based loading',
    ],
  },
  {
    title: 'Reliance General Health',
    subtitle: 'Care Plus Plan',
    icon: 'Relience',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹3–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Port-ready', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: ' ₹3,000/year*',
    coverage: '₹3–100 Lakhs ',
    details: [
      'Quick policy issuance with minimal paperwork',
      'OPD consultations and diagnostics included',
      'Ambulance and domiciliary treatment coverage',
      'No sub-limits on common treatments',
      'Wide cashless network with 8600+ hospitals',
    ],
  },
  {
    title: 'Care Health Insurance',
    subtitle: 'Care Supreme Plan',
    icon: 'Care',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Port-ready', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: ' ₹7,380/year*',
    coverage: '₹5 Lakhs–1 Crores ',
    details: [
      'No sub-limits on ICU or disease-specific treatments',
      'Multiple wellness benefits and annual health check-ups',
      '100% sum insured restoration',
      'Coverage for mental illness and advanced treatments',
      'Smooth portability process with 100% claim support',
    ],
  },
  {
    title: 'Aditya Birla Health',
    subtitle: 'Activ Fit Plan',
    icon: 'Aditya',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Port-ready', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹6,863/year*',
    coverage: '₹5 Lakhs–1 Crores ',
    details: [
      'Tailored for young and active individuals',
      'Up to 100% HealthReturns (cashback) for staying fit',
      'OPD and mental wellness cover',
      'Day 1 coverage for chronic conditions',
      'Seamless digital claims and health tracking app',
    ],
  },
],

    keyBenefits: [
      { image: Porting, title: 'Seamless Porting', desc: 'Switch easily without losing waiting period benefits.' },
      { image: Better, title: 'Better Coverage', desc: 'Get a higher sum insured and extra benefits.' },
      { image: Support, title: 'Flexibility & Choice', desc: 'Freedom to move to an insurer that better suits your healthcare and service needs.' },
    ],
    faq: [],
    resources: [],
  },
};

export default healthPlansData;
