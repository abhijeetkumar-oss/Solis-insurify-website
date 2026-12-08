// FAQ content for the six insurance category pages.
// Shared so the visible accordion and the FAQPage JSON-LD can never diverge:
// the components render these arrays, the page files feed the same arrays to schema.

export type Faq = { question: string; answer: string };

export const healthFaqs: Faq[] = [
  { question: "What is health insurance and how does it work?", answer: "Health insurance covers eligible hospitalisation and treatment costs up to a chosen sum insured, in exchange for a periodic premium. Depending on the plan, it may also cover pre- and post-hospitalisation expenses and listed day-care procedures." },
  { question: "What's the difference between an individual policy and a family floater?", answer: "An individual policy gives each person a separate sum insured. A family floater shares one sum insured across named family members." },
  { question: "How long is the waiting period for pre-existing conditions?", answer: "This varies by insurer and plan and is specified in your policy document, commonly in the range of 2 to 4 years." },
  { question: "What is a cashless claim?", answer: "The insurer settles the eligible bill directly with a network hospital. In reimbursement, you pay first and submit documents to the insurer." },
  { question: "What is co-payment?", answer: "Co-payment is the percentage of a claim that you bear yourself. It is common on senior-citizen plans and appears in the policy document." },
  { question: "What is a No Claim Bonus?", answer: "It is a benefit some insurers offer for a claim-free policy year, usually an increased sum insured or renewal benefit as specified in the policy terms." },
  { question: "Can I port my existing health policy?", answer: "Yes. Portability can carry forward eligible completed waiting periods, subject to IRDAI guidelines and the receiving insurer's underwriting." },
  { question: "Do I need a medical check-up?", answer: "This depends on your age, requested sum insured and the insurer's underwriting requirements." },
];

export const motorFaqs: Faq[] = [
  { question: "What is motor insurance?", answer: "Motor insurance is a financial safeguard for your vehicle. It protects you from expenses arising due to accidents, theft, natural disasters or third-party liabilities." },
  { question: "Is motor insurance mandatory in India?", answer: "Yes, third-party motor insurance is legally mandatory for all vehicles in India under the Motor Vehicles Act." },
  { question: "What is the difference between third-party and comprehensive insurance?", answer: "Third-party insurance covers only damages to others, while comprehensive insurance covers both third-party liabilities and damages to your own vehicle due to accidents, theft, fire or natural disasters." },
  { question: "How can I renew my motor insurance policy?", answer: "You can renew it online or offline by providing your policy details, selecting coverage and making the payment before the expiry date." },
  { question: " What documents are needed to file a motor insurance claim?", answer: "Generally, you need your insurance policy, vehicle registration certificate, driving license, FIR (if applicable) and claim form." },
  { question: "Can I transfer my no-claim bonus (NCB) to a new vehicle?", answer: "Yes, NCB is linked to the policyholder, not the vehicle and can be transferred when you buy a new car or switch insurers." },
];

export const lifeFaqs: Faq[] = [
  { question: "What is life insurance and how does it work?", answer: "Life insurance is a policy under which you pay a premium and the insurer pays a sum assured to your nominee if you pass away during the policy term. Some plan types also offer a maturity or survival benefit if you outlive the term." },
  { question: "What's the difference between term insurance and a ULIP?", answer: "Term insurance is pure protection, with no payout if you outlive the term. A ULIP combines life cover with market-linked investment, so its maturity value depends on fund performance and is subject to market risk." },
  { question: "How much life cover do I need?", answer: "There's no single fixed figure. A sensible sum assured is generally sized around your income, outstanding loans, number of dependants and future goals like a child's education." },
  { question: "Are life insurance premiums and payouts eligible for tax benefits?", answer: "Premiums may qualify for a deduction under Section 80C under the old tax regime, and payouts may be exempt under Section 10(10D), both subject to conditions set out in the Income Tax Act." },
  { question: "What documents are usually needed to raise a life insurance claim?", answer: "Typically the claim form, original policy document, death certificate, and the nominee's identity and bank details. The exact list can vary by insurer and cause of death." },
  { question: "Can I add riders to a life insurance policy?", answer: "Many insurers offer optional riders, such as critical illness or accidental benefit riders, usually at an additional cost. Availability and terms vary by insurer and base plan." },
  { question: "Who needs life insurance?", answer: "Anyone with financial dependants, a loan, or a business obligation that would fall on someone else in their absence generally has a reason to consider life cover." },
  { question: "Is a ULIP's return guaranteed?", answer: "No. A ULIP's premium is subject to investment risk, and the fund value can go up or down depending on market performance. Past performance is not indicative of future results." },
  { question: "Can I change my nominee after buying a policy?", answer: "Yes. Most insurers allow you to update nominee details during the policy term. Keeping this current is worth checking after a major life change." },
];

