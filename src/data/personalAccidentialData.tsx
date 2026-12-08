import IndividualInsurance from '../../public/images/Individual-Insurance.png';
import Family from '../../public/images/Family-Insurance.png';
import Student from '../../public/images/Student-Insurance.png';
import Employee from '../../public/images/Employee-Insurance.png';
import Drive from '../../public/images/Drive-&-Conductor-Insurance.png';
import Passenger from '../../public/images/Passenger-Insurance.png';
import Accident from '../../public/images/Accidental-Death-Cover.png';
import ptd from '../../public/images/Permanent-Total-Disability-(PTD)-Cover.png';
import ppd from '../../public/images/Permanent-Partial-Disability-(PPD)-Cover.png';
import ttd from '../../public/images/Temporary-Total-Disability-(TTD)-Cover.png';
import children from '../../public/images/Children-Policy.png';
import senior from '../../public/images/Senior-Citizen-Cover.png';
import Traffic from '../../public/images/Traffic-&-Travel.png';
import adventure from '../../public/images/Adventure-Sports-Cover.png'

import type { StaticImageData } from 'next/image';

//keybenifts icons
import Financial from '../../public/images/Personal Accidental Insurance/Individual Insurance/Financial-Security.png';
import Disability from '../../public/images/Personal Accidental Insurance/Individual Insurance/Disability-Coverage.png';
import AddBen from '../../public/images/Personal Accidental Insurance/Individual Insurance/Additional-Benefits.png';

import FamilyCoverage from '../../public/images/Personal Accidental Insurance/Family Insurance/Family-Coverage.png';
import Support from '../../public/images/Personal Accidental Insurance/Family Insurance/Financial-Support.png';
import Global from '../../public/images/Personal Accidental Insurance/Family Insurance/Global-Protection.png';

import Clock from '../../public/images/Personal Accidental Insurance/Student Insurance/Round-the-Clock-Protection.png';
import Emergency from '../../public/images/Personal Accidental Insurance/Student Insurance/Emergency-Support.png';
import FamilyScurity from '../../public/images/Personal Accidental Insurance/Student Insurance/Family-Security.png';

import Employeecoverage from '../../public/images/Personal Accidental Insurance/Employee Insurance/Comprehensive Coverage.png';
import EmployeeProd from '../../public/images/Personal Accidental Insurance/Employee Insurance/Increased-Productivity.png';
import EmployeeCost from '../../public/images/Personal Accidental Insurance/Employee Insurance/Cost-Effective.png';

import DriverCoverage from '../../public/images/Personal Accidental Insurance/Driver & Conductor Policy/Comprehensive Coverage.png';
import DriverScurity from '../../public/images/Personal Accidental Insurance/Driver & Conductor Policy/Financial-Security.png';
import DriverPeace from '../../public/images/Personal Accidental Insurance/Driver & Conductor Policy/Peace-of-Mind.png';

import PassengerProtection from '../../public/images/Personal Accidental Insurance/Passenger Insurance/Passenger-Protection.png';
import PassengerClaims from '../../public/images/Personal Accidental Insurance/Passenger Insurance/Quick-Claims.png';
import PassengerBudget from '../../public/images/Personal Accidental Insurance/Passenger Insurance/Budget-Friendly.png';

import TrafficAccident from '../../public/images/Personal Accidental Insurance/TrafficTravel Insurance/Accident-Coverage.png';
import TrafficProtection from '../../public/images/Personal Accidental Insurance/TrafficTravel Insurance/Worldwide-Protection.png';
import TrafficSupport from '../../public/images/Personal Accidental Insurance/TrafficTravel Insurance/Financial-Support.png';

import Lump from '../../public/images/Personal Accidental Insurance/Accidental Death Cover/Lump-Sum-Payout.png';
import Affordable from '../../public/images/Personal Accidental Insurance/Accidental Death Cover/Affordable.png';
import AccFinance from '../../public/images/Personal Accidental Insurance/Accidental Death Cover/Financial.png';

import Lifetime from '../../public/images/Personal Accidental Insurance/Permanent Total Disability (PTD) Cover/Lifetime-Financial-Support.png';
import PtdCoverage from '../../public/images/Personal Accidental Insurance/Permanent Total Disability (PTD) Cover/Comprehensive Coverage.png';
import PtdHike from '../../public/images/Personal Accidental Insurance/Permanent Total Disability (PTD) Cover/No-Premium-Hike.png';

import PpdSupport from '../../public/images/Personal Accidental Insurance/Permanent Partial Disability (PPD) Cover/Long-Term-Financial-Support.png';
import PpdCoverage from '../../public/images/Personal Accidental Insurance/Permanent Partial Disability (PPD) Cover/Comprehensive Coverage.png';
import PpdIncome from '../../public/images/Personal Accidental Insurance/Permanent Partial Disability (PPD) Cover/Income-Replacement.png'; 

import TtdReplace from '../../public/images/Personal Accidental Insurance/Temporary Total Disability (TTD) Cover/Income-Replacement.png';
import TtdCoverage from '../../public/images/Personal Accidental Insurance/Temporary Total Disability (TTD) Cover/Expense-Coverage.png';
import TtdPeace from '../../public/images/Personal Accidental Insurance/Temporary Total Disability (TTD) Cover/Peace-of-Mind.png';

import ChildrenInjury from '../../public/images/Personal Accidental Insurance/Children’s Policy/Accidental Injury Coverage.png';
import ChildrenMedical from '../../public/images/Personal Accidental Insurance/Children’s Policy/Hospitalization-and-Medical-Expenses.png';
import ChildrenSupport from '../../public/images/Personal Accidental Insurance/Children’s Policy/Support-and-Assistance.png';

import SeniorProtection from '../../public/images/Personal Accidental Insurance/Senior Citizen Cover/Financial Protection.png';
import SeniorMedical from '../../public/images/Personal Accidental Insurance/Senior Citizen Cover/Emergency-Medical-Coverage.png';
import SeniorPeace from '../../public/images/Personal Accidental Insurance/Senior Citizen Cover/Peace-of-Mind.png';

import AdventureProtection from '../../public/images/Personal Accidental Insurance/Adventure Sports Cover/Accident-Protection.png';
import AdventureMedical from '../../public/images/Personal Accidental Insurance/Adventure Sports Cover/Medical-Assistance.png';
import AdventureGlobal from '../../public/images/Personal Accidental Insurance/Adventure Sports Cover/Global-Coverage.png';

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
type KeyBenefit = {  image?: StaticImageData; title: string; desc: string };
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

