// plansDataa.ts

import Term from '../../public/images/Term-Life.png';
import Personal from '../../public/images/Personal-Accidental-Insurance.png';
import healthB from '../../public/images/Health(New-Business).png';
import Top from '../../public/images/Top-up-Health.png'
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
      title: "Group Term Life, Real Peace of Mind",
      subtitle: "Group Term Life Insurance for Every Stage",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
   plans: [
      {
        title: 'HDFC Life',
        subtitle: 'Group Term Insurance Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹250/year*',
        coverage: '₹1–50 Lakhs/member',
        details: [
          'Affordable life cover for employees/members under a single policy',
          'Immediate financial support for nominee on member’s death',
          'Flexibility to define sum assured per employee tier or salary',
          'Hassle-free onboarding with simplified documentation',
          'Tax benefits for both employer and employee',
        ],
      },
      {
        title: 'Axis Max Life',
        subtitle: 'Group Secure Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹5–75 Lakhs*',
        coverage: '₹300/year*/member',
        details: [
         'Comprehensive group protection with flexible sum assured',
  'Covers natural, accidental and critical illness deaths',
  'Option for single or renewable annual premiums',
  'Add-on riders for enhanced protection',
  'Ideal for MSMEs, corporates and associations'
        ],
      },
      {
        title: 'ICICI Prudential',
        subtitle: 'Group Term Life Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2–100 Lakhs*',
        coverage: '₹275/year*/member',
        details: [
        'Scalable protection plan tailored for companies and institutions',
  'High sum assured options with minimal medical requirements',
  'Coverage for all employees under one umbrella policy',
  'Option to include spouse cover or accidental riders',
  'Streamlined claim process and strong settlement record'
        ],
      },
      {
        title: 'Reliance Nippon',
        subtitle: 'Group Term Assurance Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: ' ₹240/year*',
        coverage: '₹1–50 Lakhs/member',
        details: [
         "Fixed benefit payout on member's death during policy term",
  "Customizable coverage structure based on salary or designation",
  "Ideal for employers, microfinance informal groups",
  "Quick issuance with minimal eligibility norms",
  "Tax-deductible premiums under Section 37(1)"
        ],
      },
      {
        title: 'HDFC Life',
        subtitle: 'Group Term Insurance Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹250/year*',
        coverage: '₹1–50 Lakhs/member',
        details: [
          'Affordable life cover for employees/members under a single policy',
          'Immediate financial support for nominee on member’s death',
          'Flexibility to define sum assured per employee tier or salary',
          'Hassle-free onboarding with simplified documentation',
          'Tax benefits for both employer and employee',
        ],
      },
      {
        title: 'IndiaFirst Life',
        subtitle: 'Group Protection Plan',
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹260/year*',
        coverage: '₹2–60 Lakhs/member',
        details: [
          'One policy to protect all members with adjustable coverage',
  'Death benefit payable to nominee tax-free under Section 10(10D)',
  'Flexible premium payment: single or renewable',
  'Option to extend to family/dependents',
  'Easy policy administration for employers'
        ],
      },
    ],
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "Affordable Group Coverage", desc: "High protection at low premiums — cost-effective for employers and employees." },
      { icon: "fas fa-user-shield", title: "Tax-Smart Benefits", desc: "Enjoy tax savings under Sections 10(10D) & 37(1) for both employees and employers." },
      { icon: "fas fa-clock", title: "Family Financial Security", desc: "Lump sum payout to nominees ensures loved ones stay financially protected." }
    ],
   faq: [
  { 
    question: "What is group life insurance?", 
    answer: "It is a single policy covering multiple members, typically employees or members of an organization, under one contract."
  },
  { 
    question: "Who can be covered under a group life policy?", 
    answer: "Employees, members of associations or any defined group approved by the insurer can be covered."
  },
  { 
    question: "What benefits does it offer?", 
    answer: "It offers financial protection to the nominee in case of a member's death, tax benefits and sometimes additional riders."
  },
  { 
    question: "Can family members be included?", 
    answer: "Yes, some plans allow extending coverage to dependents or spouses."
  },
  { 
    question: "How are premiums paid?", 
    answer: "Premiums can be paid as a single lump sum or on a renewable annual basis, depending on the plan."
  },
  { 
    question: "Are premiums tax deductible?", 
    answer: "Yes, for employers, premiums may be deductible as a business expense under Section 37(1)."
  },
  { 
    question: "Is medical examination required?", 
    answer: "Usually, minimal or no medical checks are required for group life insurance."
  },
  { 
    question: "What happens if a member leaves the organization?", 
    answer: "The member’s coverage typically ends, but some plans offer conversion to an individual policy."
  }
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
    icon: healthB,
    description: 'Health (New Business) combines insurance and investment in one plan',
    hero: {
      title: "Health Coverage That Works for Everyone",
      subtitle: "Affordable, Comprehensive Plans for Your Entire Team.",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
  plans: [
  {
    title: 'ManipalCigna',
    subtitle: 'ProHealth Group Advantage',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹450/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹450/month*',
    coverage: '₹2–10 Lakhs per employee',
    details: [
      'Wide inpatient & outpatient coverage for employees',
      'Includes maternity, daycare and wellness services',
      'Easy portability & top-up options for members',
      '24x7 teleconsultation and health coaching',
      'Cashless network across 7,000+ hospitals'
    ],
  },
  {
    title: 'Niva Bupa',
    subtitle: 'Health Recharge for Groups',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–5 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹400/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹400/month*',
    coverage: '₹1–5 Lakhs per employee',
    details: [
      'Comprehensive hospitalization & surgery cover',
      'Optional maternity, dental and OPD riders',
      'Covers pre-existing diseases from day 1 (custom plans)',
      'Fast cashless claim approvals via digital onboarding',
      'Health check-ups and wellness tracking built-in'
    ],
  },
  {
    title: 'Reliance General',
    subtitle: 'Group Mediclaim Policy',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–7 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹375/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹375/month*',
    coverage: '₹2–7 Lakhs per employee',
    details: [
      'End-to-end hospitalization and daycare cover',
      'Customizable benefits: maternity, personal accident, critical illness',
      'Large hospital network for cashless treatment',
      'Paperless claim process with quick settlements',
      'Corporate wellness add-ons available'
    ],
  },
  {
    title: 'Care Health Insurance',
    subtitle: 'Care Group Health Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹1–10 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹500/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹500/month*',
    coverage: '₹1–10 Lakhs per employee',
    details: [
      'Hospitalization, pre/post-care and day care expenses covered',
      'Add maternity, newborn and OPD options as needed',
      'Employee wellness programs & health rewards',
      'Coverage for pre-existing diseases (after short waiting)',
      'Dedicated relationship manager for HR support'
    ],
  },
  {
    title: 'Aditya Birla Health',
    subtitle: 'Group Activ Health Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹475/month*',
    coverage: '₹2–15 Lakhs per employee',
    details: [
      'Covers hospitalization, chronic illness and mental wellness',
      'Earn HealthReturns™ by staying active',
      'Preventive care, fitness tracking and teleconsultation',
      'Flexible sum insured and optional maternity cover',
      'Seamless onboarding and claim support for employees'
    ],
  }
],

    keyBenefits: [
      { icon: "fas fa-chart-line", title: " Dual Protection ", desc: "Combined health and life cover for complete peace of mind." },
      { icon: "fas fa-exchange-alt", title: "Cost-Effective Coverage for All", desc: "Comprehensive benefits at lower group premiums." },
      { icon: "fas fa-lock", title: "Boost Employee Morale & Retention", desc: "Valuable benefits that boost satisfaction and loyalty." }
    ],
    
      faq: [
  { 
    question: "What is Group Health & Life Insurance?", 
    answer: "It’s a combined insurance plan offered by employers that provides both medical coverage and life insurance to employees under a single policy, ensuring all-around protection."
  },
  { 
    question: "Who is eligible for Group Insurance?", 
    answer: "Employees of a company, members of registered groups or associations and sometimes their dependents, are eligible for group insurance coverage."
  },
  { 
    question: "Can employees avail of cashless hospital services?", 
    answer: "Yes, employees can access cashless treatment at network hospitals, where the insurer settles bills directly with the hospital."
  },
  { 
    question: "What happens to the coverage if an employee leaves the company?", 
    answer: "Coverage under the group policy usually ends upon exit. Some insurers may offer a portability or conversion option to an individual plan."
  },
  { 
    question: "Is a medical check-up required before enrollment?", 
    answer: "Most group plans offer coverage without medical tests, especially for base sum insured and younger age groups."
  }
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
    icon: Personal,
    description: 'Personal Accident insurance provides coverage against death or injury due to an accident.',
    hero: {
      title: "Secure Your Team with Group Personal Accident Cover",
      subtitle: "Empower your team with financial protection that covers accidental death, disability and more without burdening your budget.",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
     {
    title: 'IFFCO Tokio',
    subtitle: 'Group Personal Accident Policy',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹150/year*',
    coverage: ' ₹5–50 Lakhs',
    details: [
      'Covers hospitalization, chronic illness and mental wellness',
      'Earn HealthReturns™ by staying active',
      'Preventive care, fitness tracking and teleconsultation',
      'Flexible sum insured and optional maternity cover',
      'Seamless onboarding and claim support for employees'
    ],
  },
      {
    title: 'New India Assurance',
    subtitle: 'Group PA Insurance',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: ' ₹120/year*',
    coverage: '₹2–25 Lakhs ',
    details: [
      'Comprehensive protection against death & disability',
      'Weekly compensation during temporary total disability',
      'Covers terrorism and accidental medical expenses (optional)',
      'Suitable for large employee groups or members',
      'Highly customizable with flexible sum insured'
    ],
  },
    {
    title: 'United India ',
    subtitle: 'Group Personal Accident Policy',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: ' ₹140/year*',
    coverage: '₹3–30 Lakhs',
    details: [
      '24/7 worldwide accident cover',
      'Compensation for broken bones, burns and transport expenses',
      'Temporary and permanent disability payout options',
      'Add-on for medical expense reimbursement',
      'Ideal for corporates and organizations'
    ],

  },  {
    title: 'ICICI Lombard ',
    subtitle: 'Group Personal Protect Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹175/year*',
    coverage: '₹5–50 Lakhs',
    details: [
      'Accidental death & disability with hospital cash benefit',
      'Emergency ambulance cover included',
      'Income replacement during recovery period',
      'Paperless onboarding and digital claim process',
      'Suitable for employees, NGOs and field workers',

    ],
  },
    {
    title: 'HDFC ERGO',
    subtitle: 'Group Personal Accident Insurance',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: ' ₹160/year*',
    coverage: '₹5–40 Lakhs',
    details: [
      'Instant cover for accidental death and injuries',
      'Double indemnity for death in public transport accidents',
      'Covers child education benefits and repatriation costs',
      'Flexible coverage slabs for teams or groups',
      'Add-on options like daily cash and hospitalization expenses',

    ],
  },
    {
    title: 'Oriental Insurance',
    subtitle: 'Group PA Policy',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: ' ₹110/year*',
    coverage: ' ₹2–20 Lakhs',
    details: [
      'Financial protection against accidental injuries/death',
      'Reimbursement for accidental medical expenses',
      'Coverage for permanent/temporary disability',
      'Optional benefits like family cover and hospital allowance',
      'Easy policy issuance for large groups',

    ],
  }
    ],
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "Comprehensive Coverage", desc: " It offers wide-ranging protection—including accidental death, permanent or partial disability—at affordable group rates, making it cost-effective for employers." },
      { icon: "fas fa-hand-holding-usd", title: "Financial Security", desc: " In the unfortunate event of accidental death or major disability, the insured’s family receives a lump sum payout, ensuring continued financial stability during difficulty." },
      { icon: "fas fa-expand-arrows-alt", title: "Scalable Plans", desc: " These plans can be tailored based on employee categories, coverage needs or add-on benefits like medical expense reimbursements or education support for dependents." }
    ],
    
    faq:[
  { question: "What does accidental insurance cover?", answer: "It covers death or disability due to an accident." },
  { question: "Do I need this if I already have health insurance?", answer: "It provides added protection focused only on accidents." },
  { question: "What is Group Personal Accident Insurance?", answer: "Group Personal Accident Insurance is a policy taken by employers or organizations to provide accident coverage to a group of individuals, typically employees. It offers financial protection in case of accidental death, disability or injury, ensuring the well-being of employees and their families during emergencies." },
  { question: "Who can be covered under this policy?", answer: "Any organization—corporate, NGO, educational institute or association—can purchase this policy for its members or employees. Coverage is available for permanent, contractual or even temporary staff, depending on the insurer's terms and the organization's requirements." },
  { question: "What does the policy typically cover?", answer: "The standard coverage includes Accidental Death, Permanent Total Disability (PTD), Permanent Partial Disability (PPD) and Temporary Total Disability (TTD). Some insurers may also offer additional covers like medical expense reimbursement, ambulance charges and education benefit for children of the insured." },
  { question: "Is there a medical check-up required to avail the policy?", answer: "Generally, no pre-policy medical check-up is required for Group Personal Accident Insurance, especially for younger employees or lower sum insured categories. However, insurers may evaluate the health condition or occupation type in high-risk professions before offering coverage." },
  { question: "Can the policy be customized for different employee grades?", answer: "Yes, one of the advantages of Group Personal Accident Insurance is its flexibility. Employers can structure the policy with different coverage amounts or benefits based on employee levels, job roles or risk exposure—making it both fair and efficient." }
],

    resources: [
      {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
        title: "Accident Claims Simplified",
        description: "Understand how to claim accident insurance smoothly.",
        link: "#"
      },
       {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
        title: "Accident Claims Simplified",
        description: "Understand how to claim accident insurance smoothly.",
        link: "#"
      },
       {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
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
      title: "Extra Health Coverage, Extra Care",
      subtitle: "Top-Up Health Plans to Safeguard Your Team’s Health",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
    },
    plans: [
      {
    title: 'ManipalCigna',
    subtitle: 'ProHealth Group Top-Up',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹900/year*',
    coverage: '₹3–20 Lakhs',
    details: [
      'High sum insured options for extended health coverage',
      'Coverage for pre- & post-hospitalization expenses',
      'Daycare procedures and organ donor expenses covered',
      'Cashless treatment at 6,500+ network hospitals',
      'Tax benefits under Section 80D',

    ],
  },
   {
    title: 'Niva Bupa',
    subtitle: 'Health Recharge Top-Up Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1100/year*',
    coverage: ' ₹5–25 Lakhs  ',
    details: [
      'Recharge benefit: reinstates sum insured after exhaustion',
      'Covers AYUSH treatments and modern procedures',
      'Pre-existing diseases covered after 12 months',
      'No room rent cap; full hospital bill coverage',
      'Cashless treatment in 10,000+ hospitals',

    ],
  },
   {
    title: 'Reliance General ',
    subtitle: 'Group Super Top-Up Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹850/year*',
    coverage: '₹3–30 Lakhs ',
    details: [
      'Affordable premiums for large employee groups',
      'Coverage starts after deductible threshold is crossed',
      'In-patient hospitalization, ICU & daycare included',
      'Maternity & newborn cover (optional)',
      'Seamless claim support and fast approvals',

    ],
  },
   {
    title: 'Care Health Insurance',
    subtitle: 'Enhance Group Plan',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1200/year*',
    coverage: ' ₹5–50 Lakhs',
    details: [
      'Pocket-friendly plan to extend base health insurance',
      'Customizable deductible and sum insured options',
      'Covers advanced medical treatments and surgeries',
      'Smooth onboarding for corporates and SMEs',
      'Includes pre-existing disease cover after waiting period',

    ],
  },
   {
    title: 'Aditya Birla Health',
    subtitle: 'Activ Health Group Top-Up',
    icon: 'fas fa-star',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#2D3691]',
    tags: [
      { text: '₹2–15 Lakhs', bg: 'bg-blue-100', color: 'text-blue-800' },
      { text: '₹475/month*', bg: 'bg-green-100', color: 'text-green-800' },
    ],
    starting: '₹1000/year*',
    coverage: ' ₹5–40 Lakhs',
    details: [
      'Wellness rewards for maintaining good health',
      'Hospitalization + chronic illness support',
      'Option to include OPD and maternity benefits',
      'Health returns that reduce renewal premium',
      'Large hospital network for cashless claims',

    ],
  },
  
    ],
    keyBenefits: [
      { icon: "fas fa-layer-group", title: "Enhanced Coverage at Low Cost", desc: "Higher coverage limits at a lower premium for big medical expenses." },
      { icon: "fas fa-wallet", title: "Ideal for High Medical Bills", desc: "Covers costs beyond your base plan after a deductible is met." },
      { icon: "fas fa-sliders-h", title: "Flexible Deductible Options", desc: "Customize your plan with various deductible options to suit your needs." }
    ],
    faq:[
  { question: "What is a Top-up Health plan?", answer: "It is an additional policy that covers expenses after a deductible amount from your base policy." },
  { question: "Who should buy a top-up?", answer: "Anyone who wants more health coverage without increasing base policy premium." },
  { question: "What is a top-up health insurance plan in group insurance?", answer: "A top-up health insurance plan provides additional coverage beyond your base group health policy, offering extra protection at an affordable premium." },
  { question: "Who should opt for a top-up health insurance plan in group insurance?", answer: "Employees seeking more coverage for major medical expenses or those with a high deductible in their base plan should consider opting for a top-up." },
  { question: "How does the deductible work in a top-up plan of group insurance?", answer: "A deductible is the amount you must pay out of pocket before the top-up policy begins to cover additional medical expenses." },
  { question: "Can I use the top-up policy if my base policy is exhausted in group insurance?", answer: "Yes, the top-up policy kicks in once your base health insurance policy limit is exhausted, after the deductible is met." },
  { question: "Is the premium for top-up plans tax-deductible in group insurance?", answer: "Yes, the premium paid for top-up health plans may be eligible for tax deductions, depending on local tax laws." }
]
,
    resources: [
      {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
        title: "Why Top-Up Plans Matter",
        description: "Understand the value of top-up insurance in uncertain times.",
        link: "#"
      },
      {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
        title: "Top-up vs Super Top-up",
        description: "Know the difference between top-up and super top-up plans.",
        link: "#"
      },
        {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
        title: "Top-up vs Super Top-up",
        description: "Know the difference between top-up and super top-up plans.",
        link: "#"
      }
    ]
  }

};

export default plansData;