export const travelFaqs: Faq[] = [
  {
    question: "What is covered under a travel insurance policy?",
    answer: "Travel insurance typically covers medical emergencies, trip cancellations or interruptions, lost baggage, travel delays, personal accidents and passport loss. The coverage varies based on the type of plan you choose.",
  },
  {
    question: "Is travel insurance mandatory for international trips?",
    answer: "Yes, many countries including Schengen, USA, UK and Canada require travel insurance for visa approval. It also ensures you're not financially burdened in case of unexpected events abroad.",
  },
  {
    question: "Can I buy travel insurance after starting my trip?",
    answer: "No, travel insurance must be purchased before your journey begins. Buying after departure may invalidate coverage or restrict claim eligibility.",
  },
  {
    question: "Does travel insurance cover COVID-19?",
    answer: "Yes, most modern travel insurance policies include COVID-19 coverage, including quarantine costs, trip cancellations due to positive results and emergency medical care (subject to policy terms).",
  },
  {
    question: "How do I file a travel insurance claim?",
    answer: "You can file a claim online or via the insurer’s helpline. Keep your documents—boarding pass, bills, ID proof and policy number—ready. Our team at Solis Insurify can assist you with the process end-to-end.",
  },
  {
    question: "Can I extend my travel insurance coverage during the trip?",
    answer: "Yes, many insurers allow policy extensions if requested before the current policy expires. However, you must not have any pending claims or ongoing emergencies.",
  },
];

export const groupFaqs: Faq[] = [
  {
    question: "What is Group Insurance?",
    answer: "Group insurance provides coverage to a group of people—usually employees—under a single policy, offering uniform benefits at reduced costs.",
  },
  {
    question: "Who is eligible for group insurance policies?",
    answer: "Employees of a company, members of an organization or professional groups are typically eligible for group insurance coverage.",
  },
  {
    question: "Can we customize group insurance plans?",
    answer: "Yes, group insurance plans can be tailored with add-ons and coverage options to suit your team’s specific needs.",
  },
  {
    question: "What are the tax benefits of group insurance for employers?",
    answer: "Premiums paid for group insurance are usually considered a business expense and may be eligible for tax deductions.",
  },
  {
    question: "How is the premium calculated in group insurance?",
    answer: "Premiums are based on group size, age distribution, coverage type and claim history, often resulting in lower per-person costs.",
  },
  {
    question: "How do claims work under group insurance?",
    answer: "Employees can file claims directly with the insurer or through a TPA, with support from the employer for documentation and processing.",
  },
];

export const personalAccidentFaqs: Faq[] = [
  { question: "What is Personal Accident Insurance and why do I need it?", answer: "Personal Accident Insurance provides financial compensation in case of death or disability due to an accident. It acts as a crucial safety net for your family, ensuring financial stability during unexpected mishaps." },
  { question: "What types of disabilities are covered under this policy?", answer: "Our policy covers Permanent Total Disability, Permanent Partial Disability and Temporary Total Disability caused solely by accidents. Each type of claim is paid based on the extent of impairment as per the terms and conditions." },
  { question: "Does the insurance cover natural death or illness?", answer: "No, Personal Accident Insurance strictly covers injuries and outcomes resulting from accidents only. Natural death, illnesses or pre-existing conditions are not included." },
  { question: "Can I buy this policy for my family or employees?", answer: "Yes, we offer both family and group policies. You can secure your spouse, children or employees under a single comprehensive plan with tailored benefits." },
  { question: "Is hospitalization mandatory to claim the insurance benefit?", answer: "Not always. For death or permanent disabilities, hospitalization is not mandatory. However, in cases of temporary disability or medical reimbursement (if opted), hospital records may be required." },
  { question: "What is the claim process for Personal Accident Insurance?", answer: "To file a claim, notify us immediately after the accident. Submit necessary documents such as FIR, medical reports, disability certificate and claim form. Our team will guide you throughout the process for a hassle-free settlement." },
];