export const personalAccidentialPlan: Record<string, PlanData> = {
  'individual-insurance': {
    title: 'Individual Insurance',
    icon: IndividualInsurance,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Yourself with Comprehensive Individual Accident Insurance',
      subtitle:
        'Comprehensive protection that’s as unique as you are',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'IFFCO Tokio',
        subtitle: 'Personal Accident Insurance Policy',
        icon: 'Iffcotokio',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹500/year*',
        coverage: '₹5–25 Lakhs',
        details: [
          'Covers accidental death, permanent total/partial disability',
          'Education grant for dependent children',
          'No pre-medical check-up required',
          'Add-on options for ambulance charges & medical expenses',
          'Worldwide coverage for accidents',
        ],
      },
      {
        title: 'New India Assurance',
        subtitle: 'Personal Accident Policy (Individual)',
        icon: 'NewIndia',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹400/year*',
        coverage: '₹2–20 Lakhs',
        details: [
          'Lump sum benefit for accidental death & disability',
          'Optional cover for temporary total disablement',
          'Affordable premiums with wide age eligibility',
          'Coverage for repatriation of remains',
          'Renewable up to age 70',
        ],
      },
      {
        title: 'United India Insurance ',
        subtitle: ' Personal Accident Individual Policy',
        icon: 'United',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹450/year*',
        coverage: '₹2-50 Lakhs',
        details: [
          'Covers death, permanent and temporary disabilities',
          '24/7 worldwide accident protection',
          'Educational benefit for children in case of fatality',
          'Optional medical expense reimbursement',
          'Fast claim settlement process',
        ],
      },
      {
        title: 'ICICI Lombard',
        subtitle: 'Personal Protect Plan',
        icon: 'Icicilom',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹600/year*',
        coverage: '₹3–30 Lakhs ',
        details: [
          'Instant sum insured payout on accidental death',
          'Optional hospital cash benefit',
          'No documentation required for online purchase',
          'Covers partial and total disabilities',
          'Flexible sum insured options',
        ],
      },
      {
        title: 'HDFC ERGO',
        subtitle: 'Accident Shield',
        icon: 'Hdfcergo',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹750/year*',
        coverage: ' ₹5–50 Lakhs ',
        details: [
          'Comprehensive cover for death and permanent disability',
          'Weekly income support during recovery',
          'Add-ons for medical expenses & lifestyle support',
          'Quick online policy issuance',
          'Family coverage available',
        ],
      },
      {
        title: 'Oriental Insurance',
        subtitle: 'Personal Accident Insurance',
        icon: 'Orintal',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹420/year*',
        coverage: ' ₹2–20 Lakhs',
        details: [
          ' Financial cover for death, disability and injury',
          'Simple documentation and easy claim process',
          'Discounts for family coverage',
          'Additional benefits like education grant and funeral expense',
          'Renewable lifelong',
        ],
      },
    ],
    keyBenefits: [
      { image: Financial, title: 'Financial Security', desc: 'Covers medical, hospitalization and recovery costs, easing the financial burden.' },
      { image: Disability, title: 'Disability Coverage', desc: 'Lump sum payout for permanent disability, supporting your lifestyle.' },
      { image: AddBen, title: 'Additional Benefits', desc: 'Includes child education cover, ambulance charges and optional add-ons like hospital cash.' },
    ],
    faq:[
  { question: "What is Individual Personal Accident Insurance?", answer: "It is a policy that offers financial protection to an individual in case of accidental death, injury or disability, covering medical expenses and income loss resulting from the accident." },
  { question: "Who should buy personal accident insurance?", answer: "Anyone with dependents, a steady income or exposure to travel, commute or physical risk should consider it for financial protection against unexpected accidents." },
  { question: "Does this policy cover accidents that occur abroad?", answer: "Yes, many personal accident insurance policies offer worldwide coverage, but it's best to check the specific terms for international protection." },
  { question: "What is the claim process for personal accident insurance?", answer: "Notify the insurer immediately, submit the required documents (like claim form, medical reports, FIR if applicable) and the insurer will assess and process the claim for payout." },
  { question: "How is this different from health or life insurance?", answer: "Personal Accident Insurance specifically covers injuries, disability or death caused by accidents, while health insurance covers illness-related medical costs and life insurance provides a payout on natural or accidental death." }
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

   'family-insurance': {
    title: 'Family Insurance',
    icon: Family,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Comprehensive Family Protection, Anytime, Anywhere',
      subtitle:
        '24/7 accident coverage for your loved ones, wherever they are',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
      {
        title: 'IFFCO Tokio',
        subtitle: 'Personal Accident Insurance Policy',
        icon: 'Iffcotokio',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹750/year*',
        coverage: '₹5–25 Lakhs',
        details: [
          'Covers accidental death, disability and hospitalization',
          'Education grant for children in case of policyholder’s death',
          'Family coverage under a single plan',
          'Ambulance charges and funeral expenses included',
          '24x7 global coverage for accidents',
        ],
      },
      {
        title: 'New India Assurance',
        subtitle: 'Personal Accident Policy',
        icon: 'NewIndia',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '600/year*',
        coverage: '₹2–15 Lakhs',
        details: [
          '100% sum assured for accidental death or permanent disability',
          'Optional medical expense reimbursement',
          'Highly affordable premium for comprehensive protection',
          'Discount on family coverage',
          'Worldwide accident coverage',
        ],
      },
      {
        title: 'United India Insurance',
        subtitle: 'Personal Accident Insurance Plan',
        icon: 'United',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹650/year*',
        coverage: '₹2–20 Lakhs',
        details: [
          ' Full payout on accidental death or permanent disability',
          'Weekly compensation for temporary total disability',
          'Coverage for medical expenses (optional)',
          'Discounts for covering more than one family member',
          'Quick claim settlement and reliable service',
        ],
      },
      {
        title: 'ICICI Lombard ',
        subtitle: 'Personal Protect Policy',
        icon: 'Icicilom',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹950/year*',
        coverage: '₹10–50 Lakhs ',
        details: [
          'Fixed lump-sum payout on accidental death or permanent disability',
          'Worldwide coverage with 24/7 protection',
          'Optional coverage for accidental hospitalization',
          'Child education benefit included',
          'Hassle-free online purchase and renewal',
        ],
      },
      {
        title: 'HDFC ERGO',
        subtitle: 'e- Personal Accident Insurance Plan',
        icon: 'Hdfcergo',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹999/year*',
        coverage: '₹10–60 Lakhs',
        details: [
          'Covers accidental death, disability and lifestyle protection',
          'Optional hospital cash benefit and EMI protection',
          'High claim settlement ratio',
          'Customizable sum insured and riders',
          'Paperless purchase and instant issuance',
        ],
      },
      {
        title: 'Oriental Insurance',
        subtitle: 'Janata Personal Accident Policy',
        icon: 'Orintal',
        iconBg: 'bg-blue-50',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹300/year*',
        coverage: '₹1–10 Lakhs',
        details: [
          'Affordable accident cover for individuals and families',
          'Fixed benefit for accidental death and permanent disability',
          'Available for adults between 10 to 70 years',
          'No pre-medical check-up required',
          'One-time premium for long-term coverage',
        ],
      },
    ],
    keyBenefits: [
      { image: FamilyCoverage, title: 'Family Coverage', desc: 'Covers your spouse, children and dependent parents under one plan for comprehensive accident protection.' },
      { image: Support, title: 'Financial Support', desc: 'Receive lump sum payouts for accidental death, disabilities and recovery costs.' },
      { image: Global, title: 'Global Protection', desc: 'Get worldwide coverage and flexible options for protection wherever life takes you.' },
    ],
    faq:[
  { question: "What is Family Personal Accident Insurance and how is it different from individual cover?", answer: "Family personal accident insurance provides accident coverage for all family members—spouse, children and dependent parents—under one policy. It offers financial protection in case of accidental injuries, death or disabilities while individual cover protects only one person, Family Personal Accident Insurance covers multiple family members in a single plan, providing broader protection and often at a more affordable rate." },
  { question: "Who can be covered under a family accident insurance policy?", answer: "A family accident insurance policy typically covers the policyholder, spouse, dependent children and in some cases, dependent parents, all under a single plan." },
  { question: "Does the policy cover medical expenses for minor injuries like fractures or burns?", answer: "Yes, most Personal Accident Insurance policies cover medical expenses for minor injuries such as fractures, burns or sprains, depending on the policy terms. Always check if outpatient or hospitalization costs are included in your plan." },
  { question: "What happens in case of permanent disability of the insured?", answer: "In case of permanent disability, the insured receives a lump sum payout based on the severity of the disability, as specified in the policy. This financial support helps cover long-term care, rehabilitation and loss of income." },
  { question: "Is accidental death covered if it happens while traveling abroad?", answer: "Yes, most Family Personal Accident Insurance policies provide worldwide coverage, including accidental death during international travel, unless explicitly excluded in the terms. Always verify with the insurer for specific coverage details." }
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
   'student-insurance': {
    title: 'Student Insurance',
    icon: Student,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Secure Every Step of Your Learning Journey',
      subtitle:
        'Protect students against unforeseen accidents with comprehensive personal accident coverage – peace of mind for parents, safety for students',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
     {
    title: 'IFFCO Tokio',
    subtitle: 'Student Personal Accident Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
    ],
    starting: '₹250/year*',
    coverage: '₹2–10 Lakhs',
    details: [
      'Covers accidental death and permanent disability',
      'Reimbursement of tuition fees upon claim',
      'Optional cover for hospital expenses',
      'Education fund benefit for dependent child',
      '24x7 worldwide coverage',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Student Safety Plan',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
    ],
    starting: '₹150/year*',
    coverage: '₹1–5 Lakhs',
    details: [
      'Lump-sum payout on accidental death or disability',
      'Group policy available for schools/colleges',
      'Covers partial and total disability',
      'Funeral expenses included',
      'Easy claim process with wide network support',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Student Personal Accident Cover',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–7 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
    ],
    starting: '₹200/year*',
    coverage: '₹2–7 Lakhs',
    details: [
      'Financial protection against death/injury in accidents',
      'Educational expenses compensation for family',
      'Optional medical expense coverage',
      'Easy enrollment for individual or institutional groups',
      'Renewable annually with flexible sum insured',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Student Suraksha Policy',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
    ],
    starting: '₹400/year*',
    coverage: '₹5–15 Lakhs',
    details: [
      'Covers accidental death, disability and repatriation',
      'In-built education grant for student’s family',
      'Optional add-ons for medical expenses',
      'Hassle-free online claim process',
      'Cashless treatment at network hospitals',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Student Personal Accident Shield',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹3–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
    ],
    starting: '₹300/year*',
    coverage: '₹3–10 Lakhs',
    details: [
      '100% payout for accidental death or permanent disability',
      'Daily hospital cash benefit optional',
      'Policy continuation benefits for family in case of claim',
      'Emergency ambulance cover included',
      'Quick claim settlement via digital process',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Pratibha Suraksha Yojana',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
    ],
    starting: '₹120/year*',
    coverage: '₹1–5 Lakhs',
    details: [
      'Tailored coverage for students from recognized institutions',
      'Payout for accidental injuries, disabilities or death',
      'Education interruption benefit',
      'Low-cost premiums for high-value coverage',
      'Suitable for individual and institutional coverage',
    ],
  },
      
    ],
    keyBenefits: [
      { image: Clock, title: 'Round-the-Clock Protection', desc: '24/7 accidental coverage—on campus, during travel and in activities.' },
      { image: Emergency, title: 'Emergency Support', desc: 'Covers hospitalisation, emergency care and recovery expenses.' },
      { image: FamilyScurity, title: 'Family Security', desc: 'Ensures financial support and education continuity in case of serious injury or loss.' },
    ],
    faq:[
  { question: "What is Student Personal Accidental Insurance and who can avail it?", answer: "It’s a policy that offers financial protection to students against accidental injuries, disability or death. School, college and university students can avail this coverage." },
  { question: "What kind of accidents are covered under this policy?", answer: "The policy covers accidents resulting in injury, disability or death—whether on campus, during travel or while participating in sports and other activities." },
  { question: "Does the insurance cover accidents that occur outside the educational campus?", answer: "Yes, Student Personal Accident Insurance typically covers accidents that occur outside the educational campus, provided the policy offers 24-hour worldwide coverage." },
  { question: "What is the claim process for Student Accidental Insurance?", answer: "Student Personal Accident Insurance typically covers accidents occurring outside the educational campus, provided the policy offers 24-hour worldwide coverage. To confirm the exact coverage, it's essential to review the specific terms and conditions of the policy in question." },
  { question: "Can parents buy this policy individually for their child?", answer: "Yes, parents can purchase a Personal Accident Insurance policy for their child. Many insurers offer family floater plans or individual policies that allow parents to include their children as beneficiaries." }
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
   'employee-insurance': {
    title: 'Employee Insurance',
    icon: Employee,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Secure Your Workforce, Enhance Productivity',
      subtitle:
        'Comprehensive personal accident coverage for your employees at no extra cost',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Shield Plan',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹10–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹700/year*',
    coverage: '₹10–25 Lakhs',
    details: [
      'Covers accidental death and permanent total/partial disability',
      'Education grant for dependent children',
      'Optional medical expense and ambulance cover',
      'No pre-medical tests required up to certain limits',
      'Worldwide coverage available'
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹650/year*',
    coverage: '₹5–20 Lakhs',
    details: [
      'Comprehensive cover for death and disability due to accident',
      '24x7 worldwide protection',
      'Affordable for group/employee coverage',
      'Family discount available',
      'Add-on options for medical expenses'
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance Plan',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹600/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Lump sum payout on accidental death or disability',
      'Simple documentation and fast issuance',
      'Covers temporary total disability as add-on',
      'Suitable for salaried employees and workers',
      'Peace of mind with government-backed insurer'
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Policy',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹10–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹750/year*',
    coverage: '₹10–50 Lakhs',
    details: [
      '24x7 accidental death & disability coverage',
      'Instant policy issuance online',
      'Add-ons for hospital cash and ambulance charges',
      'Optional cover for burns and fractures',
      'High claim settlement reputation'
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Accident Suraksha Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–30 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹699/year*',
    coverage: '₹5–30 Lakhs',
    details: [
      'Coverage for accidental death, permanent and partial disability',
      'No medical check-up required',
      'Weekly benefit for temporary total disability (optional)',
      'Children’s education and family transportation benefit',
      'Lifetime renewability'
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹400/year*',
    coverage: '₹1–10 Lakhs',
    details: [
      'Low-cost personal accident plan ideal for employee groups',
      'Covers accidental death and permanent disability',
      'Easy claim process with government insurer',
      'Flexible sum insured options',
      'Suitable for small businesses and SMEs'
    ],
  }
],

    keyBenefits: [
      { image: Employeecoverage, title: 'Comprehensive Coverage', desc: 'Protects employees against accidents, including death, injury and disability, both on and off the job.' },
      { image: EmployeeProd, title: 'Increased Productivity ', desc: 'Promotes a safer work environment and boosts employee morale with added security.' },
      { image: EmployeeCost, title: 'Cost-Effective ', desc: 'Provides valuable protection at affordable premiums, reducing business liability and healthcare costs.' },
    ],
    faq:[
  { question: "What is Employee Personal Accidental Insurance?", answer: "It is a policy that provides financial protection to employees in case of accidental death, injury or disability during or outside of work hours." },
  { question: "Is this insurance valid outside of working hours?", answer: "Yes, Personal Accidental Insurance offers 24/7 coverage, including incidents that occur outside of working hours." },
  { question: "Who pays for Employee Personal Accident Insurance—employer or employee?", answer: "Typically, the employer pays for the coverage as part of employee benefits, but it can also be arranged as a voluntary policy paid by the employee." },
  { question: "Does this policy cover hospitalisation expenses due to accidents?", answer: "Hospitalisation expenses are not always included but can be covered through add-ons or extended benefits within the policy." },
  { question: "Can this policy be customised for different employee grades?", answer: "Yes, the policy can be tailored to offer varying coverage levels based on employee grades or roles." }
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
   'driver-conductor-policy': {
    title: 'Driver & Conductor Policy',
    icon: Drive,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Insurance That Covers Your Crew',
      subtitle:
        'Inclusive protection for drivers and conductors under accident insurance',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
   plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Janata Personal Accident Plan',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹300/year*',
    coverage: '₹2–5 Lakhs',
    details: [
      'Covers accidental death and permanent disability',
      'Simple and quick issuance process',
      'Available for both private and commercial drivers',
      'Option to cover medical expenses for injuries',
      '24x7 accident protection across India'
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy (Individual)',
    icon: 'NewIndia',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹400/year*',
    coverage: '₹2–15 Lakhs',
    details: [
      'Lump sum benefit on accidental death or disablement',
      'Worldwide coverage with 24-hour protection',
      'Renewable up to age 70',
      'Discounts for group enrollment (e.g., fleets)',
      'Quick claims processing'
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance for Drivers & Conductors',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹350/year*',
    coverage: '₹2–10 Lakhs',
    details: [
      'Compensation for death, permanent or partial disability',
      'Weekly benefits in case of temporary total disability',
      'Covers both driver and helper under one policy',
      'Affordable premium for high-risk occupation',
      'No medical exam required for standard cover'
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Plan',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹500/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'High sum insured for death and permanent disability',
      'Optional coverage for hospitalization expenses',
      '24x7 protection in case of road or occupational accidents',
      'Instant policy issuance online',
      'Multiple policy term options available'
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Insurance Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹450/year*',
    coverage: '₹5–20 Lakhs',
    details: [
      'Comprehensive cover including accidental death, disability and burns',
      'Educational benefit for dependent children',
      'Reimbursement of ambulance charges',
      'Family coverage option available',
      'Seamless online purchase and renewal'
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹250/year*',
    coverage: '₹1–5 Lakhs',
    details: [
      'Flat sum insured for accidental death or total disability',
      'Minimal documentation required',
      'Policy available to individuals and groups',
      'Covers accidents at work, home or travel',
      'Suitable for daily wage earners and transport staff'
    ],
  }
],
    keyBenefits: [
      { image: DriverCoverage, title: 'Comprehensive Coverage', desc: 'Protects drivers and conductors against accidental death, injury or disability while on duty.' },
      { image: DriverScurity, title: 'Financial Security', desc: 'Provides financial support to cover medical expenses and loss of income due to accidents.' },
      { image: DriverPeace, title: 'Peace of Mind', desc: 'Ensures quick claims processing and hassle-free coverage for those in essential transport roles.' },
    ],
    faq: [
  { question: "Who can be covered under Drive & Conductor Insurance?", answer: "Drivers and conductors of registered vehicles, including those working in commercial transport are eligible for coverage under this insurance." },
  { question: "What types of accidents are covered under this policy?", answer: "The policy covers accidents resulting in death, permanent disability, temporary disability and injuries occurring during the operation of the vehicle, including accidents on the road or while boarding/exiting." },
  { question: "Is this insurance mandatory for commercial vehicle operators?", answer: "Yes, Driver & Conductor Insurance is mandatory for commercial vehicle operators under Indian law to ensure coverage for accidents and injuries while on duty." },
  { question: "What is the benefit amount offered in case of accidental death?", answer: "The benefit amount is provided as per the sum insured chosen under the policy, which can vary based on the coverage plan selected." },
  { question: "Can the policy be customised for group coverage?", answer: "Yes, the policy can be customized to provide group coverage for multiple drivers and conductors, offering cost-effective protection for businesses with a fleet." }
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
   'passenger-insurance': {
    title: 'Passenger Insurance',
    icon: Passenger,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protection That Covers Every Ride',
      subtitle:
        'Passenger insurance made a part of your personal accident cover',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
   plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Insurance Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹300/year*',
    coverage: '₹2–25 Lakhs',
    details: [
      'Covers accidental death, permanent disability and partial disability',
      '24/7 worldwide protection, including public/private transport',
      'Add-on coverage for hospital expenses',
      'Easy claim process and quick settlement',
      'Customizable sum insured based on need'
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹150/year*',
    coverage: '₹1–10 Lakhs',
    details: [
      'Affordable personal accident cover for individuals & groups',
      'Covers death and permanent total disability',
      'Suitable for passengers, drivers and public transport users',
      'Optional medical expense add-on',
      'Wide network and trust of a government insurer'
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Policy (Individual)',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹200/year*',
    coverage: '₹2–20 Lakhs',
    details: [
      'Compensation for death, disability and loss of limbs',
      'Available for passengers and vehicle owners alike',
      'Weekly compensation for temporary disability',
      'Covers travel via road, rail, air and water',
      'Hassle-free claim settlement process'
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Policy',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹350/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Comprehensive coverage for accidental death and permanent total disability',
      'Optional cover for accidental hospitalization',
      '24x7 assistance and digital claim tracking',
      'No pre-medical tests required',
      'Customizable sum insured and family cover options'
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Accident Suraksha Policy',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–30 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹400/year*',
    coverage: '₹5–30 Lakhs',
    details: [
      'High coverage at a low premium for accidental injuries and death',
      'Lump-sum benefit payout for permanent disabilities',
      'Covers ambulance charges and temporary total disability',
      'No medical check-up needed up to certain limits',
      'Ideal for frequent travelers and passengers'
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' }
    ],
    starting: '₹180/year*',
    coverage: '₹2–15 Lakhs',
    details: [
      'Covers accidental death and permanent total/partial disability',
      'Applicable for passengers of private and public transport',
      'In-built benefits for education fund (children) in case of death',
      'Low premium, wide coverage options',
      'Backed by government insurer trust'
    ],
  }
],

    keyBenefits: [
      { image: PassengerProtection, title: 'Passenger Protection', desc: 'Financial cover for passengers in case of accidental death, injury or disability while traveling in a registered vehicle.' },
      { image: PassengerClaims, title: 'Quick Claims', desc: 'Fast, hassle-free claims with minimal paperwork and prompt support.' },
      { image: PassengerBudget, title: 'Budget-Friendly', desc: 'Affordable premiums with high-value coverage—ideal for individuals and transport operators.' },
    ],
   faq: [
  {
    question: 'What is Passenger Insurance in Personal Accident Insurance?',
    answer: 'Passenger Insurance provides financial protection for passengers in case of accidental death, injury or disability while traveling in the insured vehicle. It is often included as part of a Personal Accident Insurance policy.'
  },
  {
    question: 'Who should opt for Passenger Insurance?',
    answer: 'Vehicle owners, especially those using their vehicles for family or commercial transport, should opt for Passenger Insurance to protect co-passengers against unforeseen accidents.'
  },
  {
    question: 'What is covered under Passenger Insurance?',
    answer: 'It covers accidental death, permanent or partial disability and injury sustained by passengers while traveling in the insured vehicle.'
  },
  {
    question: 'Is it mandatory to have Passenger Insurance in India?',
    answer: 'Passenger Insurance is not mandatory for private vehicles, but it is compulsory for commercial vehicles under Indian motor insurance laws.'
  },
  {
    question: 'How do I file a claim under Passenger Insurance?',
    answer: 'Notify your insurer immediately, submit the required documents (such as FIR, medical reports and claim form) and follow their claim process for quick settlement.'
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
   'traffic-travel-insurance': {
    title: 'Traffic & Travel Insurance',
    icon: Traffic,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future',
    hero: {
      title: 'Stay Protected on Every Journey',
      subtitle:
        'City streets or highways—you are covered',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
 plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Insurance Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts at ₹350/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹350/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Covers accidental death, permanent total & partial disability',
      'Educational benefit for dependent children',
      'Optional medical expense reimbursement',
      '24/7 worldwide protection',
      'No pre-policy medical tests required',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts at ₹280/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹280/year*',
    coverage: '₹2–15 Lakhs',
    details: [
      '100% sum insured for accidental death',
      'Covers loss of limbs, eyes or permanent disability',
      'Weekly compensation for temporary disablement',
      'Optional coverage for family members',
      'Hassle-free claim process with wide network',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance Policy',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts at ₹300/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹300/year*',
    coverage: '₹2–25 Lakhs',
    details: [
      'Financial compensation for accidental death/disability',
      'Covers hospitalization expenses optionally',
      'Family floater option available',
      'Simple and quick issuance',
      'Available for salaried, self-employed & students',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Plan',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–30 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts at ₹400/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹400/year*',
    coverage: '₹5–30 Lakhs',
    details: [
      'Lump sum payout on accidental death or total disability',
      'Covers permanent and partial disablement',
      'Add-on for accidental hospitalization expenses',
      'Instant online policy issuance',
      'Available for individuals up to 70 years of age',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Insurance Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts at ₹450/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹450/year*',
    coverage: '₹5–50 Lakhs',
    details: [
      'High sum insured with accidental death cover',
      'Optional coverage for accidental medical expenses',
      'Covers burns, fractures and temporary disability',
      'Family cover options available',
      '24x7 worldwide assistance',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts at ₹200/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹200/year*',
    coverage: '₹1–10 Lakhs',
    details: [
      'Affordable protection for accidental death & disability',
      'Available for individuals between 10–70 years',
      'Easy documentation and claim processing',
      'Suitable for rural and urban segments',
      'Offered with fixed benefit structure',
    ],
  },
],

    keyBenefits: [
      { image: TrafficAccident, title: 'Accident Coverage ', desc: 'Stay protected against injuries/death caused by road or travel-related accidents.' },
      { image: TrafficProtection, title: 'Worldwide Protection', desc: 'Enjoy coverage during both domestic and international travel, subject to policy terms.' },
      { image: TrafficSupport, title: 'Financial Support', desc: 'Receive compensation for accidental injuries, hospitalisation or death during travel.' },
    ],
   faq: [
  {
    question: 'What does Traffic/Travel Insurance under Personal Accident Insurance cover?',
    answer: 'It covers accidental injuries, disability or death caused by road accidents or while traveling—whether you\'re commuting or on a trip.',
  },
  {
    question: 'Who should buy Traffic/Travel Personal Accident Insurance?',
    answer: 'Anyone who travels regularly—whether by bike, car or public transport—should consider it for protection against travel-related accidents.',
  },
  {
    question: 'Is this insurance applicable only when I am driving?',
    answer: 'No, the coverage typically applies whether you\'re driving, riding as a passenger or even walking. It protects you against accidents during travel, not just when you\'re behind the wheel.',
  },
  {
    question: 'Can I claim both health insurance and personal accident insurance for the same accident?',
    answer: 'Yes, you can. Health insurance covers medical expenses, while Personal Accident Insurance provides additional benefits like accidental death or disability payouts.',
  },
  {
    question: 'How do I make a claim under this policy?',
    answer: 'Notify your insurer immediately, submit the claim form with required documents (like FIR, medical reports or travel proof) and follow the claim process as per policy terms.',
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
    'accidental-death-cover': {
    title: 'Accidental Death Cover',
    icon: Accident,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Comprehensive Protection for Life’s Uncertainties',
      subtitle:
        'Accidental death cover that ensures your family stays protected',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
 plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Insurance Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹350/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹350/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Covers accidental death, permanent total & partial disability',
      'Educational benefit for dependent children',
      'Optional medical expense reimbursement',
      '24/7 worldwide protection',
      'No pre-policy medical tests required',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹280/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹280/year*',
    coverage: '₹2–15 Lakhs',
    details: [
      '100% sum insured for accidental death',
      'Covers loss of limbs, eyes or permanent disability',
      'Weekly compensation for temporary disablement',
      'Optional coverage for family members',
      'Hassle-free claim process with wide network',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance Policy',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹300/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹300/year*',
    coverage: '₹2–25 Lakhs',
    details: [
      'Financial compensation for accidental death/disability',
      'Covers hospitalization expenses optionally',
      'Family floater option available',
      'Simple and quick issuance',
      'Available for salaried, self-employed & students',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Plan',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–30 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹400/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹400/year*',
    coverage: '₹5–30 Lakhs',
    details: [
      'Lump sum payout on accidental death or total disability',
      'Covers permanent and partial disablement',
      'Add-on for accidental hospitalization expenses',
      'Instant online policy issuance',
      'Available for individuals up to 70 years of age',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Insurance Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹450/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹450/year*',
    coverage: '₹5–50 Lakhs',
    details: [
      'High sum insured with accidental death cover',
      'Optional coverage for accidental medical expenses',
      'Covers burns, fractures and temporary disability',
      'Family cover options available',
      '24x7 worldwide assistance',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹200/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹200/year*',
    coverage: '₹1–10 Lakhs',
    details: [
      'Affordable protection for accidental death & disability',
      'Available for individuals between 10–70 years',
      'Easy documentation and claim processing',
      'Suitable for rural and urban segments',
      'Offered with fixed benefit structure',
    ],
  },
],

    keyBenefits: [
      { image: Lump, title: 'Lump Sum Payout', desc: 'Provides a fixed financial benefit to your family in case of accidental death.' },
      { image: AccFinance, title: 'Financial Security', desc: 'Helps cover living expenses, debts or future goals after your absence.' },
      { image: Affordable, title: 'High-value Protection', desc: 'High-value protection at a low premium with easy claims processing.' },
    ],
    faq: [
  {
    question: 'What is Accidental Death Cover in Personal Accident Insurance?',
    answer:
      'Accidental Death Cover provides a lump sum to your nominee if you pass away due to an accident—offering financial support to your loved ones.',
  },
  {
    question: 'Who should opt for Accidental Death Cover?',
    answer:
      'Anyone with financial dependents such as salaried individuals, business owners or primary earners—should consider it to ensure their family’s financial security in case of an unexpected accident.',
  },
  {
    question: 'How is Accidental Death defined under this policy?',
    answer:
      'Accidental Death refers to death caused solely and directly by a sudden, unforeseen and external event, not related to any illness or natural cause.',
  },
  {
    question: 'Is Accidental Death Cover valid worldwide?',
    answer:
      'Yes, in most cases, the cover is valid worldwide. However, coverage may vary based on policy terms and exclusions.',
  },
  {
    question: 'Can I buy an Accidental Death Cover along with Life Insurance?',
    answer:
      'Yes, Accidental Death Cover can be purchased separately or as a supplement to Life Insurance for added protection against accidental death.',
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
    'permanent-total-disability-cover': {
    title: 'Permanent Total Disability (PTD) Cover',
    icon: ptd,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Secure Your Future with Permanent Total Disability Cover',
      subtitle:
        'Comprehensive protection as part of your personal accident insurance',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
  plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Individual Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹350/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹350/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Covers accidental death and permanent total disability',
      'Education benefit for dependent children',
      'Ambulance and medical transport expenses covered',
      'Family transportation to hospital included',
      'Quick claim settlement support',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹280/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹280/year*',
    coverage: '₹2–20 Lakhs',
    details: [
      'Lump sum payout for permanent total disability',
      'Worldwide coverage, 24x7 protection',
      'Optional coverage for temporary disability and medical expenses',
      'Discounts on group/family coverage',
      'Simple proposal process with no medical tests',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹300/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹300/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Full sum assured on permanent total disability',
      'Covers loss of limbs, vision and mobility',
      'Add-on options for hospital expenses and education benefits',
      'Renewable lifelong without hassle',
      'Trusted government-backed insurer',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Plan',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹10–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹450/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹450/year*',
    coverage: '₹10–50 Lakhs',
    details: [
      '100% payout on permanent total disability',
      'Coverage for accidents at work, home or travel',
      'Option to include accidental hospitalization',
      'Hassle-free online policy issuance',
      'No medical check-up needed for most applicants',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Accident Protection Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–40 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹400/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹400/year*',
    coverage: '₹5–40 Lakhs',
    details: [
      'Comprehensive PTD benefit with accidental death cover',
      'Education grant for children on claim',
      'Covers permanent loss of speech, limbs, eyesight',
      'Free renewal health check-ups included',
      'Quick and easy claim service',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹320/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹320/year*',
    coverage: '₹2–20 Lakhs',
    details: [
      'Permanent total disability cover with structured benefits',
      'Covers both salaried and self-employed individuals',
      'Cumulative bonus on no claims',
      'Family cover available with discounted premium',
      'Reimbursement for funeral expenses and repatriation',
    ],
  },
],

    keyBenefits: [
      { image: Lifetime, title: 'Lifetime Financial Support ', desc: 'Receive a lump sum payout in case of permanent disability.' },
      { image: PtdCoverage, title: 'Comprehensive Coverage', desc: 'Protection against a range of disabling accidents.' },
      { image: PtdHike, title: 'No Premium Hike', desc: 'Enjoy stable premiums for the duration of your policy.' },
    ],
     faq: [
    {
      question: 'What is covered under Permanent Total Disability (PTD) insurance?',
      answer:
        'Permanent Total Disability covers complete and irreversible loss of the ability to move or use limbs, total and permanent loss of eyesight in both eyes, permanent inability to speak or communicate verbally and any injury leading to permanent, total disability preventing you from working or performing daily tasks.',
    },
    {
      question: 'Who should opt for PTD cover?',
      answer:
        'PTD cover is ideal for individuals who have high-risk jobs such as construction workers, drivers or laborers, seek financial security in case of life-altering accidents and want comprehensive protection beyond basic accident coverage.',
    },
    {
      question: 'Is PTD cover included in standard personal accident insurance?',
      answer:
        'PTD cover is not always included in standard personal accident insurance. It may be offered as an optional add-on or a separate rider depending on the insurer and policy. It’s best to check the specific terms of your policy to confirm.',
    },
    {
      question: 'How is Permanent Total Disability defined by insurers?',
      answer:
        'Permanent Total Disability (PTD) is typically defined as the complete and irreversible loss of the ability to perform daily activities (e.g., loss of mobility or limbs), the ability to work in your usual occupation and key functions such as vision or speech.',
    },
    {
      question: 'How is the claim processed for PTD coverage?',
      answer:
        'To claim PTD benefits, the insured or nominee must notify the insurer about the disability as soon as possible, provide medical records, disability certificates and other required documents. The insurer evaluates the severity and permanence of the disability and once verified, the insurer processes the lump sum payout.',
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
    'permanent-partial-disability-cover': {
    title: 'Permanent Partial Disability (PPD) Cover',
    icon: ppd,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Yourself with Permanent Partial Disability Coverage',
      subtitle:
        'Comprehensive financial protection for life after an accident',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Individual Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹550/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹550/year*',
    coverage: '₹5–20 Lakhs',
    details: [
      'Covers partial disability due to accidents',
      'Lump-sum benefit for permanent partial injuries',
      'No medical check-up required for policy issuance',
      'Worldwide coverage for accidental incidents',
      'Add-on options for hospital expenses',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹500/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹500/year*',
    coverage: '₹2–25 Lakhs',
    details: [
      'Compensation for specified partial disabilities (limb loss, vision, etc.)',
      '24/7 worldwide accident protection',
      'Family floater option available',
      'Quick and transparent claim processing',
      'Discounts for long-term policy purchase',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–30 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹600/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹600/year*',
    coverage: '₹5–30 Lakhs',
    details: [
      'Fixed benefit payout for PPD due to accidental injury',
      'Option to include medical expenses as add-on',
      'Easy claim settlement with minimal paperwork',
      'Multiple sum insured options based on need',
      'Flexible policy term options',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Plan',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹10–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹750/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹750/year*',
    coverage: '₹10–50 Lakhs',
    details: [
      'Pays lump sum for permanent partial loss (limbs, fingers, eyes, etc.)',
      'Instant digital policy issuance',
      'No pre-policy medical test required',
      'Emergency ambulance cover included',
      'Option to cover spouse and children',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–40 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹580/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹580/year*',
    coverage: '₹5–40 Lakhs',
    details: [
      'Financial cover for loss of limb, sight or mobility',
      'Coverage valid across the globe',
      'Add-ons available: hospitalization, daily allowance',
      'Policy issued within minutes online',
      'Covers both salaried and self-employed individuals',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹400/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹400/year*',
    coverage: '₹1–10 Lakhs',
    details: [
      'Simple and affordable coverage for PPD',
      'Suitable for individuals and families',
      'Guaranteed payout for defined partial disabilities',
      'Coverage for fractures, loss of function, etc.',
      'Available in urban and rural areas alike',
    ],
  },
    ],
    keyBenefits: [
      { image: PpdSupport, title: 'Long-Term Financial Support', desc: 'Provides compensation for permanent partial disabilities that affect your ability to work.' },
      { image: PpdIncome, title: 'Income Replacement', desc: 'Helps replace lost income due to reduced work capacity.' },
      { image: PpdCoverage, title: 'Comprehensive Coverage', desc: 'Covers various types of partial disabilities, offering protection for a range of impairments.' },
    ],
    faq: [
       {
    question: 'What is covered under Permanent Partial Disability (PPD) insurance?',
    answer:
      'Permanent Partial Disability covers compensation for permanent partial disabilities resulting from accidents, such as loss of limbs, vision, hearing or reduced mobility, based on the severity of the disability.',
  },
  {
    question: 'How is the claim amount determined in case of a PPD?',
    answer:
      'The claim amount for PPD is typically determined based on the severity of the disability, as outlined in the policy. It is a percentage of the sum insured, depending on the extent of the permanent partial disability.',
  },
  {
    question: 'Is medical documentation required to file a PPD claim?',
    answer:
      'Yes, medical documentation is required to file a PPD claim, including doctor’s reports, diagnostic tests and proof of the disability’s severity, as per the insurer’s requirements.',
  },
  {
    question: 'Does the PPD cover apply to both personal and work-related accidents?',
    answer:
      'Yes, PPD cover typically applies to both personal and work-related accidents, depending on the terms of the policy. Always check with the insurer for specific coverage details.',
  },
  {
    question: 'Can I buy a standalone PPD cover or is it part of a Personal Accident policy?',
    answer:
      'PPD cover is usually included as part of a Personal Accident policy. However, some insurers may offer standalone PPD coverage. It’s best to check with the insurer for available options.',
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
    'temporary-total-disability-cover': {
    title: 'Temporary Total Disability (TTD) Cover',
    icon: ttd,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Stay Protected with Temporary Total Disability Coverage',
      subtitle:
        'Comprehensive accident insurance for income replacement during disability',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
 plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Individual Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'TTD Cover', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹750/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Weekly compensation during recovery from TTD',
      'Covers accidental injuries, fractures and hospitalization',
      'Medical expense reimbursement included',
      'Add-on options: ambulance charges, child education benefit',
      '24/7 worldwide accident coverage',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'TTD Cover', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹600/year*',
    coverage: '₹2–20 Lakhs',
    details: [
      'TTD benefit with fixed weekly income for up to 100 weeks',
      'Coverage for accidental hospitalization and surgeries',
      'Optional family floater for broader protection',
      'Low waiting period and hassle-free claims',
      'Covers loss of income due to temporary disablement',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Policy',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹3–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'TTD Cover', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹700/year*',
    coverage: '₹3–25 Lakhs',
    details: [
      'Weekly payout during total temporary disability recovery',
      'Broad coverage for fractures, dislocations and burns',
      'Lump-sum benefit on death or permanent disability',
      'Easy claim process and high acceptance ratio',
      'Option to cover spouse and children',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Policy',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'TTD Cover', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹950/year*',
    coverage: '₹5–50 Lakhs',
    details: [
      'Weekly income for TTD up to ₹25,000 per week',
      'Ambulance and medical reimbursement included',
      'Instant policy issuance with minimal documentation',
      'Optional add-ons: accidental OPD, travel cover',
      'Covers loss of income during recovery period',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Insurance Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–40 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'TTD Cover', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹850/year*',
    coverage: '₹5–40 Lakhs',
    details: [
      'TTD payout for loss of earning capacity post-accident',
      'Daily cash benefit during hospitalization (optional)',
      'Double indemnity in case of travel-related accidents',
      'Covers burns, fractures and temporary immobility',
      'Renewability up to age 70 without health check-up',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'TTD Cover', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹300/year*',
    coverage: '₹1–10 Lakhs',
    details: [
      'TTD cover with weekly income for up to 104 weeks',
      'Affordable plan designed for individuals and families',
      'Financial protection against accidental income loss',
      'Special premium rates for low-income groups',
      'Government-recognized, trusted coverage',
    ],
  },
],

    keyBenefits: [
      { image: TtdReplace, title: 'Income Replacement', desc: 'Provides financial support if you are unable to work due to an accident.' },
      { image: TtdCoverage, title: 'Expense Coverage', desc: 'Helps cover medical bills and daily living expenses during recovery.' },
      { image: TtdPeace, title: 'Peace of Mind', desc: 'Ensures financial stability during temporary disability, reducing stress and worry.' },
    ],
    faq: [
     {
    question: 'What is Temporary Total Disability (TTD) Cover in a personal accident insurance plan?',
    answer: 'TTD cover provides weekly compensation if you are temporarily unable to work due to an accidental injury, helping maintain financial stability during recovery.',
  },
  {
    question: 'How much compensation is provided under TTD coverage?',
    answer: 'Compensation under TTD coverage typically provides a percentage of your income, usually up to 75–100%, for the duration of the disability. The exact amount depends on the insurer and policy terms.',
  },
  {
    question: 'Who should buy TTD cover?',
    answer: 'TTD is ideal for anyone relying on their income for daily living, especially workers in high-risk jobs, self-employed individuals and professionals who want financial protection during temporary disability.',
  },
  {
    question: 'How is TTD different from Permanent Disability cover?',
    answer: 'TTD covers income replacement during a short-term disability, while Permanent Disability cover provides compensation for long-term or irreversible disabilities that affect your ability to work permanently.',
  },
  {
    question: 'Is a medical examination required to claim TTD benefits?',
    answer: 'Yes, a medical examination is typically required to assess the severity of the disability and confirm eligibility for TTD benefits, depending on the insurer’s policy.',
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
    'children-insurance': {
    title: 'Children Policy',
    icon: children,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Your Child’s Future with Accident Coverage',
      subtitle:
        'Comprehensive personal accident insurance for children',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
  
    plans: [
      {
        title: 'IFFCO Tokio',
        subtitle: 'Individual Personal Accident Policy',
        icon: 'Iffcotokio',
        iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹350/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹350/year*',
    coverage: '₹2–10 Lakhs',
    details: [
      'Covers accidental death and permanent total/partial disability',
      'Education grant for dependent children',
      'Hospital daily allowance post-accident',
      'Easy claim process with high settlement rate',
      'Affordable premium with wide sum insured options',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹400/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹400/year*',
    coverage: '₹2–15 Lakhs',
    details: [
      '24/7 worldwide accident cover for children',
      'Covers death, disability and medical expenses',
      'Family discount available for multiple children',
      'Add-on options for hospitalization or tuition benefit',
      'Backed by strong public sector reliability',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance Policy',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹375/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹375/year*',
    coverage: '₹1–10 Lakhs',
    details: [
      'Comprehensive cover for accidental death or disability',
      'Weekly compensation for temporary total disability',
      'Child education benefit in case of parent\'s accidental death',
      'Renewal benefits and cumulative bonus',
      'Trusted government-backed insurer',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Plan',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹500/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹500/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'High sum insured up to ₹25 Lakhs for accident cover',
      'In-built coverage for hospitalisation and ambulance charges',
      'Double benefit in case of accidental death in public transport',
      'Online policy issuance and instant coverage',
      'Option to add child education bonus',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Insurance Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹450/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹450/year*',
    coverage: '₹2–20 Lakhs',
    details: [
      'Accidental death and disability benefits for children',
      'Education grant and family transportation coverage',
      'Daily cash for hospital stays post-accident',
      'Quick claim processing and cashless options',
      'Option to enhance coverage with add-ons',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹300/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹300/year*',
    coverage: '₹1–5 Lakhs',
    details: [
      'Simplified plan for low-income families with child coverage',
      'Flat benefits on accidental death or disability',
      'No medical exam required for issuance',
      'Can be availed for children aged 5 years and above',
      'Reliable PSU-backed support with wide network',
    ],
  },
],

    keyBenefits: [
      { image: ChildrenInjury, title: 'Accidental Injury Coverage', desc: 'Financial protection against accidents and injuries.' },
      { image: ChildrenMedical, title: 'Hospitalization and Medical Expenses', desc: 'Coverage for medical treatments, hospitalization and emergency care.' },
      { image: ChildrenSupport, title: '24/7 Support and Assistance', desc: ' Round-the-clock assistance for emergencies and claims.' },
    ],
    faq: [
       {
    question: "What is a Children Personal Accidental Insurance policy?",
    answer:
      "It’s an insurance policy that provides financial protection for children in case of accidents, covering medical expenses, hospitalizations and in some cases, a lump sum for education if the policyholder is disabled or passes away.",
  },
  {
    question: "Who can buy this policy?",
    answer:
      "Parents or legal guardians can buy this policy for minors, typically covering children up to the age of 18 or 21, depending on the insurer’s terms.",
  },
  {
    question: "What does the policy typically cover?",
    answer:
      "It covers accidental death, disability, medical expenses, hospitalization and emergency treatment for children, depending on the insurer and policy terms.",
  },
  {
    question: "Are there any exclusions under this policy?",
    answer:
      "Yes, exclusions may include injuries from pre-existing conditions, self-inflicted harm, participation in dangerous activities or non-accidental causes. Always check the policy for specific exclusions.",
  },
  {
    question: "Is this policy necessary if I already have health insurance for my child?",
    answer:
      "Yes, a Child Policy provides additional coverage for accidental injuries, which may not be fully covered under regular health insurance. It ensures comprehensive protection in case of accidents.",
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
    'senior-citizen-cover': {
    title: 'Senior Citizen Cover',
    icon: senior,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Secure Your Golden Years with Senior Citizen Coverage',
      subtitle:
        'Comprehensive accident coverage for your golden years',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
 plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Individual Plan',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹600/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹600/year*',
    coverage: '₹2–15 Lakhs',
    details: [
      'Covers accidental death, permanent total & partial disability',
      'Offers child education and transportation benefits',
      'Worldwide coverage including repatriation expenses',
      'Lifelong renewability with minimal documentation',
      'Quick and transparent claim process',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Janata Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹500/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹500/year*',
    coverage: '₹1–25 Lakhs',
    details: [
      'Simple, low-cost cover for accidental death or disability',
      'Premium remains fixed irrespective of age or location',
      'Optional higher sum insured for senior citizens',
      'Available for individuals aged 18–70 years',
      'Flexible policy term up to 5 years',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Policy (Individual)',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹650/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹650/year*',
    coverage: '₹2–20 Lakhs',
    details: [
      'Comprehensive cover for accidental death & disablement',
      'No medical tests required for entry',
      'Available for individuals up to 80 years of age',
      'Educational grant for dependent children included',
      'Affordable protection for fixed income seniors',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Policy',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹850/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹850/year*',
    coverage: '₹5–25 Lakhs',
    details: [
      'Lump-sum payout for accidental death and disability',
      'In-built hospital daily cash allowance',
      'No pre-policy medical check-up for up to 60 years',
      'Option to add temporary total disablement cover',
      '24x7 worldwide coverage',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Insurance Plan',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹5–20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹700/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹700/year*',
    coverage: '₹5–20 Lakhs',
    details: [
      'Full payout for accidental death or permanent disability',
      'Emergency ambulance charges covered',
      'Educational benefit for dependent children',
      'Wide network of partner hospitals',
      'Renew anytime up to age 70+',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Starts ₹550/year*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹550/year*',
    coverage: '₹2–15 Lakhs',
    details: [
      'Covers accidental death and disablement (total/partial)',
      'Ideal for individuals up to 80 years of age',
      'Family discount available if purchased together',
      'Educational grant and funeral expense benefit',
      'Minimal paperwork and fast claim service',
    ],
  },
],

    keyBenefits: [
      { image: SeniorProtection, title: 'Financial Protection', desc: 'Coverage for accidental injuries or death, ensuring financial security.' },
      { image: SeniorMedical, title: 'Emergency Medical Coverage', desc: 'Support for hospital stays, treatments and medical expenses.' },
      { image: SeniorPeace, title: 'Peace of Mind', desc: '24/7 assistance and dedicated support designed for senior citizens.' },
    ],
   faq: [
  {
    question: 'What is Senior Citizen Personal Accidental Insurance?',
    answer: 'It’s a specialized insurance plan that provides coverage for accidental injuries, hospitalization, disability and accidental death for individuals aged 60 and above.'
  },
  {
    question: 'What does the policy cover?',
    answer: 'The policy typically covers accidental death, disability, medical expenses, hospitalization and emergency evacuation, depending on the plan and insurer. Always check the specific terms for full coverage details.'
  },
  {
    question: 'Is there a maximum entry age for this plan?',
    answer: 'Yes, many insurers have a maximum entry age for Senior Citizen Cover, typically ranging from 65 to 75 years. Check with the insurer for specific age limits and eligibility.'
  },
  {
    question: 'Can senior citizens with pre-existing conditions buy this policy?',
    answer: 'Yes, senior citizens with pre-existing conditions can often buy coverage, but certain conditions may be excluded. It\'s important to check with the insurer for specific terms and any exclusions related to pre-existing conditions.'
  },
  {
    question: 'How is the claim process for senior citizens made easier?',
    answer: 'The claim process for senior citizens is simplified with easy documentation, 24/7 customer support, quick processing and direct hospital network ties for cashless claims. Insurers often offer dedicated assistance to guide seniors through the process.'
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
     'adventure-sports-cover': {
    title: 'Adventure Sports Cover',
    icon: adventure,
    subheading:
      'India’s leading term insurance providers, carefully selected by Solis Insurify to secure your family’s future.',
    hero: {
      title: 'Protect Your Adventure, Secure Your Journey',
      subtitle:
        'Comprehensive personal accident insurance for thrill seekers',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
plans: [
  {
    title: 'IFFCO Tokio',
    subtitle: 'Personal Accident Individual Policy',
    icon: 'Iffcotokio',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Yearly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹550/year*',
    coverage: 'Up to ₹25 Lakhs',
    details: [
      'Covers accidental death and permanent total/partial disability',
      'Optional coverage for medical expenses & repatriation',
      '24/7 worldwide protection including adventure activities',
      'Quick claim processing with digital support',
      'Renewable for life with flexible sum insured options',
    ],
  },
  {
    title: 'New India Assurance',
    subtitle: 'Personal Accident Policy',
    icon: 'NewIndia',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹25 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Yearly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹500/year*',
    coverage: '₹2–25 Lakhs',
    details: [
      'Financial support for accidental death and disablement',
      'Covers hazardous occupations and sporting activities',
      'Double indemnity for death while traveling as a passenger',
      'Affordable premiums with wide coverage options',
      'Easy claim procedure through zonal offices',
    ],
  },
  {
    title: 'United India Insurance',
    subtitle: 'Personal Accident Insurance Policy',
    icon: 'United',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹30 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Yearly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹600/year*',
    coverage: '₹2–30 Lakhs',
    details: [
      'Comprehensive cover for adventure and risk-prone activities',
      'Compensation for temporary and permanent disabilities',
      'Optional add-ons for hospitalization and medical expenses',
      'Customizable sum insured and flexible tenure',
      'Trusted PSU insurer with nationwide presence',
    ],
  },
  {
    title: 'ICICI Lombard',
    subtitle: 'Personal Protect Policy',
    icon: 'Icicilom',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Yearly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹750/year*',
    coverage: '₹3–50 Lakhs',
    details: [
      'Covers accidental death, permanent total/partial disability',
      'Coverage extended to high-risk adventure sports',
      'Daily hospital allowance & medical expense coverage add-ons',
      'Instant policy issuance with digital onboarding',
      'Option to cover spouse and dependent children',
    ],
  },
  {
    title: 'HDFC ERGO',
    subtitle: 'Personal Accident Insurance',
    icon: 'Hdfcergo',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹50 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Yearly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹720/year*',
    coverage: '₹5–50 Lakhs',
    details: [
      'Adventure sport injuries covered under comprehensive plan',
      'High sum insured with low premium rates',
      'Includes accidental hospital cash & ambulance charges',
      '24x7 worldwide protection, including during travel',
      'Lifetime renewability and easy claims',
    ],
  },
  {
    title: 'Oriental Insurance',
    subtitle: 'Personal Accident Policy',
    icon: 'Orintal',
    iconBg: 'bg-blue-50',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹20 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: 'Yearly', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹480/year*',
    coverage: '₹2–20 Lakhs',
    details: [
      'Protection against accidents during adventure sports',
      'Death, disablement and medical expense coverage',
      'Weekly compensation for temporary total disability',
      'Family cover available under single policy',
      'Long-standing public sector reliability',
    ],
  },
],

    keyBenefits: [
      { image: AdventureProtection, title: 'Accident Protection', desc: 'Covers injuries from sports like paragliding, rafting and trekking.' },
      { image: AdventureMedical, title: 'Medical Assistance', desc: 'Includes emergency hospitalization, ambulance and evacuation.' },
      { image: AdventureGlobal, title: 'Global Coverage', desc: 'Worldwide protection for all your adventure activities.' },
    ],
    faq: [
        {
      question: "What is Adventure Sports Cover in Personal Accident Insurance?",
      answer: "It provides financial protection for injuries or accidents during high-risk activities like trekking, scuba diving or paragliding, often excluded in standard policies."
    },
    {
      question: "Which sports are covered under Adventure Sports Insurance?",
      answer: "Adventure Sports Insurance covers high-risk activities like Skydiving, Bungee Jumping, Mountain Climbing, Paragliding, Skiing, Rafting, Horseback Riding, Scuba Diving, Mountain Biking and Hang Gliding. Coverage varies by insurer, so check policy terms for exclusions."
    },
    {
      question: "Who should buy Adventure Sports Cover?",
      answer: "Adventure Sports Cover is ideal for enthusiasts of high-risk activities like skydiving, skiing and rock climbing, travelers, athletes or anyone seeking extra protection during adventurous pursuits."
    },
    {
      question: "Does the plan cover emergency evacuation from remote locations?",
      answer: "Yes, many Adventure Sports Insurance policies include coverage for emergency evacuation from remote locations, but it depends on the insurer and policy. Always verify the details before purchasing."
    },
    {
      question: "Can I buy this cover for international travel or trips?",
      answer: "Yes, Adventure Sports Insurance can often be added to Personal Accident Insurance for international travel. Check with your insurer to confirm coverage for specific activities during your trip."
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
};
