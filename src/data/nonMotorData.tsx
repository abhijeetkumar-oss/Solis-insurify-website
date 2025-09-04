// src/data/nonMotorData.ts
import ShopInsurance from "../../public/images/Shop-Insurance.png";
import JewelryInsurance from "../../public/images/Jewelry-Shop-Insurance.png";
import CoverageForValuable from "../../public/images/Coverage-for-valuable-documents.png";
import MarineInsurance from "../../public/images/marine.png";
import HomeSecureInsurance from "../../public/images/homesecure.png";
import AgricultureInsurance from "../../public/images/Agriculture-Insurance.png";
import CreditInsurance from "../../public/images/Credit-Insurance.png";
import CyberInsurance from "../../public/images/cyber.png";
import CattleInsurance from "../../public/images/Cattle-Insurance.png";
import PumpInsurance from "../../../public/images/pump.png";
import LegTunnelInsurance from "../../public/images/Leg-Tunnel-Work.png";
import WorkmanCompensation from "../../public/images/Workmen's-Compensation.png";
import ErrorsAndOmissions from "../../public/images/Errors-and-Omissions.png";
import PublicLiability from "../../public/images/Public-Liability-Insurance.png";
import BoilersAndMachinery from "../../public/images/Boilers-and-machinery.png";
import BusinessSurkshaPolicy from "../../public/images/Business-Suraksha-Policy.png";
import CropInsurancePolicy from "../../public/images/Crop-Insurance.png";
import STFIInsurance from "../../public/images/STFI-(Storm,-Tempest,-flood,-Inundation).png";
import FarmerPackageInsurance from "../../public/images/Farmer-Package-Policy.png";
import FidelityInsurance from "../../public/images/Fidelity-Insurance.png";
import PlantGlassInsurance from "../../public/images/Plant-Glass-Insurance-Policy.png";
import DelayInStartupInsurancePolicy from "../../public/images/Delay-in-startup-insurance.png";
import MultimediaLiability from "../../public/images/Multimedia-Liability-Insurance.png";
import ContractorInsurance from "../../public/images/Contractor-Plant-in-Machinery-Insurance.png";
import PoliticalInsurance from "../../public/images/Political-Risk-Policy.png";
import ElectionInsurance from "../../public/images/Election-All-Risk-Insurance.png";
import EarthquakeInsurance from "../../public/images/Earthquake-Volcanic-activity.png";
import MutualFundAssets from "../../public/images/Mutual-Funds-Assets.png";
import Kidnapransom from "../../public/images/kidnap.png";
import Fire from "../../public/images/fire.png";
import Professional from "../../public/images/Professional-Indemnity.png";
import Artinsurance from "../../public/images/Art-Insurance.png"

import type { StaticImageData } from 'next/image';

//keybenefit icons
import FireFinancial from '../../public/images/NonMotor Insurance/Fire Insurance/Financial-Security.png';
import FireBusiness from '../../public/images/NonMotor Insurance/Fire Insurance/Business-Continuity.png';
import FirePeace from '../../public/images/NonMotor Insurance/Fire Insurance/Peace-of-Mind.png';

import MarineCargo from '../../public/images/NonMotor Insurance/Marine Insurance/Cargo-&-Vessel-Protection.png';
import MarineLiability from '../../public/images/NonMotor Insurance/Marine Insurance/Liability-Coverage.png';
import MarineConfidence from '../../public/images/NonMotor Insurance/Marine Insurance/Trade-with-Confidence.png';

import HomeProtection from '../../public/images/NonMotor Insurance/Home Secure Insurance/All-Round-Protection.png';
import HomeRelief from '../../public/images/NonMotor Insurance/Home Secure Insurance/Financial-Relief.png';
import HomeClaims from '../../public/images/NonMotor Insurance/Home Secure Insurance/Easy-Claims.png';

import CreditPayment from '../../public/images/NonMotor Insurance/Credit Insurance/Protects-Against-Non-Payment.png';
import CreditCash from '../../public/images/NonMotor Insurance/Credit Insurance/Improves-Cash-Flow.png';
import CreditGrowth from '../../public/images/NonMotor Insurance/Credit Insurance/Enables Safer Growth.png';

import CyberBreach from '../../public/images/NonMotor Insurance/Cyber Risk Insurance/Data-Breach-Protection.png';
import CyberLegal from '../../public/images/NonMotor Insurance/Cyber Risk Insurance/Legal-&-Regulatory-Support.png';
import CyberResponse from '../../public/images/NonMotor Insurance/Cyber Risk Insurance/Rapid-Response.png';

import ProffessionalLegal from '../../public/images/NonMotor Insurance/Professional Indemnity Insurance/Legal-Compliance.png';
import ProffessionalFinance from '../../public/images/NonMotor Insurance/Professional Indemnity Insurance/Financial-Security.png';
import ProffessionalReputation from '../../public/images/NonMotor Insurance/Professional Indemnity Insurance/Reputation-Protection.png';

import JewelryProtection from '../../public/images/NonMotor Insurance/Jewelry Shop Insurance/Comprehensive-Protection.png';
import JewelryCoverage from '../../public/images/NonMotor Insurance/Jewelry Shop Insurance/Employee Dishonesty Coverage.png';
import JewelryOptions from '../../public/images/NonMotor Insurance/Jewelry Shop Insurance/Tailored-Options.png';

import ShopProtection from '../../public/images/NonMotor Insurance/Shop Insurance/Asset-Protection.png';
import ShopLiability from '../../public/images/NonMotor Insurance/Shop Insurance/Liability-Coverage.png';
import ShopContinuity from '../../public/images/NonMotor Insurance/Shop Insurance/Business-Continuity.png';

import BoilerBreakdown from '../../public/images/NonMotor Insurance/Boilers & Machinery Insurance/Covers-Sudden-Equipment-Breakdown.png';
import BoilerDowntime from '../../public/images/NonMotor Insurance/Boilers & Machinery Insurance/Minimises-Business-Downtime.png';
import BoilerRepair from '../../public/images/NonMotor Insurance/Boilers & Machinery Insurance/Covers-Repair-&-Replacement-Costs.png';

import ErrorLegal from '../../public/images/NonMotor Insurance/Errors & Omissions (E&O) Insurance/Covers-Legal-Defence-Costs.png';
import ErrorProtection from '../../public/images/NonMotor Insurance/Errors & Omissions (E&O) Insurance/Protection-Against-Negligence-Claims.png';
import ErrorFinance from '../../public/images/NonMotor Insurance/Errors & Omissions (E&O) Insurance/Financial-Loss-Coverage.png';

import Workmencovers from '../../public/images/NonMotor Insurance/Workmen’s Compensation Insurance/Covers Workplace Injuries.png';
import WorkmenBenefits from '../../public/images/NonMotor Insurance/Workmen’s Compensation Insurance/Disability Benefits.png';
import WorkmenLegal from '../../public/images/NonMotor Insurance/Workmen’s Compensation Insurance/Legal-Liability-Coverage.png';

import CattleDeath from '../../public/images/NonMotor Insurance/Cattle Insurance/Covers-Death-&-Disease-Losses.png';
import CattleIncome from '../../public/images/NonMotor Insurance/Cattle Insurance/Safeguards-Farmer-Income.png';
import CattlePrem from '../../public/images/NonMotor Insurance/Cattle Insurance/Affordable-Premiums.png';

import StfiFinance from '../../public/images/NonMotor Insurance/STFI (Storm, Tempest, Flood, Inundation) Insurance/Financial Protection.png';
import StfiPeace from '../../public/images/NonMotor Insurance/STFI (Storm, Tempest, Flood, Inundation) Insurance/Peace-of-Mind.png';
import StfiRecovery from '../../public/images/NonMotor Insurance/STFI (Storm, Tempest, Flood, Inundation) Insurance/Quick-Recovery.png';

import EarthDamage from '../../public/images/NonMotor Insurance/Earthquake & Volcanic Activity Insurance/Property-Damage-Coverage.png';
import EarthProtection from '../../public/images/NonMotor Insurance/Earthquake & Volcanic Activity Insurance/Contents-Protection.png';
import EarthExpenses from '../../public/images/NonMotor Insurance/Earthquake & Volcanic Activity Insurance/Temporary-Living-Expenses.png';

import TunnelAccess from '../../public/images/NonMotor Insurance/Leg Tunnel Work Insurance/Efficient-Underground-Access.png';
import TunnelSafety from '../../public/images/NonMotor Insurance/Leg Tunnel Work Insurance/Improved-Worker-Safety.png';
import TunnelCritical from '../../public/images/NonMotor Insurance/Leg Tunnel Work Insurance/Supports-Critical-Infrastructure.png';

import ValuableLoss from '../../public/images/NonMotor Insurance/Coverage for valuable documents/Protection-Against-Loss-or-Damage.png';
import ValuableRecovery from '../../public/images/NonMotor Insurance/Coverage for valuable documents/Restoration-and-Recovery.png';
import ValuablePeace from '../../public/images/NonMotor Insurance/Coverage for valuable documents/Peace-of-Mind.png';

import PlantProtection from '../../public/images/NonMotor Insurance/Contractors Plant & Machinery Insurance/All-Risk-Protection.png';
import PlantMinimises from '../../public/images/NonMotor Insurance/Contractors Plant & Machinery Insurance/Minimized-Downtime.png';
import PlantOnsite from '../../public/images/NonMotor Insurance/Contractors Plant & Machinery Insurance/On-Site-&-Transit-Coverage.png';

import PublicCover from '../../public/images/NonMotor Insurance/Public Liability Insurance/Covers-Third-Party-Injuries.png';
import PublicLegal from '../../public/images/NonMotor Insurance/Public Liability Insurance/Legal Expense Coverage.png';
import PublicDamage from '../../public/images/NonMotor Insurance/Public Liability Insurance/Property-Damage-Protection.png';

import AgriCoverage from '../../public/images/NonMotor Insurance/Agriculture Pump Set Policy/Comprehensive Coverage.png';
import AgriPre from '../../public/images/NonMotor Insurance/Agriculture Pump Set Policy/Affordable-Premiums.png';
import AgriOpt from '../../public/images/NonMotor Insurance/Agriculture Pump Set Policy/Continuous-Operations.png';

import Carcoverage from '../../public/images/NonMotor Insurance/Contractor All Risk Insurance/Comprehensive Project Coverage.png';
import CarPro from '../../public/images/NonMotor Insurance/Contractor All Risk Insurance/Third-Party Liability Protection.png';
import CarLoss from '../../public/images/NonMotor Insurance/Contractor All Risk Insurance/Minimized Financial Loss.png';

import EarCov from '../../public/images/NonMotor Insurance/Election All Risk Insurance/Coverage-for-Equipment-&-Setup.png';
import EarLiab from '../../public/images/NonMotor Insurance/Election All Risk Insurance/Liability Protection.png';
import EarAcc from '../../public/images/NonMotor Insurance/Election All Risk Insurance/Accident-&-Transit-Cover.png';

import FidelityPro from '../../public/images/NonMotor Insurance/Fidelity Insurance/Financial Protection.png';
import FidelityPeace from '../../public/images/NonMotor Insurance/Fidelity Insurance/Peace-of-Mind.png';
import FidelityCov from '../../public/images/NonMotor Insurance/Fidelity Insurance/Comprehensive Coverage.png';

import MultimediaPro from '../../public/images/NonMotor Insurance/Multimedia Liability Insurance/Defamation-Protection.png';
import MultimediaCopy from '../../public/images/NonMotor Insurance/Multimedia Liability Insurance/Copyright-&-Trademark-Coverage.png';
import MultimediaRisk from '../../public/images/NonMotor Insurance/Multimedia Liability Insurance/Comprehensive-Media-Risk.png';

import PlateClaims from '../../public/images/NonMotor Insurance/Plate Glass Insurance Policy/Fast-Claims.png';
import PlateProtection from '../../public/images/NonMotor Insurance/Plate Glass Insurance Policy/Tempered-Protection.png';
import PlateMinimal from '../../public/images/NonMotor Insurance/Plate Glass Insurance Policy/Minimal-Downtime.png';

import KidnapPro from '../../public/images/NonMotor Insurance/Kidnap, Ransom & Extortion Policy/Financial Protection.png';
import KidnapCrisis from '../../public/images/NonMotor Insurance/Kidnap, Ransom & Extortion Policy/Crisis-Response-Support.png';
import KidnapGlobal from '../../public/images/NonMotor Insurance/Kidnap, Ransom & Extortion Policy/Global-Coverage.png';

import CropFinance from '../../public/images/NonMotor Insurance/Crop Insurance Policy/Financial-Security.png';
import CropRisk from '../../public/images/NonMotor Insurance/Crop Insurance Policy/Risk-Mitigation.png';
import CropPeace from '../../public/images/NonMotor Insurance/Crop Insurance Policy/Peace-of-Mind.png';

import ArtLoss from '../../public/images/NonMotor Insurance/Art Insurance Policy/Loss-&-Theft-Protection.png';
import ArtCoverage from '../../public/images/NonMotor Insurance/Art Insurance Policy/Restoration-Coverage.png';
import ArtGlobal from '../../public/images/NonMotor Insurance/Art Insurance Policy/Global-Coverage.png';

import FarmerCov from '../../public/images/NonMotor Insurance/Farmer Package Policy/All-in-One-Coverage.png';
import FarmerRisk from '../../public/images/NonMotor Insurance/Farmer Package Policy/Risk-Mitigation.png';
import FarmerOptions from '../../public/images/NonMotor Insurance/Farmer Package Policy/Flexible-Options.png';

import SurakshaCover from '../../public/images/NonMotor Insurance/Business Suraksha Policy/Covers-Fire,-Theft-&-Natural-Calamities.png';
import SurakshaPro from '../../public/images/NonMotor Insurance/Business Suraksha Policy/Protects-Stock-&-Machinery.png';
import SurakshaLiability from '../../public/images/NonMotor Insurance/Business Suraksha Policy/Liability Protection.png';

import PoliticalPro from '../../public/images/NonMotor Insurance/Political Risk Policy/Protection-Against-Political-Instability.png'
import PoliticalMin from '../../public/images/NonMotor Insurance/Political Risk Policy/Minimizes-Business-Interruptions.png'
import PoliticalSafe from '../../public/images/NonMotor Insurance/Political Risk Policy/Safeguards-Investments.png'

import MutualBoost from '../../public/images/NonMotor Insurance/Mutual Fund Assets Insurance/Boosts-Investor-Trust.png'
import MutualRisk from '../../public/images/NonMotor Insurance/Mutual Fund Assets Insurance/Covers-Non‑Market-Risks.png'
import MutualBusiness from '../../public/images/NonMotor Insurance/Mutual Fund Assets Insurance/Ensures Business Continuity.png'

import DelayRev from '../../public/images/NonMotor Insurance/Delay in Startup Insurance/Covers Revenue Loss.png'
import DelayMarine from '../../public/images/NonMotor Insurance/Delay in Startup Insurance/Linked-to-Marine-Cargo-Risks.png'
import DelayTrack from '../../public/images/NonMotor Insurance/Delay in Startup Insurance/Keeps-Projects-on-Track.png'

export interface InsurancePage {
    title: string;
    content: string;
}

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
    subtitle?: string;
}

export interface KeyBenefit {
    image?: StaticImageData;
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
    icon?: any;
    description: string;
    hero: HeroData;

    plans: Plan[];
    keyBenefits: KeyBenefit[];
    faq: FaqItem[];
    resources: Resource[];
    subheading?: string;
    content: string;

    // ✅ SEO fields
    metaTitle?: string;
    metaDescription?: string;
    canonical?: string;
    robots?: string;
    schema?: Record<string, any>;
}

// Ensure all entries use the same shape (PlanData) since you render <PlansSection {...data} />
export const nonMotorPages: Record<string, PlanData> = {

    "fire-insurance": {
        title: "Fire Insurance",
        icon: Fire,
        description: "Secure your assets against fire with comprehensive coverage for your home, office or business.",
        hero: {
            title: "Secure Your Assets Against Fire",
            subtitle: "Get comprehensive coverage against fire damage for your home, office or business",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Protect your property and livelihood from the financial impact of fire damage.",

        plans: [
            {
                title: "IFFCO Tokio",
                subtitle: "Bharat Griha Raksha / Home Protector Plans",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹3–10 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹2,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹2,000/year*",
                coverage: "Up to ₹3–10 crore (structure & contents)",
                details: [
                    "Covers fire, allied perils, STFI, earthquake & terrorism",
                    "Auto-escalation of sum insured by 10% annually",
                    "Reinstatement value basis; no under-insurance",
                    "Debris removal & professional fees included",
                    "Covers contents including valuables & electronics",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Bharat Flexi Griha Raksha",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹10 Lakh + Structure", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹7,175", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Depends on sum insured, property type, location, construction material, safety features",
                coverage: "Up to ₹10 lakh (contents) + structure value",
                details: [
                    "Structure + contents; contents auto-covered at 20% of structure sum insured",
                    "No average clause on contents; reinstatement value policy",
                    "Simplified, fixed-rate premiums",
                    "Automatic 10% escalation in cover",
                    "Nationwide survey network, streamlined claims",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: 'Householder’s Fire Policy',
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Tariff-Based Premium", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Custom Sum Insured", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff-based",
                coverage: "Based on declared building + contents value",
                details: [
                    "Covers fire & allied perils, gas explosion, electrical risks",
                    "Includes man-made perils (bursts, riots, short circuits)",
                    "Clear sectional coverage (structure + contents)",
                    "IRDAI-regulated premiums; broad national presence",
                    "Easy claim process and documentation",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: 'Home Protector (Fire & Allied Perils)',
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹2 Crore Structure", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹956/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹956/year*",
                coverage: "Up to ₹2 crore (structure) + ₹1 crore (contents)",
                details: [
                    "Covers fire, STFI, earthquake, landslide, terrorism",
                    "Replacement or market-value cover",
                    "Long-term policies up to 20 yrs with discounts",
                    "Bundle discounts for structure + contents",
                    "Tech-aided risk surveys for faster claims",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Standard Fire & Special Perils (Home Protector)",
                icon: "Hdfcergo",
                iconBg: "bg-blue-100",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹10 Crore Structure", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹956/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹956/year*",
                coverage: "Up to ₹10 crore (structure) + ₹25 lakh (contents)",
                details: [
                    "Covers fire + special perils: STFI, earthquake, etc.",
                    "Add-ons: debris removal, professional fees, earthquake",
                    "10% annual auto-escalation",
                    "Up to 15-year policies with 50% discount",
                    "Safety feature discounts reduce premium",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Standard Fire & Special Perils Policy",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Flexible Coverage", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Tariff-Based", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff-based",
                coverage: "Per declared property value; All-India Fire Tariff",
                details: [
                    "Covers fire, storm, lightning, explosion & allied perils",
                    "Add-ons for legal liability, burglary & public liability",
                    "IRDAI-approved, with robust claim settlement",
                    "Flexible coverage aligned to property value",
                    "Extensive regional offices ensure strong support",
                ],
            },
        ],
        keyBenefits: [
            { image: FireFinancial, title: "Financial Safety", desc: "Covers repair or replacement of fire-damaged property." },
            { image: FireBusiness, title: "Business Continuity", desc: "Supports income recovery and operation restart." },
            { image: FirePeace, title: "Peace of Mind", desc: "Protection against unexpected fire losses." },
        ],
        faq: [
            { question: "What is fire insurance?", answer: "Fire insurance refers to protection against the damage caused to the assets due to fire. It helps to safeguard from losses and damages caused by fire." },
            { question: "What are the benefits of fire insurance?", answer: "It offers financial protection, business continuity and peace of mind." },
            { question: "What are the various types of fire insurance?", answer: "Specific Policy, Average Policy, Floating Policy, Comprehensive Policy, Replacement Policy, Standard Fire and Allied Perils Policy." },
            { question: "What are the steps involved in claiming fire insurance?", answer: "The steps involved in claiming fire insurance are to inform the insurance company immediately after the mishap, provide necessary documents along with a detailed claim form, enclose proof(s) of damage, cooperate with the assessor at the time of assessment and follow up with the insurance company." },
            { question: "Why renew fire insurance before expiry?", answer: "Renewing at least 30 days before expiry ensures uninterrupted protection and services." },
        ],
        resources: [
            {
                image: "https://plus.unsplash.com/premium_photo-1682097265453-2f1b6861019c?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Fire Safety Tips",
                description: "Learn how to prevent fire incidents and protect your assets.",
                link: "#",
            },
            {
                image: "https://plus.unsplash.com/premium_photo-1682097265453-2f1b6861019c?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Fire Safety Tips",
                description: "Learn how to prevent fire incidents and protect your assets.",
                link: "#",
            },
            {
                image: "https://plus.unsplash.com/premium_photo-1682097265453-2f1b6861019c?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Fire Safety Tips",
                description: "Learn how to prevent fire incidents and protect your assets.",
                link: "#",
            },
        ],
        content: "Comprehensive fire insurance plans to protect your home, office or business from fire-related losses.",
        // ✅ SEO
        metaTitle: "Fire Insurance Plans for Homes & Businesses | Solis Insurify",
        metaDescription:
            "Protect your property from fire damage with customized insurance from Solis Insurify. Get best premiums and quick claim support.",
        canonical: "https://www.solisinsurify.com/fire-insurance",
        robots: "index, follow",
        schema: {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Solis Insurify",
            alternateName: "SolisInsurify",
            url: "https://www.solisinsurify.com",
            logo: "https://www.ourdomain.com/path-to-logo.png",
            description:
                "Solis Insurify offers life, health, motor, travel, business and group insurance plans at the best rates. Get quick quotes, expert advice and hassle-free claims support.",
            contactPoint: [
                {
                    "@type": "ContactPoint",
                    telephone: "+91-9899476000",
                    contactType: "customer service",
                    areaServed: "IN",
                    availableLanguage: ["English", "Hindi"],
                },
            ],
            address: {
                "@type": "PostalAddress",
                streetAddress: "Plot No 127, Sector 44 Rd, Sector 44",
                addressLocality: "Gurugram",
                addressRegion: "Haryana",
                postalCode: "122003",
                addressCountry: "IN",
            },
            sameAs: [
                "https://www.facebook.com/solisinsurify",
                "https://www.instagram.com/solisinsurify",
                "https://www.linkedin.com/company/solis-insurify",
                "https://x.com/SolisInsurify",
            ],
        }
    },
    "marine-insurance": {
        title: "Marine Insurance",
        icon: MarineInsurance,
        description: "Protect your goods and vessels from losses during transit over sea, air or land.",
        hero: {
            title: "Secure Your Voyage with Trusted Marine Insurance",
            subtitle: "Coverage for cargo, vessels and maritime risks — peace of mind from port to port",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        // subheading: "Ensure uninterrupted trade and secure your shipments from financial risks during transit.",
        plans: [
            {
                title: "IFFCO Tokio",
                subtitle: "Specific Voyage Marine Cargo Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Single & Open Cover Options", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Custom Premiums", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Varies—based on cargo type, route, declared value",
                coverage: "Single transit (value declared per shipment)",
                details: [
                    'Covers single‐voyage cargo against collision, sinking, fire, jettison, etc.',
                    'Add‑ons available: war, strikes, riots, civil commotion',
                    'Protects legal liability of freight forwarders (MMTO liability)',
                    'Coverage from origin to final destination',
                    'Customizable per cargo type, mode, geography',

                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Marine Cargo Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Vessels & Machinery", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Custom Sum Insured", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff‑based—calculated using industry norms (e.g., 0.12–0.25% of cargo value)",
                coverage: "Loss or damage to vessels, machinery and related interests",
                details: [
                    'Covers fire, explosion, hijack, theft, water damage, handling losses',
                    'Applies across transportation modes (road, rail, sea, air)',
                    'Tailored for domestic & cargo‑handling businesses',
                    'Covers loading/unloading mishaps',
                    'Flexible add-ons for riot/strikes and other perils',
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Marine Open/Transit Cargo Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Domestic & International", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Custom Premiums", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff‑based—typically 0.10–0.30% of annual declared turnover",
                coverage: " Up to declared annual shipment value",
                details: [
                    'Covers multi-mode cargo hazards: fire, theft, accidents, water ingress',
                    'Single annual policy with periodic voyage declarations',
                    'Shields against loading/unloading damage and hijack',
                    'War & strike risks available via extensions',
                    'Ideal for regular shippers—no need per‑shipment buy',
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Marine Transit & Marine Open Policy",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹50 Crore Sum Insured", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Flexible Cover Options", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Basic at tariff rates, All‑Risk slightly higher; ~0.15–0.35% of cargo value depending on risk",
                coverage: "Specific Voyage: per‑shipment declared value",
                details: [
                    ' Guards cargo during transit for fire, explosion, theft, hijack, water ingress, loading/unloading damage',
                    'Choose between single‑transit (“Specific Voyage”) or annual “Open” policy',
                    'Covers natural disasters including earthquake, volcanic eruption',
                    'All‑Risk or Basic plan options tailored to needs ',
                    '24×7 support, customizable coverage, hassle‑free claims',
                    'Open Policy: annual sum, unlimited voyages until limit',
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Marine Cargo Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Hull & Cargo Combined", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Tailored Premiums", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff‑based—typically ~0.12–0.30% of cargo value",
                coverage: "Up to declared value per voyage or annually",
                details: [
                    'Covers fire, explosion, theft, water damage, loading/unloading errors',
                    'Applicable for domestic and international cargo via road, rail, sea, air',
                    'War-risk and strike extensions',
                    'Offers annual or single-voyage coverage',
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Standard Marine Cargo Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Hull, Cargo, & Liability", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "IRDAI Approved", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff-based",
                coverage: "Based on declared per‑voyage or annual value",
                details: [
                    ' Insures cargo in transit: fire, theft, hijack, explosion, water damage',
                    'Applicable across transport mediums in India & abroad',
                    'Extensions available for SRCC, war, nuclear risks',
                    'Annual open policy option—multiple voyages, single policy',
                    'IRDAI‑regulated, trustworthy claims handling',

                ],
            },
        ],
        keyBenefits: [
            { image: MarineCargo, title: "Cargo & Vessel Protection", desc: "Covers loss or damage at sea." },
            { image: MarineLiability, title: "Liability Coverage", desc: "Shields you from third-party risks." },
            { image: MarineConfidence, title: "Trade with Confidence", desc: "Secure global shipments, worry-free." },
        ],
        faq: [
            { question: "What is marine insurance?", answer: "Marine insurance covers loss or damage to ships, cargo and transport involved in moving goods from origin to destination." },
            { question: "What does a marine insurance policy cover?", answer: "A marine insurance policy typically covers cargo loss or damage, ship damage, third-party liability and perils like fire, theft, sinking or collision." },
            { question: "What is the difference between marine and cargo insurance?", answer: "Marine insurance covers the ship, cargo and liability, while cargo insurance specifically focuses on protecting the goods in transit." },
            {
                question: "What are the types of marine insurance?", answer: `Hull Insurance – covers the ship/vessel.
Cargo Insurance – covers goods in transit.
Freight Insurance – protects loss of freight revenue.
Liability Insurance (Protection & Indemnity) – covers third-party risks.
` },
            {
                question: "What are the main features of marine insurance?", answer: `Coverage for sea and inland transit risks.
                Compensation for total or partial loss.
                 Customizable policies.
                     International validity.` },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1171&auto=format&fit=crop",
                title: "Marine Cargo Handling Tips",
                description: "Best practices for safe and secure cargo handling during shipment.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1171&auto=format&fit=crop",
                title: "Understanding Incoterms",
                description: "Learn the international commercial terms used in shipping and trade.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1171&auto=format&fit=crop",
                title: "Marine Insurance Basics",
                description: "Everything you need to know about marine insurance policies.",
                link: "#",
            },
        ],
        content: "Comprehensive marine insurance plans to protect your cargo, vessels and trade operations from transit-related risks.",
    },
    "home-secure-insurance": {
        title: "Home Secure Insurance",
        icon: HomeSecureInsurance,
        description: "Protect your home and belongings from fire, theft, natural disasters and accidental damage with comprehensive coverage.",
        hero: {
            title: "Protect Your Home, Safeguard Your Future",
            subtitle: "Comprehensive coverage against fire, theft, natural disasters and more",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Ensure complete protection for your property and possessions with all-round coverage.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "All-in-One Home Protector / Bharat Griha Raksha",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹3–10 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹2,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹2,000/year*",
                coverage: "Up to ₹3–10 crore (structure + contents)",
                details: [
                    "Covers fire, natural calamities (e.g., earthquake, flood) and man-made risks (theft, riots)",
                    "Wide asset coverage: building, appliances, gadgets, furniture, jewellery",
                    "Includes add-ons: debris removal, architect/surveyor fees, appliance breakdown",
                    "Auto-escalation of sum insured and coverage during weddings/relocations",
                    "Optional PA, public liability, burglary and baggage covers",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Griha Suvidha / Bharat Flexi Griha Raksha",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Contents ₹1–10 Lakh", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹7,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹7,000/year*",
                coverage: "Contents ₹1–10 lakh; structure per declared value",
                details: [
                    "Insures structure + contents (auto covers contents up to % of structure)",
                    "No averaging clause on contents; reinstatement value basis",
                    "Simplified premiums with fixed rate and 10% annual escalation",
                    "Auto-claim settlement for small claims (<₹20k)",
                    "Strong national presence for faster service",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Householder’s Fire & Allied Perils Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Tariff-Based Premium", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Custom Sum Insured", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff-based",
                coverage: "Based on declared structure + contents value",
                details: [
                    "Covers fire, lightning, explosion, riots, internet acts, burst pipes",
                    "Sectional clarity for building & contents coverage",
                    "IRDAI-regulated, predictable tariff",
                    "Simple documentation and pan-India claim support",
                    "Wide surveyor and branch network",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Home Secure (Fire & Allied Perils)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹2 Crore Structure", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹956/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹956/year*",
                coverage: "Up to ₹2 crore (structure) + ₹1 crore (contents)",
                details: [
                    "Covers fire + allied perils including STFI, earthquake, landslide, terrorism",
                    "Offers reinstatement or market value basis",
                    "Long-term policies (up to 20 yrs) with attractive discounts",
                    "Bundle savings for structure + contents",
                    "Satellite-aided risk surveys for quicker claim resolution",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Home Secure (Fire & Special Perils)",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹10 Crore Structure", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹956/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹956/year*",
                coverage: "Up to ₹10 crore (structure) + ₹25 lakh (contents)",
                details: [
                    "Covers fire & a wide range of perils: STFI, impact, earthquake (add-on)",
                    "Optional extensions: debris removal, architect fees, liability",
                    "Annual 10% auto-escalation of sum insured",
                    "Multi-year policies (up to 15 yrs) at discounted rates",
                    "Premium rebates for safety features (alarms, detectors)",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Standard Fire & Special Perils Policy",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Flexible Coverage", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Tariff-Based", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "Tariff-based",
                coverage: "Based on declared structure + contents value",
                details: [
                    "Covers fire, storm, lightning, explosion, earthquake, subsidence and more",
                    "Optional burglary, legal & public liability extensions",
                    "IRDAI tariff-driven for predictable premiums",
                    "Regional branch network ensures hassle-free claims",
                    "Flexible: choose declared sum based on property value",
                ],
            },
        ],
        keyBenefits: [
            { image: HomeProtection, title: "All-Round Protection", desc: "Covers home and belongings from fire, theft and disasters." },
            { image: HomeRelief, title: "Financial Relief", desc: "Reduces expenses during unexpected losses." },
            { image: HomeClaims, title: "Easy Claims", desc: "Quick claims and 24/7 online access." },
        ],
        faq: [
            { question: "What is Home Secure Insurance?", answer: "Home Secure Insurance protects your home and belongings from fire, theft, natural disasters and accidental damage." },
            { question: "What does Home Secure Insurance cover?", answer: "It typically covers: damage to the building (structure), loss or damage to home contents, fire, theft, storms, floods and other natural calamities, vandalism and accidental damage (optional)." },
            { question: "What is the difference between Home Insurance and Home Protection Insurance?", answer: "Both offer protection, but Home Insurance covers damage or loss due to specific risks, while Home Protection Insurance may include additional services like emergency repairs, legal cover or appliances breakdown." },
            { question: "Is there a home insurance discount for having a security system?", answer: "Yes, many insurers offer home insurance discounts if you install security systems like burglar alarms, smoke detectors, CCTV or smart locks." },
            { question: "Does Allstate or other insurers offer home insurance discounts for security systems?", answer: "Yes. For example, Allstate and several other providers offer lower premiums if you have qualified home security devices installed." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=1171&auto=format&fit=crop",
                title: "Home Safety Checklist",
                description: "A complete guide to keeping your home safe from common risks.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1171&auto=format&fit=crop",
                title: "Home Disaster Preparedness",
                description: "Learn how to prepare your home for natural disasters.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1171&auto=format&fit=crop",
                title: "Reducing Theft Risks",
                description: "Tips to minimize burglary and theft risks for your property.",
                link: "#",
            },
        ],
        content: "Comprehensive Home Secure Insurance plans to protect your property and belongings from fire, theft, natural disasters and accidental damage.",
    },
    "credit-insurance": {
        title: "Credit Insurance",
        icon: CreditInsurance,
        description: "Protect your business receivables from customer payment defaults and ensure uninterrupted cash flow.",
        hero: {
            title: "Protect Your Business from Customer Payment Defaults",
            subtitle: "Credit Insurance protects receivables, ensuring cash flow and growth",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Safeguard your receivables and expand your business with confidence.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Credit Insurance (Export & Domestic)",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to 100% Turnover Cover", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "% of Insured Turnover", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: " % of insured turnover",
                coverage: "Up to 100% of declared turnover per policy period",
                details: [
                    "Protects against buyer insolvency or delayed payments",
                    "Covers political risks (e.g., import license cancellation, moratorium)",
                    "Includes protracted default by government entities",
                    "Extends import credit risk protection",
                    "Backed by Coface’s global credit expertise",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Trade Credit Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Domestic & Export Receivables", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Tariff-Based Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.10% of turnover",
                coverage: "Declared per-shipment or total annual receivable",
                details: [
                    "Covers non-payment, insolvency, political events",
                    "Customizable for domestic or export receivables",
                    "Protects loading/unloading and transit for goods on credit",
                    "Tailored for regular exporters & distributors",
                    "Flexible single-shipment or annual cover",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Credit & Trade Receivables Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Annual Open Policy", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Tariff-Based", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.10% of credit turnover",
                coverage: "Up to declared annual receivables",
                details: [
                    "Guards against buyer insolvency and protracted defaults",
                    "Suitable for domestic and export credit sales",
                    "Annual open policy with periodic declarations",
                    "Optional coverage for riots, strikes, war perils",
                    "Simplified risk management for receivable portfolios",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Globalliance Credit Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to 90% Invoice Value", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "% of Insured Turnover", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "% of insured turnover",
                coverage: "Based on turnover; up to 90% invoice value",
                details: [
                    "Covers commercial default: non-payment, insolvency",
                    "Includes political risks: war, import cancellation, moratoria",
                    "Insures 70–90% of invoice value",
                    "Supports financing arrangements via insured receivables",
                    "Offers early-strike alerts to minimize exposure",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Credit Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Domestic & Export Credit Sales", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Tariff-Based", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.10% of sales",
                coverage: "Based on declared credit sales",
                details: [
                    "Guards against buyer default and insolvency",
                    "Covers export political risks (moratoria, cancellation)",
                    "Offers flexible single or annual transaction coverage",
                    "Monitors buyer risk for early alerts",
                    "Simplified claim settlements",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Credit/Receivables Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Domestic & Export Portfolios", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Tariff-Based", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.10% of credit turnover",
                coverage: "Declared turnover-based receivables",
                details: [
                    "Covers insolvency, non-payment, protracted default",
                    "Includes optional political-risk cover for exports",
                    "Suitable for domestic & export credit portfolios",
                    "Annual open cover—declare receivables as used",
                    "IRDAI-regulated, reliable claims via regional network",
                ],
            },
        ],
        keyBenefits: [
            { image: CreditPayment, title: "Protects Against Non-Payment", desc: "Covers losses from insolvency or defaults." },
            { image: CreditCash, title: "Improves Cash Flow", desc: "Ensures steady revenue despite payment delays." },
            { image: CreditGrowth, title: "Enables Safer Growth", desc: "Expand confidently with more credit offerings." },
        ],
        faq: [
            { question: "What is Credit Insurance?", answer: "Credit Insurance protects businesses from losses due to buyer insolvency, bankruptcy or default." },
            { question: "What is Trade Credit Insurance?", answer: "Trade Credit Insurance safeguards businesses' receivables when customers fail to pay." },
            { question: "What is Credit Life Insurance?", answer: "Credit Life Insurance pays off a borrower’s debt if they pass away, protecting their family from financial burden." },
            { question: "What is Credit Shield Insurance?", answer: "Credit Shield Insurance covers outstanding balances on loans or credit cards in case of job loss, disability or death." },
            { question: "What is the difference between Credit Insurance and Credit Card Insurance?", answer: "Credit Insurance protects business receivables, while Credit Card Insurance covers cardholders' debts and provides travel/medical benefits." },
            { question: "Does Credit Card Insurance cover travel or medical emergencies?", answer: "Yes, many premium credit cards include travel insurance, trip cancellation and medical emergency coverage as part of cardholder benefits." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=1171&auto=format&fit=crop",
                title: "Understanding Credit Risk",
                description: "Learn how to identify and manage credit risks in your business.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=1171&auto=format&fit=crop",
                title: "Trade Credit Essentials",
                description: "A guide to protecting your receivables with trade credit insurance.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=1171&auto=format&fit=crop",
                title: "Global Credit Insights",
                description: "Trends and data on credit risks in domestic and international trade.",
                link: "#",
            },
        ],
        content: "Comprehensive Credit Insurance plans to protect your receivables from defaults, improve cash flow and enable safer business expansion.",
    },
    "cyber-risk-insurance": {
        title: "Cyber Risk Insurance",
        icon: CyberInsurance,
        description: "Comprehensive protection against data breaches, cyberattacks and online risks for individuals and businesses.",
        hero: {
            title: "Protect Your Business from Cyber Threats",
            subtitle: "Comprehensive coverage against data breaches, hacks and online risks",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Stay secure in the digital age with comprehensive cyber risk coverage.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Cyber Risk Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹0.5 Lakh to ₹1 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹3,000–₹12,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹3,000/year*",
                coverage: "₹0.5 lakh up to ₹1 crore (customizable)",
                details: [
                    "First-party protection: identity theft, fraudulent transactions, malware intrusion",
                    "Covers cyber extortion, data restoration & digital reputation",
                    "Optional legal support & privacy breach response",
                    "Protects family—extends to dependents",
                    "User-friendly claims via mobile/web app",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Standard Cyber Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 Lakh to ₹1 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹5,000–₹20,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹5,000/year*",
                coverage: "₹1 lakh to ₹1 crore",
                details: [
                    "Covers cybercrime losses—unauthorised transactions, phishing",
                    "First-party recovery: forensic, legal, notification costs",
                    "Extends to business interruption & reputational costs",
                    "Available for individuals and SMEs (export/import risk too)",
                    "Tariff-based, fast-install premium structure",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Cyber Liability Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 Lakh to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹10,000–₹50,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹10,000/year*",
                coverage: "₹1 lakh to ₹5 crore",
                details: [
                    "Covers both first-party data loss and third-party liability",
                    "Forensic investigation, breach notification & defense costs included",
                    "Supports extortion/ransom, business interruption compensation",
                    "Covers fines/penalties arising from compliance failure",
                    "Simple issuance via open cover or one-time policy",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Cyber Protect (Retail & Enterprise)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹50,000 to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹2,500–₹65,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹2,500/year*",
                coverage: "₹50,000 to ₹5 crore (business) / ₹50,000 to ₹1 crore (retail)",
                details: [
                    "First-party: e-theft, e-extortion, business interruption, forensic & PR costs",
                    "Third-party liability: privacy breach, content liability, reputational damage",
                    "No employee exclusion—covers insider threats",
                    "Extends to credit monitoring, legal defense, ransom payment",
                    "Risk management support and breach response helpline",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Cyber Secure Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 Lakh to ₹1 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹4,000–₹25,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹4,000/year*",
                coverage: "₹1 lakh to ₹1 crore",
                details: [
                    "Covers online fraud, unauthorized transactions, data breach costs",
                    "Includes payment card fraud, extortion/ransom, forensic fees",
                    "Business interruption and legal defense cost coverage",
                    "Personal cover extends to family members",
                    "Easy add-ons for home office & freelance professionals",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Standard Cyber Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 Lakh to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹8,000–₹40,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹8,000/year*",
                coverage: "₹1 lakh to ₹5 crore",
                details: [
                    "First-party: e-crime, malware, ransomware, crisis management",
                    "Third-party liability: privacy breach, content liability, regulatory fines",
                    "Data loss recovery, forensic investigations, legal notifications",
                    "Business interruption compensation",
                    "IRDAI-regulated, includes add-ons like technology errors & omissions",
                ],
            },
        ],
        keyBenefits: [
            { image: CyberBreach, title: "Data Breach Protection", desc: "Covers hacking, theft and data loss costs." },
            { image: CyberLegal, title: "Legal & Regulatory Support", desc: "Assists with legal fees and fines." },
            { image: CyberResponse, title: "Rapid Response", desc: "Expert help to recover from cyberattacks quickly." },
        ],
        faq: [
            { question: "What is Cyber Risk Insurance?", answer: "Cyber Risk Insurance protects businesses from losses due to data breaches, hacking, ransomware and other digital threats." },
            { question: "What does Cyber Risk Insurance cover?", answer: "It covers data breach and data loss costs, cyber extortion payments, business interruption losses due to cyber incidents, legal fees and regulatory fines, forensic investigation and notification costs and third-party liabilities from data breaches." },
            { question: "What is Cyber Risk Liability Insurance?", answer: "This insurance protects businesses from third-party claims arising from cyber incidents, including lawsuits from customers or partners affected by data breaches." },
            { question: "What is Cyber Risk Management Insurance?", answer: "It combines cyber risk insurance with proactive services like security assessments, training and incident response to reduce attack risks." },
            { question: "Is Cyber Risk Insurance the same as Cyber Insurance?", answer: "Yes, the terms are often used interchangeably. Both refer to insurance protecting against losses from cyber threats." },
            { question: "What is Cyber and Data Risk Insurance?", answer: "A policy covering both cyberattacks and risks related to unauthorized access, theft or loss of sensitive data." },
            { question: "What does a Cyber Insurance Policy include?", answer: "It includes coverage details, insured risks, limits, exclusions, premiums and the claim process related to cyber incidents." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?q=80&w=1171&auto=format&fit=crop",
                title: "Preventing Cyberattacks",
                description: "Tips to strengthen your cybersecurity and reduce risk exposure.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?q=80&w=1171&auto=format&fit=crop",
                title: "Cyber Incident Response Plan",
                description: "How to respond quickly and effectively to cyber incidents.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?q=80&w=1171&auto=format&fit=crop",
                title: "Understanding Cyber Insurance",
                description: "A guide to selecting the right cyber insurance policy.",
                link: "#",
            },
        ],
        content: "Comprehensive Cyber Risk Insurance plans to protect against data breaches, online fraud, ransomware and other cyber threats for individuals and businesses.",
    },
    "professional-indemnity": {
        title: "Professional Indemnity Insurance",
        icon: Professional,
        description: "Protect your business and personal assets from claims of negligence, errors or omissions in professional services.",
        hero: {
            title: "Shield Your Business from Legal Risks",
            subtitle: "Protect against claims of negligence, errors or omissions in your professional services",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Comprehensive protection against legal liabilities for professionals across industries.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Professional Indemnity Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10 Lakh to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Starts ~₹10,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹10,000/year*",
                coverage: "Based on declared professional fees—typically ₹10 lakh to ₹5 crore",
                details: [
                    "Covers legal liability for professional errors, negligence, omissions",
                    "Tailored for consultants, IT firms, designers, surveyors",
                    "Add-ons: mitigation expenses, PR crisis costs, employee dishonesty",
                    "Covers delayed delivery & outstanding fees",
                    "Claims-made policy—covers incidents during policy period",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Professional Indemnity Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10 Lakh to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% of Fees", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of annual fees",
                coverage: "₹10 lakh to ₹5 crore per claim/policy",
                details: [
                    "Protects against negligence-related financial losses",
                    "Covers legal defence costs, settlements, court fees",
                    "Suitable for a wide range of professions (consultants, IT, architects)",
                    "Includes public liability for professional acts",
                    "Tariff-based simplicity and reliability",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Professional Indemnity Cover",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10 Lakh to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% of Turnover", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of turnover",
                coverage: "₹10 lakh to ₹5 crore per incident/policy",
                details: [
                    "Guards against errors, omissions, professional negligence",
                    "Covers defence costs, settlements, legal expenses",
                    "Optional extensions for violation of professional duties",
                    "Issued as open or claims-made policy",
                    "IRDAI-regulated terms with robust support",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Professional Indemnity Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10 Lakh to ₹5 Crore+", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Special Pricing for Doctors", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹2,360/year*",
                coverage: "₹10 lakh to ₹5 crore (larger limits possible)",
                details: [
                    "Covers legal liability, defence costs, third-party suits",
                    "Includes settlements, judgments & administrative expenses",
                    "Supports risk management and legal counsel access",
                    "Tailored for doctors, consultants, legal, tech professionals",
                    "Optional retroactive cover & out-of-court settlement",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Specialty Professional Liability",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10 Lakh to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹5,000–₹30,000/year*", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹5,000/year*",
                coverage: "₹10 lakh to ₹5 crore per claim/policy",
                details: [
                    "Covers negligence: errors, omission, breach of duty",
                    "Includes retroactive coverage and defence costs",
                    "Customizable for educators, legal advisors, consultants",
                    "Covers suits related to employment practices & fiduciary duty",
                    "Broad employment practice protections included",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Professional Indemnity Policy",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10 Lakh to ₹5 Crore", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% of Fees/Turnover", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of fees or turnover",
                coverage: "₹10 lakh to ₹5 crore",
                details: [
                    "Covers claims for professional negligence and omissions",
                    "Pays for legal defence, settlements and associated costs",
                    "Optional add-ons: public liability, technology errors & omissions",
                    "Flexible claims-made or occurrence policy format",
                    "IRDAI-compliant terms and regional support",
                ],
            },
        ],
        keyBenefits: [
            { image: ProffessionalLegal, title: "Legal Expense Coverage", desc: "Protects against costs from negligence or error claims." },
            { image: ProffessionalFinance, title: "Financial Security", desc: "Covers compensation payments to clients if you are found liable." },
            { image: ProffessionalReputation, title: "Reputation Protection", desc: "Helps maintain trust by handling disputes professionally." },
        ],
        faq: [
            { question: "What is Indemnity Insurance?", answer: "Indemnity Insurance protects against claims for damages or losses due to negligence, errors or omissions in professional work." },
            { question: "What is Professional Indemnity Insurance?", answer: "Professional Indemnity Insurance covers professionals against claims of negligence, errors or failure to fulfill duties." },
            { question: "How does Indemnity Insurance work?", answer: "If a client claims financial loss due to your professional advice or services, indemnity insurance covers legal defense costs and any compensation you may owe." },
            { question: "Why is Professional Indemnity Insurance important?", answer: "It protects your business and personal assets from costly legal claims, ensuring you can continue working without financial disruption." },
            { question: "What are the features of a Professional Indemnity Insurance policy?", answer: "Coverage for legal fees and settlements, protection against negligence and errors, covers defense costs even if claims are false, option for tailored coverage based on profession." },
            { question: "What is the difference between Indemnity Insurance and Health Insurance?", answer: "Indemnity Insurance covers professional liability claims, while Health Insurance covers medical expenses for illness or injury." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1171&auto=format&fit=crop",
                title: "Understanding Professional Liability",
                description: "A detailed guide to how professional indemnity works and who needs it.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1171&auto=format&fit=crop",
                title: "Risk Management for Professionals",
                description: "Best practices to minimize professional liability risks.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1171&auto=format&fit=crop",
                title: "Legal Tips for Service Providers",
                description: "How to handle client disputes professionally and legally.",
                link: "#",
            },
        ],
        content: "Comprehensive Professional Indemnity Insurance plans designed to protect professionals against negligence claims, legal costs and liability damages while safeguarding their reputation and business continuity.",
    },
    "jewelry-shop-insurance": {
        title: "Jewelry Shop Insurance",
        icon: JewelryInsurance,
        description: "Comprehensive protection for jewelers against theft, fire, damage and liability—covering stock, transit and exhibitions.",
        hero: {
            title: "Secure Your Jewelry Business Today with Expert Jewelry Shop Insurance",
            subtitle: "Tailored Coverage for Jewelers—Protecting Against Theft, Damage and Liability",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Specialized insurance solutions for jewelers to safeguard valuable stock and maintain business continuity.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Jewellers Block Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Stock & Transit", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% of Value", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured value",
                coverage: "Sum insured as declared per section (stock, transit, premises)",
                details: [
                    "Covers stock (gold, diamonds, bullion) in showcases, safes, strongrooms, premises",
                    "Protects goods in transit, custody of employees or third parties",
                    "Includes building, contents, trade equipment, neon signs, glass & fittings",
                    "Personal accident cover for owners, partners, employees",
                    "Optional infidelity, exhibitions, bank/private locker cover",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Jewellers Block Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Shop & Transit Cover", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.15–0.35% of Value", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.15% of insured value",
                coverage: "Based on declared sums for each section",
                details: [
                    "Covers shop stock in premises, safes, display windows, lockers",
                    "Includes items in custody of employees, contractors, agents",
                    "Protects transit via post, couriers, angadias, airfreight",
                    "Covers trade equipment, fixtures & fittings in shop",
                    "Add-ons: earthquake, STFI, terrorism, exhibition, cutter/goldsmith dishonesty",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Jewellers Shop Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "IRDAI-Regulated", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% of Value", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured value",
                coverage: "Declared value per section (stock, transit)",
                details: [
                    "Covers stock & contents in premises for fire, burglary, allied perils",
                    "Stocks in transit and custody covered (similar to merchant cover)",
                    "Includes money in premises and personal accident for staff",
                    "Optional extensions: employee dishonesty, exhibition coverage",
                    "Pan-India claim support under IRDAI tariff norms",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Jewellers Block (Shop) Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Stock & Fixtures Cover", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% of Value", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured value",
                coverage: "Declared amounts per section (stock, equipment, transit)",
                details: [
                    "Covers jewellery stock in premises, safes, display windows",
                    "Goods in transit and custody of authorized persons",
                    "Includes building, shop contents, fixtures & fittings",
                    "Extensions: burglary, employee dishonesty, riot, earthquake",
                    "Simple declaration process and streamlined claims",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Jewellers Block Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "0.12–0.30% of Value", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Flexible Add-ons", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.12% of insured value",
                coverage: "Declared values per section",
                details: [
                    "Protects stock in shop premises, display, safes under fire, theft, riot",
                    "Covers goods in transit & custody (couriers, employees)",
                    "Includes shop contents, fixtures, fittings, equipment",
                    "Optional covers: burglary, ER/EE dishonesty, earthquake, STFI, terrorism",
                    "Add-ons for exhibitions and vandalism",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Jewellers Block Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "0.1–0.3% of Value", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Strong Regional Support", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured value",
                coverage: "Declared sums per section",
                details: [
                    "Covers stock, bullion, gems in shop, safe, window display",
                    "Includes goods in transit (registered couriers, employees)",
                    "Building, contents, fixtures, trade equipment protected",
                    "Optional add-ons: burglary, disaster, employee fraud, exhibition",
                    "IRDAI-regulated, easy claim process with regional support",
                ],
            },
        ],
        keyBenefits: [
            { image: JewelryProtection, title: "Comprehensive Protection", desc: "Safeguards inventory from theft, fire and damage, on-premises or in transit." },
            { image: JewelryCoverage, title: "Employee Dishonesty Coverage", desc: "Protects against losses from employee theft or fraud." },
            { image: JewelryOptions, title: "Tailored Options", desc: "Customizable coverage like exhibition, public liability and transit protection." },
        ],
        faq: [
            { question: "What is jewelry shop insurance?", answer: "It protects your inventory—gold, diamonds, gemstones and more—against theft, fire, damage and losses during transport or exhibitions." },
            { question: "What does a gold or jewelry insurance plan cover?", answer: "Damage or loss from fire, burglary, riots or natural disasters; theft or accidental loss even during exhibitions; losses during transportation or while stored in secure vaults." },
            { question: "Does home insurance cover jewelry?", answer: "Standard home insurance typically includes low limits for jewelry—around ₹1,500 to ₹2,500. For higher-value items, a dedicated jewelry policy or rider is recommended." },
            { question: "Who can purchase jewelry shop insurance?", answer: "Eligibility includes licensed jewelers, retailers, wholesalers, manufacturers, pawnshops, diamantaires and traders involved in transporting or displaying expensive pieces." },
            { question: "What documents are required to apply?", answer: "You will usually need certified valuation certificates, business registration and current inventory reports, details of security measures (vaults, CCTV) and transport or exhibition records." },
            { question: "How are premiums calculated?", answer: "Premiums are typically about 1% of the declared value per year, varying by coverage options, total inventory value and optional add-ons." },
        ],
        resources: [
            {
                image: "https://plus.unsplash.com/premium_photo-1692392182108-e9c8a36a80d9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Jewelry Store Security Tips",
                description: "Best practices for protecting your store from theft and damage.",
                link: "#",
            },
            {
                image: "https://plus.unsplash.com/premium_photo-1692392182108-e9c8a36a80d9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Risk Management for Jewelers",
                description: "How to assess and reduce risks in your jewelry business.",
                link: "#",
            },
            {
                image: "https://plus.unsplash.com/premium_photo-1692392182108-e9c8a36a80d9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Jewelry Transport Safety",
                description: "Guidelines for safely transporting high-value jewelry items.",
                link: "#",
            },
        ],
        content: "Jewelry Shop Insurance offers tailored protection for jewelers, covering stock, premises, transit and exhibitions against theft, fire and damage, with options for employee dishonesty and liability coverage.",
    },
    "shop-insurance": {
        title: "Shop Insurance",
        icon: ShopInsurance,
        description: "Flexible and comprehensive protection for shop owners against losses from theft, fire, disasters and liability—ensuring business continuity.",
        hero: {
            title: "Smart Coverage for Every Shop Owner",
            subtitle: "Protect your shop from unexpected losses with flexible, all-in-one coverage",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Specialized coverage for shops of all sizes—safeguarding assets, managing risks and ensuring uninterrupted business.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Shop Insurance (Business-Protector Plan)",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Structure & Contents", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured sum",
                coverage: "Declared values for building, contents, glass and neon",
                details: [
                    "Covers shop structure & contents, including furniture, stock & fixtures",
                    "Protection from fire, burglary, flood, earthquake, riot & more",
                    "Optional liability cover (tenant’s, employer’s liability)",
                    "Covers neon signs, glass breakage and cash-in-safe theft",
                    "Fast claim settlement via mobile/app",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Shop Insurance Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Pan-India Support", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured value",
                coverage: "Based on declared values per risk section",
                details: [
                    "Covers fire, burglary, riots & allied perils on premises and contents",
                    "Stocks-in-transit and personal accident for staff available",
                    "Optional covers: employee dishonesty, exhibitions",
                    "IRDAI-regulated tariff ensures clarity & fairness",
                    "Nationwide survey & support network",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Shopkeeper’s Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Sectional Cover", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured amount",
                coverage: "Declared sums per asset category",
                details: [
                    "Covers shop premises, stock, fixtures & fittings against fire, theft & allied perils",
                    "Includes goods-in-transit and employee custody coverage",
                    "Extensions for burglary, disaster, dishonesty",
                    "Clear sectional coverage; easy per-item declarations",
                    "IRDAI-regulated for consistent claims handling",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Shop Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-100",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Liability Included", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.15–0.35% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.15% of insured value",
                coverage: "Declared values for building, contents, cash, fixtures, signs",
                details: [
                    "Structure & contents protected against fire, burglary, flood, earthquake, fraud",
                    "Covers cash-in-safe, neon signs, glass breakage, cheque forgery",
                    "Includes liability claims and accidental benefits",
                    "Add-ons: employer’s liability, personal accident, terrorism",
                    "Fast claims process with minimal paperwork",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Shop Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "0.12–0.30% Premium", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "Flexible Add-ons", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.12% of insured value",
                coverage: "Declared sums for structure, contents, signage, cash",
                details: [
                    "Protects shop premises, stock, signage, fixtures & fittings",
                    "Covers fire, burglary, flooding, theft in transit, employee custody",
                    "Add-ons: earthquake, riot, dishonesty, exhibition",
                    "Modern claims process with quick settlements",
                    "Customizable policy structure for shop-specific needs",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Shop Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Regional Support", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.3% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured sum",
                coverage: "Sections based on declared values",
                details: [
                    "Covers building, stock, contents from fire, theft, riot, flood & other perils",
                    "Includes goods-in-transit, employee-held goods, cash-in-safe",
                    "Optional covers: burglary, dishonesty, employer liability",
                    "IRDAI-regulated tariffs ensure predictability",
                    "Strong regional presence for fast claims",
                ],
            },
        ],
        keyBenefits: [
            { image: ShopProtection, title: "Asset Protection", desc: "Covers inventory, property and equipment from damage or theft." },
            { image: ShopLiability, title: "Liability Coverage", desc: "Protects against third-party claims for injuries or damages." },
            { image: ShopContinuity, title: "Business Continuity", desc: "Ensures income stability in case of interruptions or unforeseen events." },
        ],
        faq: [
            { question: "What is shop insurance?", answer: "A comprehensive policy that protects your business premises, inventory, equipment and liabilities from risks like theft, fire, natural disasters and third-party claims." },
            { question: "What does a shop insurance policy typically cover?", answer: "A shop insurance policy covers fire, theft, floods and natural disasters, along with losses to inventory, equipment and furniture. It includes liability for third-party injuries and legal claims, as well as compensation for lost income during downtime. Add-ons like cash-in-transit, electronics protection and plate glass insurance provide extra security for high-risk retail operations." },
            // { question: "How do I file a shop insurance claim with Insurify?", answer: "Notify the insurer, submit claim form, photos, FIR (if needed) and proof of ownership. Inspections may follow and approved claims are usually settled within 7–15 working days." },
            { question: "Why do I need Shop Insurance?", answer: "Whether you have a small boutique or a large retail outlet, it ensures financial security, business continuity and peace of mind by covering unexpected losses that could disrupt operations." },
            // { question: "Why should I choose Solis Insurify for shop insurance?", answer: "Solis Insurify offers curated plans, affordable premiums, seamless online policy issuance, 24/7 claims support and trusted service to over 10,000+ businesses in India." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?q=80&w=1171&auto=format&fit=crop",
                title: "Retail Risk Management",
                description: "Strategies to reduce operational and financial risks in your shop.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1171&auto=format&fit=crop",
                title: "Fire Safety for Shops",
                description: "Essential safety measures to prevent fire damage in retail premises.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1171&auto=format&fit=crop",
                title: "Business Interruption Planning",
                description: "How to prepare your shop for operational disruptions.",
                link: "#",
            },
        ],
        content: "Shop Insurance protects your retail business from losses due to fire, theft, natural disasters and liability claims, while ensuring business continuity through income protection and customizable add-ons.",
    },
    "boilers-machinery-insurance": {
        title: "Boilers & Machinery Insurance",
        icon: BoilersAndMachinery,
        description: "Comprehensive protection for boilers, machinery and critical equipment against sudden breakdowns, ensuring minimal downtime and reduced financial burden.",
        hero: {
            title: "Protect Your Equipment, Protect Your Business",
            subtitle: "Coverage for sudden breakdowns of boilers, machinery and plant equipment to keep your operations running smoothly",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Safeguard your boilers, machinery and plant equipment from unexpected breakdowns with expert coverage that keeps your operations moving.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Boilers & Machinery Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "24/7 Claim Support", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.5% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured value",
                coverage: "Sum insured based on machinery value",
                details: [
                    "Covers sudden/accidental breakdown of boilers, machinery, plant equipment",
                    "Includes damage due to explosion, fire, electrical faults, impact",
                    "Protects loss of property and consequential financial losses",
                    "Option for breakdown during testing and erection phase",
                    "24/7 claim assistance and technical support",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Boiler & Machinery Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Nationwide Support", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.4% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured sum",
                coverage: "Declared sum insured per machinery & equipment",
                details: [
                    "Protects against internal explosion, electrical and mechanical breakdown",
                    "Covers accidental damage during operation and maintenance",
                    "Includes cover for air-conditioning and allied plant machinery",
                    "Optional cover for loss due to business interruption",
                    "Nationwide claim settlement and expert survey support",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Boiler & Machinery Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Optional Liability", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.5% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured value",
                coverage: "Sum insured declared per equipment category",
                details: [
                    "Covers sudden and unforeseen breakdowns of boilers and machinery",
                    "Protection against fire, explosion, electrical breakdowns",
                    "Includes loss from accidental damage during erection/testing",
                    "Covers third-party liability linked to machinery failure (optional)",
                    "Quick claims and dedicated customer support",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Boiler & Machinery Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Comprehensive Cover", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.12–0.45% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.12% of insured sum",
                coverage: "Declared sum insured based on machinery values",
                details: [
                    "Comprehensive coverage for breakdowns and accidental damage",
                    "Includes cover for boilers, pressure vessels, machinery, equipment",
                    "Protection during operation, testing, commissioning",
                    "Optional add-ons: business interruption, third-party liability",
                    "Fast claim process with expert loss assessment",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Boiler & Machinery Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Flexible Add-ons", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.4% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured amount",
                coverage: "Declared value per machinery and equipment",
                details: [
                    "Covers accidental breakdowns of boilers, pressure vessels, plant machinery",
                    "Protection against fire, explosion, electrical faults, impact damage",
                    "Includes testing and erection period cover",
                    "Optional extensions: loss of profits, machinery relocation",
                    "Dedicated claim support and hassle-free settlement",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Boiler & Machinery Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Nationwide Claims", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "0.1–0.4% Premium", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of insured sum",
                coverage: "Sum insured as declared per asset",
                details: [
                    "Covers sudden and accidental damage to boilers and machinery",
                    "Protection against fire, explosion, electrical & mechanical failures",
                    "Includes cover during erection, testing & commissioning",
                    "Optional covers: consequential loss, third-party liability",
                    "Strong claim support across India",
                ],
            },
        ],
        keyBenefits: [
            { image: BoilerBreakdown, title: "Covers Sudden Equipment Breakdown", desc: "Protects against unexpected damage to boilers and machinery." },
            { image: BoilerDowntime, title: "Minimises Business Downtime", desc: "Helps you repair or replace quickly to resume operations." },
            { image: BoilerRepair, title: "Covers Repair & Replacement Costs", desc: "Reduces financial burden of expensive equipment failures." },
        ],
        faq: [
            { question: "What is Boiler & Machinery (Equipment Breakdown) Insurance?", answer: "It covers sudden, accidental breakdowns of boilers, machinery and electrical equipment, paying for repairs or replacements to minimise business interruptions." },
            { question: "What does it include?", answer: "Coverage for boilers, pressure vessels, electrical systems, production machinery and HVAC equipment against accidental breakdowns." },
            { question: "How is it different from standard property insurance?", answer: "Property insurance covers external damage (fire, storms), while Boiler & Machinery covers internal breakdowns of equipment." },
            { question: "What equipment is typically covered?", answer: "Boilers, pressure vessels, generators, production machinery, HVAC and electrical systems." },
            { question: "Who should consider this coverage?", answer: "Manufacturers, hospitals, hotels and businesses relying on boilers, machinery or critical equipment." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1576933594479-01e95a61e959?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Industrial Equipment Maintenance",
                description: "Best practices for maintaining boilers and machinery to prevent breakdowns.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1576933594479-01e95a61e959?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Industrial Equipment Maintenance",
                description: "Best practices for maintaining boilers and machinery to prevent breakdowns.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1576933594479-01e95a61e959?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Understanding Equipment Breakdown Insurance",
                description: "Why equipment breakdown insurance is crucial for modern industries.",
                link: "#",
            },
        ],
        content: "Boilers & Machinery Insurance covers sudden and accidental breakdowns of boilers, machinery and plant equipment, ensuring quick repairs, reduced downtime and financial protection against costly failures."
    },
    "errors-omissions-insurance": {
        title: "Errors & Omissions (E&O) Insurance",
        icon: ErrorsAndOmissions,
        description: "Protects professionals and service providers against legal claims, negligence and financial losses caused by mistakes, omissions or professional errors.",
        hero: {
            title: "Don’t Let Errors Drain Your Business",
            subtitle: "Safeguard against claims and mistakes with E&O coverage",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Ensure your business is protected against costly legal battles and financial claims with comprehensive E&O coverage for professionals across industries.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Tech E&O Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Global Liability Cover", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹20K–₹1L/year", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹20,000/year*",
                coverage: "₹10 L – ₹50 Cr+ (customized per client)",
                details: [
                    "Covers negligent acts, errors, omissions by IT/ITeS consultants & vendors",
                    "Breach of contract, IP infringement, breach of confidentiality, defamation",
                    "Covers injunctions, client disputes and outstanding fee recovery",
                    "Includes legal defense costs and settlements",
                    "Protects global liability from tech service failures",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Professional Indemnity Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Retroactive Cover Option", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹10K–₹2.5L+/year", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.1% of annual fees",
                coverage: "₹10 L – ₹10 Cr",
                details: [
                    "Safeguards professionals from negligent advice",
                    "Covers defense costs, settlements, court awards",
                    "Option to include retroactive cover for past services",
                    "Multi-location & multi-professional coverage",
                    "Add-ons: crisis management, loss of documents",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Professional Indemnity Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Civil Liability Extension", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹12K–₹2.5L/year", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹12,000/year*",
                coverage: "₹10 L – ₹10 Cr",
                details: [
                    "Covers negligence, wrongful acts, breach of professional duty",
                    "Legal expenses included up to policy limits",
                    "Designed for engineers, consultants, IT professionals",
                    "Extensions: retroactive, civil liability, multi-site indemnity",
                    "PSU-backed reliability and support",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Professional Indemnity & E&O Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Media Liability Add-on", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹15K–₹3L+/year", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹15,000/year*",
                coverage: "₹10 L – ₹50 Cr",
                details: [
                    "Covers professional negligence, errors, omissions across industries",
                    "Defense costs, settlements, legal penalties covered",
                    "Add-ons: media liability, subcontractor coverage, retroactive cover",
                    "Suitable for consultants, IT firms, architects, engineers",
                    "Tiered limits for small to enterprise businesses",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Professional Indemnity & E&O Cover",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Healthcare & Legal", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹15K–₹3L/year", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹15,000/year*",
                coverage: "₹10 L – ₹50 Cr",
                details: [
                    "Protects professionals against negligent advice or services",
                    "Covers legal costs, settlements and claim awards",
                    "Optional extensions: media liability, retroactive, run-off coverage",
                    "Ideal for legal, IT, financial, healthcare professionals",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Professional Indemnity Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Flexible Coverage", bg: "bg-blue-100", color: "text-blue-800" },
                    { text: "₹12K–₹2.5L/year", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "₹12,000/year*",
                coverage: "₹10 L – ₹10 Cr",
                details: [
                    "Covers financial loss to clients due to your errors or omissions",
                    "Includes defense costs and awarded damages",
                    "Tailored for engineers, architects, IT consultants, training firms",
                    "Flexible: retroactive cover, civil liability, location extensions",
                ],
            },
        ],
        keyBenefits: [
            { image: ErrorLegal, title: "Covers Legal Defence Costs", desc: "Pays for attorney fees and court expenses if a client sues." },
            { image: ErrorProtection, title: "Protection Against Negligence Claims", desc: "Covers errors, omissions or professional mistakes." },
            { image: ErrorFinance, title: "Financial Loss Coverage", desc: "Helps pay settlements or judgments awarded to clients." },
        ],
        faq: [
            { question: "What is Errors & Omissions Insurance?", answer: "Protects against claims of negligence, mistakes or failure to deliver services causing client financial loss." },
            { question: "Who should buy it?", answer: "Consultants, IT firms, architects, accountants, marketing agencies, legal professionals and trainers—any service provider." },
            { question: "What does it cover?", answer: "Legal defence, settlements, negligent acts, certain contract breaches and client claims." },
            { question: "What isn’t covered?", answer: "Fraud, bodily injury/property damage, employee claims and cyberattacks (unless added separately)." },
            { question: "Is it legally required?", answer: "Not by law, but often needed by contracts or clients, especially in IT, finance and consulting." },
            { question: "How much coverage do I need?", answer: "Based on revenue and risk; small firms: ₹10 L–₹1 Cr, large firms: ₹5–₹50 Cr." },
            { question: "Difference between E&O and Professional Indemnity?", answer: "They are the same; E&O is used in IT/media, while Professional Indemnity is used in legal, medical and finance sectors." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?q=80&w=1171&auto=format&fit=crop",
                title: "Avoiding Professional Liability",
                description: "Best practices to minimise risk of professional negligence claims.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?q=80&w=1171&auto=format&fit=crop",
                title: "Avoiding Professional Liability",
                description: "Best practices to minimise risk of professional negligence claims..",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?q=80&w=1171&auto=format&fit=crop",
                title: "Legal Protection for Consultants",
                description: "Why consultants and service providers must have indemnity insurance.",
                link: "#",
            },
        ],
        content: "Errors & Omissions (E&O) Insurance provides legal and financial protection to service providers and professionals against claims of negligence, mistakes or omissions, ensuring your business remains secure from costly disputes."
    },
    "workmens-compensation-policy": {
        title: "Workmen’s Compensation Insurance",
        icon: WorkmanCompensation,
        description: "Statutory coverage for workplace injuries, disabilities and employer liabilities, ensuring compliance and financial protection for both employees and employers.",
        hero: {
            title: "Cover Workplace Injuries",
            subtitle: "Coverage for workplace injuries and liabilities to protect your employees and your business",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Ensure your workforce is protected and your business remains compliant with statutory obligations through comprehensive workmen’s compensation coverage.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Workmen’s Compensation Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Contractors & Subcontractors", bg: "bg-yellow-100", color: "text-yellow-800" },
                    { text: "0.5%–3% of Wages", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: " 0.5% of total wages",
                coverage: "Statutory limits as per the Workmen’s Compensation Act",
                details: [
                    "Covers legal liability for employee injury or death at work",
                    "Provides compensation for medical expenses, disability and death benefits",
                    "Includes coverage for contractors and subcontractors’ employees",
                    "Covers occupational diseases and accidents during work hours",
                    "Quick claim settlement with expert legal assistance",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Workmen’s Compensation Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Pan-India Support", bg: "bg-yellow-100", color: "text-yellow-800" },
                    { text: "0.5%–2.5% Payroll", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.5% of total payroll",
                coverage: "As mandated by law and policy declaration",
                details: [
                    "Protects employers against claims from employee injury, illness or death",
                    "Covers permanent, temporary disability and death compensation",
                    "Includes medical expenses and rehabilitation costs",
                    "Extensions available for contractual liability and occupational diseases",
                    "Strong pan-India claim support network",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Workmen’s Compensation Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Contract Workers", bg: "bg-yellow-100", color: "text-yellow-800" },
                    { text: "0.5%–3% Wages", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.5% of total wages",
                coverage: "Statutory limits under Workmen’s Compensation Act",
                details: [
                    "Covers employer liability for bodily injury or death of employees",
                    "Includes compensation for disabilities and medical treatment",
                    "Optional cover for hired/contract workers",
                    "Provides cover for occupational diseases and work accidents",
                    "Efficient claim handling and legal assistance",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Workmen’s Compensation Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers All Worker Types", bg: "bg-yellow-100", color: "text-yellow-800" },
                    { text: "0.5%–2.5% Wages", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.5% of total wages paid",
                coverage: "Legal statutory limits as per Indian laws",
                details: [
                    "Covers employee injury, disability or death during work",
                    "Includes medical expenses, compensation and rehabilitation",
                    "Covers both permanent and temporary disabilities",
                    "Optional covers for contractors and subcontractors’ employees",
                    "Fast claims processing with legal support",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Workmen’s Compensation Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Occupational Disease Cover", bg: "bg-yellow-100", color: "text-yellow-800" },
                    { text: "0.5%–3% Payroll", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.5% of total payroll",
                coverage: "Statutory limits per Workmen’s Compensation Act",
                details: [
                    "Protects employers against liability from employee injury or death",
                    "Covers compensation for medical treatment, disability and death benefits",
                    "Includes occupational disease coverage",
                    "Optional cover for contract and casual workers",
                    "Smooth claim settlement process",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Workmen’s Compensation Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Casual Workers", bg: "bg-yellow-100", color: "text-yellow-800" },
                    { text: "0.5%–3% Wages", bg: "bg-green-100", color: "text-green-800" },
                ],
                starting: "0.5% of total wages",
                coverage: "Statutory limits as per applicable laws",
                details: [
                    "Employer liability cover for employee injuries, disabilities and death",
                    "Includes medical expenses and rehabilitation costs",
                    "Covers occupational diseases and accidental injuries",
                    "Option to cover contract and casual workers",
                    "Strong claims support and expert assistance",
                ],
            },
        ],
        keyBenefits: [
            { image: Workmencovers, title: "Covers Workplace Injuries", desc: "Medical expenses and lost wages." },
            { image: WorkmenBenefits, title: "Disability Benefits", desc: "Compensation for partial or total disability." },
            { image: WorkmenLegal, title: "Legal Liability Coverage", desc: "Protects against employee injury claims." },
        ],
        faq: [
            { question: "What is Workmen’s Compensation Insurance?", answer: "A statutory policy covering medical expenses, lost wages and rehabilitation for work-related injuries or illnesses." },
            { question: "What are the benefits for employers?", answer: "Ensures legal compliance, protects against medical/legal costs and builds employee trust." },
            { question: "Who is eligible for coverage?", answer: "Full-time, part-time, contract and temporary workers under the Employees’ Compensation Act, 1923." },
            { question: "Is this policy mandatory?", answer: "Yes, employers must provide compensation for work-related injuries as per the Act." },
            { question: "How is compensation calculated?", answer: "Based on the injury’s severity and the employee’s wages as per the Act." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1171&auto=format&fit=crop",
                title: "Employer’s Guide to Compensation",
                description: "Everything you need to know about statutory coverage for workplace injuries.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1171&auto=format&fit=crop",
                title: "Workplace Safety Checklist",
                description: "Prevent accidents with these safety measures for employers.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1171&auto=format&fit=crop",
                title: "Legal Compliance for Employers",
                description: "How to stay compliant with the Workmen’s Compensation Act.",
                link: "#",
            },
        ],
        content: "Workmen’s Compensation Insurance provides employers with statutory coverage for employee injuries, disabilities or death caused by workplace accidents or occupational diseases, ensuring compliance and employee welfare."
    },
    "cattle-insurance": {
        title: "Cattle Insurance",
        icon: CattleInsurance,
        description: "Comprehensive livestock coverage for farmers and cattle owners, protecting against losses from death, disease, accidents, theft and natural calamities.",
        hero: {
            title: "Protect Your Livestock Investment",
            subtitle: "Covers loss of cattle due to accidents, diseases and natural calamities",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },

        subheading: "Safeguard your livestock and secure your income with affordable cattle insurance plans from leading insurers.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Cattle Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Calf Insurance", bg: "bg-green-100", color: "text-green-800" },
                    { text: "3%–6% Premium", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "3% of sum insured per annum",
                coverage: "Sum insured per animal as declared",
                details: [
                    "Covers death and accidental loss of cattle (cow, buffalo, bull, etc.)",
                    "Protection against disease-related mortality & accidents",
                    "Includes theft and natural calamities cover",
                    "Option for newborn calf insurance",
                    "Quick claim settlement and veterinary support",
                ],
            },
            {
                title: "New India Assurance",
                subtitle: "Livestock Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Disaster & Theft Cover", bg: "bg-green-100", color: "text-green-800" },
                    { text: "3%–7% Premium", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "3% of sum insured annually",
                coverage: "Declared sum insured per head of cattle",
                details: [
                    "Covers accidental death, disease, theft and natural disasters",
                    "Protects cows, buffaloes, bulls and calves",
                    "Optional coverage for permanent disability",
                    "Includes coverage during transportation",
                    "Strong claim support network",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Cattle Insurance Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Straying Loss", bg: "bg-green-100", color: "text-green-800" },
                    { text: "3%–6% Premium", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "3% of insured value yearly",
                coverage: "Sum insured based on cattle value",
                details: [
                    "Protection against death due to accidents, diseases and natural calamities",
                    "Theft and straying cover included",
                    "Optional newborn calf coverage",
                    "Covers permanent disability and total loss",
                    "Efficient claim settlement process",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Livestock Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Grazing Risk", bg: "bg-green-100", color: "text-green-800" },
                    { text: "3%–6% Premium", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "3% of insured amount annually",
                coverage: "Declared sum insured per cattle",
                details: [
                    "Covers accidental death, disease, theft & natural calamities",
                    "Includes newborn calf and permanent disability coverage",
                    "Protection during transportation and grazing",
                    "Fast claims with veterinary support",
                    "Flexible sum insured options per animal",
                ],
            },
            {
                title: "HDFC Ergo",
                subtitle: "Cattle Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Transit Risk Cover", bg: "bg-green-100", color: "text-green-800" },
                    { text: "3%–7% Premium", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "3% of insured value per year",
                coverage: "Sum insured declared per animal",
                details: [
                    "Covers accidental death, disease, theft and natural calamities",
                    "Includes newborn calf coverage",
                    "Covers permanent disability & straying losses",
                    "Includes transit and grazing risk cover",
                    "Simple claim process with fast settlements",
                ],
            },
            {
                title: "Oriental Insurance",
                subtitle: "Cattle Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Calves & Adults", bg: "bg-green-100", color: "text-green-800" },
                    { text: "3%–6% Premium", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "3% of insured value annually",
                coverage: "Sum insured per cattle as declared",
                details: [
                    "Covers death due to accidents, diseases & natural disasters",
                    "Theft and straying coverage included",
                    "Option for calf insurance",
                    "Permanent disability protection available",
                    "Timely claims and veterinary assistance",
                ],
            },
        ],
        keyBenefits: [
            { image: CattleDeath, title: "Covers Death & Disease Losses", desc: "Protects against financial loss from cattle death." },
            { image: CattleIncome, title: "Safeguards Farmer Income", desc: "Ensures income stability during unforeseen events." },
            { image: CattlePrem, title: "Affordable Premiums", desc: "Low-cost protection for valuable livestock." },
        ],
        faq: [
            { question: "What is cattle insurance?", answer: "It protects livestock owners from financial loss due to cattle death, disease, accidents or permanent disability." },
            { question: "What does it cover?", answer: "Covers death (accidents, disease, disasters) and permanent total disability; excludes theft, intentional harm and pre-existing conditions." },
            { question: "How is the premium calculated?", answer: "Usually ~4% of market value annually, with possible discounts under schemes." },
            { question: "Are there government-supported schemes?", answer: "Yes, many state and central schemes subsidise premiums for farmers." },
            { question: "Which insurers offer it in India?", answer: "New India, Oriental, United India Insurance, National, SBI General, ICICI Lombard, Bajaj Allianz, HDFC ERGO and others." },
            { question: "What documents are needed?", answer: "Proposal form, veterinary health certificate, cattle photos and ear-tag ID." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1464472186810-92f1e85ac789?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Farmer’s Guide to Livestock Insurance",
                description: "Learn how to protect your livestock investment from major risks.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1464472186810-92f1e85ac789?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Government Schemes for Cattle Owners",
                description: "Find out how to get premium subsidies for your cattle insurance.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1464472186810-92f1e85ac789?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Best Practices in Livestock Management",
                description: "Tips for keeping your livestock healthy and productive.",
                link: "#",
            },
        ],
        content: "Cattle Insurance is a vital safeguard for farmers, providing financial protection against losses from death, disease, accidents, theft and natural disasters. With affordable premiums and multiple coverage options, it ensures stability for rural livelihoods."
    },
    "stfi-insurance": {
        title: "STFI (Storm, Tempest, Flood, Inundation) Insurance",
        icon: STFIInsurance,
        description: "Protection for your assets against natural disasters such as storms, cyclones, floods and heavy rains under Fire & Special Perils policies.",
        hero: {
            title: "Protect Your Assets from Natural Disasters",
            subtitle: "Covers losses from storms, floods and heavy rains to keep your business secure ",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive STFI coverage to protect homes, businesses and industries from severe weather-related losses.",
        plans: [
            {
                title: "STFI Insurance Cover",
                subtitle: "Under Fire & Special Perils Policy",
                icon: "Fire",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹5 lakh to ₹50+ crore Cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.75 – ₹3.5 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.75 per ₹1,000 sum insured",
                coverage: "₹5 lakh to ₹50+ crore (customizable)",
                details: [
                    "Comprehensive protection against storm, flood, cyclone, tempest and inundation",
                    "Covers structural and content damage (residential, commercial, industrial)",
                    "Optional add-on under standard fire insurance",
                    "Fast claim processing with expert assessment",
                    "Suitable for individuals, SMEs & large enterprises"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "STFI Coverage (Standard Fire & Special Perils)",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹2 lakh to ₹100 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.60 – ₹3.2 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.60 per ₹1,000 sum insured",
                coverage: "₹2 lakh to ₹100 crore (scalable)",
                details: [
                    "Covers loss or damage from storm, cyclone, flood and inundation",
                    "Protects both movable and immovable property",
                    "Add-on available for business interruption",
                    "Ideal for retail shops, factories, apartments",
                    "Backed by strong public-sector claim network"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "STFI Protection (Fire & Allied Perils Policy)",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 lakh to ₹75 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.75 – ₹3.5 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.75 per ₹1,000 insured amount",
                coverage: "₹1 lakh to ₹75 crore",
                details: [
                    "Safeguards against storm, flood, tempest, hurricane, etc.",
                    "Applicable to homes, warehouses, factories and offices",
                    "Includes contents and building structure",
                    "Optional cover for machinery damage due to water ingress",
                    "Efficient state-wide claim handling"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "STFI Risk Cover (Part of Fire Insurance Policy)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹5 lakh to ₹100 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.85 – ₹3.0 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.85 per ₹1,000 insured value",
                coverage: "₹5 lakh to ₹100 crore",
                details: [
                    "Covers natural disaster damages: cyclone, flood, heavy rainfall",
                    "Instant digital policy issuance",
                    "Bundled with fire & special peril cover",
                    "Customizable add-ons for high-risk zones",
                    "Ideal for SMEs and industrial properties"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "STFI Add-on Cover (Standard Fire Policy)",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹2 lakh to ₹50 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.70 – ₹3.2 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.70 per ₹1,000 sum insured",
                coverage: "₹2 lakh to ₹50 crore (or more on request)",
                details: [
                    "Covers physical loss due to storm, cyclone, floods & inundation",
                    "Suits commercial, residential and industrial assets",
                    "Seamless digital claim registration",
                    "Optional loss of profit (business interruption) cover",
                    "End-to-end claim support with app integration"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "STFI Coverage (Fire & Special Perils Insurance)",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 lakh to ₹100 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.65 – ₹3.25 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.65 per ₹1,000 sum insured",
                coverage: "₹1 lakh to ₹100 crore (flexible)",
                details: [
                    "Covers flood, storm, cyclone and inundation events",
                    "Applicable to residential buildings, stocks and business assets",
                    "Add-ons available for earthquake, terrorism and BI cover",
                    "Transparent government-linked premium structure",
                    "Fast regional claim settlement support"
                ]
            }
        ],
        keyBenefits: [
            { image: StfiFinance, title: "Financial Protection", desc: "Covers damage repair costs from natural disasters." },
            { image: StfiPeace, title: "Peace of Mind", desc: "Stay secure knowing you are protected during extreme weather." },
            { image: StfiRecovery, title: "Quick Recovery", desc: "Ensures faster restoration and claims support after events." }
        ],
        faq: [
            { question: "What is STFI in insurance?", answer: "It covers Storm, Tempest, Flood and Inundation under fire/property insurance for weather-related damages." },
            { question: "What is the full form of STFI?", answer: "Storm, Tempest, Flood, Inundation." },
            { question: "What is STFI cover?", answer: "Protection against windstorms, cyclones, heavy rain, floods and waterlogging damages." },
            { question: "Which policies include STFI cover?", answer: "Included in SFSP, Bharat Griha Raksha, Bharat Sookshma/Madhyam Udyam Suraksha and industrial fire policies." },
            { question: "What risks are covered under STFI?", answer: "Storm (strong winds), Tempest (severe storms), Flood (overflow of water) and Inundation (water accumulation)." }
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=1170&auto=format&fit=crop",
                title: "Understanding STFI Coverage",
                description: "A complete guide to protecting your property from weather-related disasters.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1527489377706-5bf97e608852?q=80&w=1170&auto=format&fit=crop",
                title: "How to Add STFI to Your Fire Policy",
                description: "Learn how to enhance your insurance with STFI protection.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1505839673365-e3971f8d9184?q=80&w=1170&auto=format&fit=crop",
                title: "Natural Disaster Preparedness Tips",
                description: "Best practices for safeguarding your business during extreme weather.",
                link: "#"
            }
        ],
        content: "STFI coverage is an essential safeguard under fire and special perils insurance, protecting against losses from storms, cyclones, floods and waterlogging. This add-on ensures that both structure and contents are secured against nature’s most damaging events."
    },
    "earthquake-volcano-insurance": {
        title: "Earthquake & Volcanic Activity Insurance",
        icon: EarthquakeInsurance,
        description: "Protect your property, belongings and livelihood from the devastating effects of earthquakes and volcanic eruptions with comprehensive coverage options.",
        hero: {
            title: "Protect What Matters When the Ground Shakes",
            subtitle: "Get comprehensive coverage against Earthquakes and Volcanic Eruptions",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive add-on coverage under fire and special perils policies for seismic and volcanic risks.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Earthquake & Volcanic Add-On (Fire & Special Perils Policy)",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹5 lakh to ₹100 crore+", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.50 – ₹2.5 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.50 per ₹1,000 sum insured",
                coverage: "₹5 lakh to ₹100 crore+ (flexible)",
                details: [
                    "Covers total/partial damage to structure & contents due to earthquakes",
                    "Volcanic eruption damage covered as a natural catastrophe peril",
                    "Add-on to fire & property insurance for full protection",
                    "Ideal for seismic-prone residential and commercial assets",
                    "Rapid claim settlement with digital documentation"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "EQ & Volcanic Activity Cover (SFSP Add-On)",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹2 lakh to ₹100 crore+", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.45 – ₹2.75 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.45 per ₹1,000 insured value",
                coverage: "₹2 lakh to ₹100 crore+",
                details: [
                    "Protects against shock, tremor and volcanic eruptions",
                    "Covers building, contents, stock, plant & machinery",
                    "Optional add-on under Standard Fire & Special Perils policy",
                    "Available for homes, factories, warehouses, offices",
                    "Government-regulated premiums ensure transparency"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Earthquake Extension (Fire & Allied Perils)",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 lakh to ₹75 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.55 – ₹2.65 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.55 per ₹1,000 sum insured",
                coverage: "₹1 lakh to ₹75 crore",
                details: [
                    "Covers damage from seismic activity & volcanic eruption",
                    "Structural collapse, content damage and fire post-earthquake covered",
                    "Ideal for both private and commercial structures",
                    "Claims processed based on structural integrity reports",
                    "Comprehensive add-on under fire insurance policy"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Earthquake & Volcanic Risk Cover (Fire Policy Add-on)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹5 lakh to ₹100 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.60 – ₹2.80 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.60 per ₹1,000 insured amount",
                coverage: "₹5 lakh to ₹100 crore",
                details: [
                    "Provides full protection against earthquake shocks & volcanic impact",
                    "Applicable to residential, industrial & commercial buildings",
                    "Covers fire following quake, structural damage and loss of contents",
                    "Easy claim filing via mobile or portal",
                    "Includes post-disaster inspection assistance"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Earthquake & Volcanic Activity Cover (Standard Fire Policy Add-on)",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹2 lakh to ₹50 crore+", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.50 – ₹2.70 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.50 per ₹1,000 sum insured",
                coverage: "₹2 lakh to ₹50 crore+",
                details: [
                    "Comprehensive coverage for ground shaking, lava damage and structural failure",
                    "Ideal for seismic zones III, IV and V properties",
                    "Easy to attach as an extension to fire or home policies",
                    "Quick claims with on-ground surveyor assistance",
                    "App-enabled claim tracking and instant document upload"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Earthquake/Volcanic Risk Add-on (Fire & Special Perils)",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1 lakh to ₹100 crore", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹0.45 – ₹2.60 per ₹1,000", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹0.45 per ₹1,000 sum insured",
                coverage: "₹1 lakh to ₹100 crore",
                details: [
                    "Covers losses due to tremors, volcanic eruptions, fire following quake",
                    "Suits commercial complexes, warehouses & homes in high-risk areas",
                    "Structured payouts based on building material type & location",
                    "IRDAI-compliant with consistent claim support",
                    "Add-on available with minimal paperwork"
                ]
            }
        ],
        keyBenefits: [
            { image: EarthDamage, title: "Property Damage Coverage", desc: "Covers repair or replacement costs for homes, buildings and structures damaged by earthquakes or volcanic eruptions." },
            { image: EarthProtection, title: "Contents Protection", desc: "Includes coverage for personal belongings, furniture and appliances damaged due to ground shaking or ashfall." },
            { image: EarthExpenses, title: "Temporary Living Expenses", desc: "Pays for alternate accommodation and essential living costs if your home becomes uninhabitable." }
        ],
        faq: [
            { question: "What does earthquake and volcanic activity insurance cover?", answer: "Covers damage to property and belongings from earthquakes, eruptions, ash fall, lava flow and related events." },
            { question: "Is this coverage included in standard home insurance?", answer: "Usually not. It is often an add-on or a separate policy because these risks are specialized." },
            { question: "Who should consider purchasing this insurance?", answer: "Homeowners, business owners and investors in high-risk zones." },
            { question: "How are premiums calculated for this insurance?", answer: "Based on location, construction type, property value and regional risk level." },
            { question: "What steps should I take after an earthquake or volcanic event?", answer: "Ensure safety first, document damages with photos/videos, notify your insurer promptly and file a claim with all necessary details." },
            { question: "Does this insurance cover temporary living expenses if my home is uninhabitable?", answer: "Some policies include this—check your policy for details." }
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1505839673365-e3971f8d9184?q=80&w=1170&auto=format&fit=crop",
                title: "Understanding Earthquake Insurance",
                description: "Know how to secure your property against seismic risks.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1505839673365-e3971f8d9184?q=80&w=1170&auto=format&fit=crop",
                title: "Volcanic Eruption Preparedness",
                description: "Steps to protect your property and family from volcanic hazards.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1527489377706-5bf97e608852?q=80&w=1170&auto=format&fit=crop",
                title: "Why Add EQ Coverage to Fire Insurance?",
                description: "Learn why earthquake and volcanic risk cover is essential.",
                link: "#"
            }
        ],
        content: "Earthquake and Volcanic Activity Insurance is an essential add-on to standard fire or property insurance. It protects both the structure and contents against seismic and volcanic risks, including fire following an earthquake. This coverage is crucial for properties located in high-risk seismic zones or volcanic regions."
    },
    "tunnel-work-insurance": {
        title: "Leg Tunnel Work Insurance",
        icon: LegTunnelInsurance,
        description: "Specialized coverage designed to protect workers, equipment and projects in tunnel construction, ensuring safety and minimizing financial risk during underground works.",
        hero: {
            title: "Secure Your Leg Tunnel Project with Comprehensive Insurance",
            subtitle: "Protect Workers and Projects with Specialized Tunnel Work Insurance",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive engineering risk coverage for tunnel construction, boiler equipment and high-pressure underground works.",
        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Contractors’ Engineering Insurance (Boiler & Tunnel Cover)",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Full replacement value", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.15 %–0.5 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "0.15 % of sum insured",
                coverage: "Declared full replacement value of boiler/tunnel works",
                details: [
                    "Covers sudden breakdown of boilers, pressure vessels, tunnel equipment",
                    "Protection against fire, explosion, electrical faults",
                    "Includes cover during construction, testing or commissioning",
                    "Covers damage to surrounding works (e.g., tunnel lining)",
                    "24×7 technical support & fast claim handling"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Engineering Contractors’ All-Risk Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Declared project value", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "0.2% of insured amount",
                coverage: "Declared project value per engineering schedule",
                details: [
                    "Comprehensive cover for boiler, tunnel and civil engineering works",
                    "Protects against mechanical failure, collapse, explosion, fire",
                    "Includes third-party legal liability due to site works",
                    "Includes testing & commissioning phase",
                    "Strong nationwide claim support network"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Erection/Contractors’ Risk (Boiler & Tunnel)",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per equipment & structure", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.55 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "0.2% of insured sum",
                coverage: "Declared values per equipment and structure",
                details: [
                    "Covers accidental damage to boilers, tunnel excavation & lining",
                    "Protection during civil works, testing and commissioning",
                    "Includes flood, fire, collapse, electrical faults",
                    "Optional third-party liability included",
                    "Simple sectional sum declaration per asset"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Engineering Contractors’ All-Risk (Including Boiler & Tunnel Works)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Declared project/manufacturing value", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.25 %–0.7 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "0.25% of sum insured",
                coverage: "Policy limit based on declared project/manufacturing value",
                details: [
                    "Broad protection for boilers, tunnels and allied works",
                    "Covers testing, commissioning, operational breakdowns",
                    "Includes damage from explosion, fire, impact, electrical fault",
                    "Optional add-ons: third-party liability, delayed start-up loss",
                    "Expert loss adjusters ensure swift claims"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Boiler & Tunnel Engineering Cover",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Declared asset value", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "0.2% of insured value",
                coverage: "Declared asset value per asset or project works",
                details: [
                    "Covers mechanical breakdown in boilers, pressure vessels, tunnels",
                    "Includes construction and operational phase cover",
                    "Protection against structural collapse, fire, electromechanical failure",
                    "Optional business interruption or extended liability addon",
                    "Digital-first claims process for faster resolution"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Engineering All-Risk (Boiler & Tunnel Projects)",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per asset & construction schedule", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2% premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "0.2% of total insured value",
                coverage: "Sum insured per asset and construction schedule",
                details: [
                    "Side-by-side cover for boilers, tunneling and civil works",
                    "Covers erection, testing, explosion, fire, structural failure",
                    "Includes risk of collapse and accidental equipment damage",
                    "Optional third-party/legal liability coverage",
                    "IRDAI-regulated terms and fast regional claims support"
                ]
            }
        ],
        keyBenefits: [
            { image: TunnelAccess, title: "Efficient Underground Access", desc: "Enables safe and direct access to deep construction or mining areas." },
            { image: TunnelSafety, title: "Improved Worker Safety", desc: "Designed to reduce risk in confined and high-pressure environments." },
            { image: TunnelCritical, title: "Supports Critical Infrastructure", desc: "Essential for laying utilities, transportation tunnels and structural foundations." }
        ],
        faq: [
            { question: "What is Leg Tunnel Work Insurance?", answer: "It’s specialized insurance coverage for workers and projects involved in tunnel construction, including protection for accidents, injuries and property damage." },
            { question: "What risks does this insurance cover?", answer: "Covers worker injuries, equipment damage, structural failures and project delays specific to tunnel construction." },
            { question: "Who should buy Leg Tunnel Work Insurance?", answer: "Contractors, construction companies and workers involved in underground tunnel projects." },
            { question: "Does it cover delays in construction?", answer: "Yes, Delay in Start-Up (DSU) coverage compensates for financial losses due to insured delays." },
            { question: "Is third-party liability included?", answer: "Typically, yes. It covers claims from injuries or damages to third parties during tunnel work." },
            { question: "Can the coverage be customized?", answer: "Yes, policies can be tailored to the project size, location, duration and specific risks." },
            { question: "How is the premium determined?", answer: "Premiums depend on project value, location, construction method, coverage and claims history." },
            { question: "How to file a claim in case of damage?", answer: "Notify your insurer, document the damages and cooperate with surveyors for assessment." }
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1601037787080-6cedae31a95c?q=80&w=708&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Tunnel Safety Best Practices",
                description: "Learn how to minimize risks in underground construction environments.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1601037787080-6cedae31a95c?q=80&w=708&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Engineering Risk Coverage Explained",
                description: "Understand all-risk policies for boilers, tunnels and civil works.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1601037787080-6cedae31a95c?q=80&w=708&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Delay in Start-Up (DSU) Coverage",
                description: "Why DSU insurance is essential for large-scale tunnel projects.",
                link: "#"
            }
        ],
        content: "Leg Tunnel Work Insurance is a highly specialized form of engineering risk cover that safeguards both the workforce and critical infrastructure during tunnel construction projects. This insurance typically covers mechanical failures, structural collapse, worker injury, project delays and third-party liabilities. It’s essential for contractors working in confined, high-pressure and high-risk underground environments."
    },
    "valuable-documents-insurance": {
        title: "Coverage for valuable documents",
        icon: CoverageForValuable,
        description: "Specialized insurance that safeguards important legal, financial and personal records from loss, theft or damage, ensuring recovery and peace of mind.",
        hero: {
            title: "Protect Your Priceless Documents",
            subtitle: "Secure Legal, Financial and Personal Records with Comprehensive Coverage",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive coverage for irreplaceable documents, protecting against loss, theft, damage and providing restoration or replacement support.",

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Value Documents Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Up to ₹10 lakh cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹2,000–₹6,000/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2,000/year",
                coverage: "Up to ₹10 lakh per policy (customizable)",
                details: [
                    "Insures legal papers, contracts, certificates, bonds and title deeds",
                    "Covers damage from fire, flood, theft and natural disasters",
                    "Includes automatic reissuance/legal fees cover",
                    "Provides transit cover (couriers, temp storage, in transit)",
                    "Quick claim settlement with minimal documentation"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Valuable Documents Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹5–25 lakh cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹1,500–₹7,000/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1,500/year",
                coverage: "₹5 lakh to ₹25 lakh",
                details: [
                    "Protects title deeds, share certificates, trust documents and legal papers",
                    "Covers fire, burglary, water damage, earthquake",
                    "Automatic inclusion of professional/legal costs for reproduction",
                    "Covers storage premises and transit between offices",
                    "Tariff-based, easy-to-understand premium structure"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Valuable Documents Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1–20 lakh cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹1,200–₹5,500/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1,200/year",
                coverage: "₹1 lakh to ₹20 lakh",
                details: [
                    "Covers accidental loss/damage to documents (originals & copies)",
                    "Protection during storage, usage and transit",
                    "Covers reprinting/legal cost expenses",
                    "Includes damage from flood, storm, fire, theft, earthquake",
                    "Simple, indexed premium for small businesses and professionals"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Valuable Paper Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1–30 lakh cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹1,800–₹8,000/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1,800/year",
                coverage: "₹1 lakh to ₹30 lakh",
                details: [
                    "Covers critical documents: contracts, share certificates, title deeds",
                    "Protection from fire, burglary, water damage, earthquake",
                    "Covers replication cost and legal reissue fees",
                    "Covers documents in transit or temporary storage",
                    "Fast digital claims support and expert advice"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Valuable Documents Cover",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1–25 lakh cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹1,500–₹7,500/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1,500/year",
                coverage: "₹1 lakh to ₹25 lakh",
                details: [
                    "Insures vital records: legal, financial, share and title documents",
                    "Covers natural disasters, theft, damage and accidental loss",
                    "Reproduction and legal cost included",
                    "Transit coverage included (courier, internal transfer)",
                    "Easy claims settlement and dedicated support team"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Valuable Documents Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹1–25 lakh cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹1,200–₹7,000/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1,200/year",
                coverage: "₹1 lakh to ₹25 lakh",
                details: [
                    "Insures original legal documents, certificates, bonds, deeds",
                    "Covers fire, flood, theft, earthquake and accidental damage",
                    "Includes retyping, reprinting and legal fees reimbursement",
                    "Extends to transit or temporary off-site storage",
                    "IRDAI-regulated, with efficient regional claim support"
                ]
            }
        ],

        keyBenefits: [
            { image: ValuableLoss, title: "Protection Against Loss or Damage", desc: "Safeguards important documents from fire, theft or natural disasters." },
            { image: ValuableRecovery, title: "Restoration and Recovery", desc: "Covers the cost of restoring or replacing lost or damaged documents." },
            { image: ValuablePeace, title: "Peace of Mind", desc: "Ensures legal, financial and personal records are secured and protected." }
        ],

        faq: [
            { question: "What is Valuable Documents Insurance?", answer: "A specialized policy that protects against loss, theft or damage to important documents like deeds, contracts and certificates." },
            { question: "What types of documents are covered?", answer: "Typically covered documents include property deeds and titles, business contracts and agreements, certificates (birth, marriage and academic etc.), legal documents, financial records, blueprints and architectural plans" },
            { question: "What risks are covered under this policy?", answer: "Fire and smoke damage, theft or burglary, accidental damage or misplacement, water damage (e.g. from floods or pipe bursts), vandalism or sabotage" },
            { question: "Who should consider this insurance?", answer: "Individuals with irreplaceable personal or legal documents, businesses, law firms and architects, educational institutions and medical offices, anyone storing critical documents physically." },
            { question: "Is digital data or media covered?", answer: "Some policies may include coverage for digital files, hard drives and storage media—check specific terms." },
            { question: "Does this insurance cover document recovery costs?", answer: "Yes, most policies include restoration, duplication, notarization or reissue costs." }
        ],

        resources: [
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Protecting Legal Documents",
                description: "Learn strategies to safeguard essential legal and financial papers.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Disaster Preparedness for Document Safety",
                description: "How to keep critical records safe during natural disasters.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Understanding Insurance for Documents",
                description: "A complete guide to valuable documents insurance coverage.",
                link: "#"
            }
        ],

        content: "Valuable Documents Insurance protects irreplaceable legal, financial and personal records from loss, theft or damage. It offers coverage for restoration or replacement costs, including professional and legal fees. Essential for individuals and businesses that rely on physical records, this insurance provides peace of mind by ensuring important documents remain protected in any situation."
    },
    "contractor-plant-machinery-insurance": {
        title: "Contractor's Plant & Machinery Insurance",
        icon: ContractorInsurance,
        description: "Specialized coverage for construction equipment, protecting against damage, theft, breakdowns and operational risks both on-site and in transit.",

        hero: {
            title: "Safeguard Your Site Assets",
            subtitle: "Covers equipment damage, theft and breakdowns",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive protection for contractor-owned or leased machinery, ensuring minimal downtime and financial security in case of damage or loss.",

        keyBenefits: [
            { image: PlantProtection, title: "All-Risk Protection", desc: "Covers damage, theft, fire and breakdowns." },
            { image: PlantOnsite, title: "On-Site & Transit Coverage", desc: "Ensures equipment is protected wherever it operates." },
            { image: PlantMinimises, title: "Minimized Downtime", desc: "Fast claims help reduce project delays and losses." }
        ],

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Contractor’s Plant & Machinery Policy",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per asset & construction schedule", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.2% of insured value/year",
                coverage: "Declared value per plant/equipment",
                details: [
                    "Covers sudden breakdown of plant, equipment, tools during operation",
                    "Includes fire, explosion, impact and electrical faults",
                    "Covers dismantling, transportation and re-erection damage",
                    "Option for hire charges during repair period",
                    "24×7 technical support & speedy claim settlement"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Contractor’s Plant & Machinery Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per asset & construction schedule", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.2% of declared value/year",
                coverage: "Based on agreed replacement value",
                details: [
                    "Comprehensive protection for static & mobile machinery",
                    "Covers mechanical breakdown, centrifugal, electrical failure",
                    "Includes damage during testing, erection and commissioning",
                    "Optional business interruption/hire charges cover",
                    "Nationwide surveyor network ensures fast claims"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Contractors’ Plant & Machinery Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per asset & construction schedule", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.25% of insured sum/year",
                coverage: "Insured as per machinery replacement cost",
                details: [
                    'Comprehensive cover for accidental damage to civil construction projects',
                    "Protection against mechanical, electrical or accidental damage",
                    "Includes transportation, erection and commissioning risks",
                    "Suitable add-ons: hire charges, dismantling cover",
                    ' Multi-component: principal, contractor & subcontractor can be jointly insured'

                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Contractor’s Plant & Machinery Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per asset & construction schedule", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.3% of sum insured/year",
                coverage: "Declared factory replacement value",
                details: [
                    "Covers mobile/static equipment breakdown and start-up failures",
                    "Includes mechanical, electrical and inherent defects",
                    "Covers erection, dismantling, testing and commissioning risks",
                    "Rapid claim settlement for minimal downtime",
                    "Fast claims with expert engineers and surveyors"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Plant & Machinery Insurance (Contractor)",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per asset & construction schedule", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.25% of insured amount/year",
                coverage: "Replacement value by machinery asset",
                details: [
                    "Covers accidental damage/loss to construction work on-site",
                    "Third-party liability protection for bodily injury/property damage",
                    "Includes damage during transport, erection, commissioning",
                    "Optional hire charges and business interruption cover",
                    "Coverage includes principal's, contractor's and subcontractor's interests",
                    "Policy aligned with project duration for robust protection",
                    "Hassle-free digital claims experience",
                    "Designed for efficient claims and project continuity"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Contractor’s Plant & Machinery Policy",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Per asset & construction schedule", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.2 %–0.6 % premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.2% of sum insured/year",
                coverage: "Declared asset value per equipment",
                details: [
                    "Covers sudden breakdown, fire, explosion, electrical faults",
                    "Suitable for cranes, generators, compressors, heavy equipment",
                    "Includes coverage during transit, testing and installation",
                    "Optional add-ons: dismantling, hire charges, own loss",
                    "Fast regional support for claims and technical queries"
                ]
            }
        ],

        faq: [
            { question: "What is Contractor’s Plant and Machinery Insurance?", answer: "It’s a policy that covers loss or damage to construction equipment like cranes, excavators and machinery—whether on-site or in transit." },
            { question: "What types of machinery are covered?", answer: "Excavators, cranes, loaders, bulldozers, concrete mixers, compressors and other contractor-owned or leased equipment." },
            { question: "What risks are covered under CPM Insurance?", answer: "Fire, explosion, accidental damage, theft, natural disasters (flood, storm, earthquake) and collision or overturning during use or transit." },
            { question: "Is breakdown or wear and tear covered?", answer: "Normal wear and tear and gradual deterioration are excluded unless specifically added via endorsements." },
            { question: "Where is the coverage applicable?", answer: "At the construction site, during operation or rest, while dismantling, overhauling or in transit (within India)." },
            { question: "Who should buy CPM insurance?", answer: "Civil contractors, infrastructure companies, equipment rental firms and developers using heavy machinery." },
            { question: "How is the premium calculated?", answer: "Premium depends on type and age of machinery, sum insured, site risk profile, duration of coverage and add-ons." }
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Protecting Legal Documents",
                description: "Learn strategies to safeguard essential legal and financial papers.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Disaster Preparedness for Document Safety",
                description: "How to keep critical records safe during natural disasters.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Understanding Insurance for Documents",
                description: "A complete guide to valuable documents insurance coverage.",
                link: "#"
            }
        ],

        content: "Contractor's Plant & Machinery Insurance protects valuable construction and infrastructure equipment from risks like damage, theft, breakdowns and accidents. It ensures minimal downtime, covers both on-site and transit risks and supports contractors with fast claim settlements. Essential for contractors, builders and rental companies to safeguard their operational assets."
    },
    "public-liability-insurance": {
        title: "Public Liability Insurance",
        icon: PublicLiability,
        description: "Protects businesses from legal and financial liabilities arising from third-party bodily injury, property damage and associated legal costs.",

        hero: {
            title: "Protect Your Business from Third-Party Risks",
            subtitle: "Coverage for injury, property damage and legal costs — stay secure, stay compliant",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive liability cover ensuring financial protection and compliance against third-party claims for injury, death or property damage.",

        keyBenefits: [
            { image: PublicCover, title: "Covers Third-Party Injuries", desc: "Protects against legal claims for bodily harm." },
            { image: PublicDamage, title: "Property Damage Protection", desc: "Covers accidental damage to third-party property." },
            { image: PublicLegal, title: "Legal Expense Coverage", desc: "Pays for legal defense and settlement costs." }
        ],

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Public Liability Non-Industrial Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10L – ₹35Cr coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹10K–₹40K/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹10,000/year",
                coverage: "Third-party bodily injury & property damage with legal defense",
                details: [
                    "Covers third-party injury, death & property damage",
                    "Includes legal defense costs & compensations up to policy limits",
                    "Optional add-ons: pollution liability, multi-location coverage, premises extensions",
                    "Extra premium covers convulsions of nature",
                    "Suitable for facilities like food stalls, beauty parlours, sports events"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Public Liability Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10L – ₹5Cr coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "0.05%–0.2% premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹5,000/year",
                coverage: "Non-industrial, industrial & statutory PL Act risks",
                details: [
                    "Third-party injury, accidental death, property damage covered",
                    "Legal defense & retroactive protection on renewals",
                    "Available for non-industrial, industrial & statutory PL Act risks",
                    "Add-ons: pollution risk, transport liability, natural calamity exposures"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Public Liability Plans",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10L – ₹5Cr+ coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹6K–₹50K+/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹6,000 annually",
                coverage: "Industrial and non-industrial liability coverage",
                details: [
                    'PSU-backed core protection: bodily injury, property damage, legal costs',
                    'Options for industrial and non-industrial operations',
                    'Multi-site coverage & customizable extensions (pollution, tenancy, events)'

                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Public Liability Insurance (Industrial & Non-Industrial)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10L – ₹50Cr coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹10K–₹60K+/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹10,000/year",
                coverage: "AOA/AOY configurable limits",
                details: [
                    "Covers third-party injury, death & property damage",
                    "Includes legal defense, investigation & settlement costs",
                    "Flexible structure with limits for “Any One Accident” (AOA) & “Any One Year” (AOY)",
                    "Add-ons: goods in custody, food & beverage, sports facilities, pollution, act of God",
                    "Discounts for higher excess"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Public Liability Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10L – ₹50Cr+ coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹10K–₹60K/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹10,000/year",
                coverage: "Industrial, non-industrial & event-based exposures",
                details: [
                    ' Protects against third-party injury, death, property damage from operations',


                    'Legal costs, settlements, court expenses covered',


                    'Optional add-ons: pollution liability, tenant’s liability, product liability, professional cover',


                    'Suitable for industrial, non-industrial & event-based exposures'

                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Public Liability Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10L – ₹5Cr+ coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹6K–₹50K/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹6,000 annually",
                coverage: "PSU-level third-party liability coverage",
                details: [
                    "Covers bodily injury & property damage",
                    "Multi-premises coverage & industrial risk endorsements",
                    "Add-ons: pollution, tenant’s, natural calamities, transport liability"
                ]
            }
        ],

        faq: [
            { question: "What is Public Liability Insurance?", answer: "It covers legal liability for bodily injury or property damage caused to third parties due to your business operations." },
            { question: "Who needs Public Liability Insurance?", answer: "Any business interacting with clients, customers, vendors or the public—such as retailers, contractors, manufacturers, consultants and event organizers." },
            { question: "What does Public Liability Insurance typically cover?", answer: "Third-party bodily injury or death, property damage, legal fees, court costs and compensation awarded." },
            { question: "What is not covered under Public Liability Insurance?", answer: "Employee injuries, intentional damage, illegal activities, professional errors and contractual liabilities unless included." },
            { question: "How is the premium calculated?", answer: "Based on nature of business, annual turnover, risk exposure, coverage amount and number of business locations." },
            { question: "What is AOA and AOY?", answer: "AOA (Any One Accident) is the maximum per claim payout whereas AOY (Any One Year) is the maximum payout in a policy year." },
            { question: "Is it mandatory?", answer: "It is mandatory under the Public Liability Insurance Act, 1991 for businesses handling hazardous substances. For others, it’s not legally required but strongly recommended." }
        ],

        resources: [
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Legal Compliance for Businesses",
                description: "Learn why public liability insurance is crucial for compliance and protection.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Managing Risk Exposure",
                description: "Tips on reducing public liability risks in everyday operations.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Understanding AOA/AOY Ratios",
                description: "A guide to configuring optimal limits for your public liability policy.",
                link: "#"
            }
        ],

        content: "Public Liability Insurance safeguards businesses from unexpected legal and financial liabilities arising from third-party claims for injury, death or property damage. It covers legal defense, settlement costs and compensations, helping businesses remain compliant and financially secure."
    },
    "agriculture-pump-set-insurance": {
        title: "Agriculture Pump Set Policy",
        icon: AgricultureInsurance,
        description: "Comprehensive cover for pump sets—protecting against fire, theft, breakdowns and more",

        hero: {
            title: "Safeguard Your Farming Operations",
            subtitle: "Comprehensive cover for pump sets—protecting against fire, theft, breakdowns and more",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive insurance for agricultural pump sets, ensuring uninterrupted irrigation and protection against theft, fire, lightning and breakdowns.",

        keyBenefits: [
            { image: AgriCoverage, title: "Comprehensive Coverage", desc: "Protects against theft, fire, lightning and breakdowns." },
            { image: AgriPre, title: "Affordable Premiums", desc: "Cost-effective protection tailored for farmers." },
            { image: AgriOpt, title: "Continuous Operations", desc: "Minimizes disruption to irrigation, ensuring your crops stay nourished." }
        ],

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Agriculture Pump Set Protection Plan",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10,000 – ₹5 L coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Starting ₹1,500/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1,500 annually (subject to pump value & location)",
                coverage: "₹10,000 – ₹5 L (based on pump set value)",
                details: [
                    "Covers theft, fire, lightning and accidental damage to pump sets",
                    "Protection for both the pump and motor components",
                    "Fast claim settlement for minimal disruption",
                    "Affordable premiums for small and large-scale farmers",
                    "Available add-ons for water damage and electrical surge coverage"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Agriculture Pump Set Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹15,000 – ₹10 L coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹2,000 – ₹5,000/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2,000/year",
                coverage: "₹15,000 – ₹10 L",
                details: [
                    "Covers pump set, motor and electrical panel against fire and theft",
                    "Includes damage caused by natural calamities and electrical failure",
                    "Quick claims process to ensure minimal downtime for farmers",
                    "Flexible coverage for single or multiple pump sets",
                    "Optional add-on for water damage protection"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Agriculture Pump Set & Irrigation Protection",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹20,000 – ₹5 L coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹2,000 – ₹6,000/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2,000/year",
                coverage: "₹20,000 – ₹5 L",
                details: [
                    "Comprehensive cover against theft, fire, lightning and breakdowns",
                    "Covers both the irrigation system and pump set components",
                    "Options for extended coverage including water damage and accidents",
                    "Quick claims settlement to ensure business continuity",
                    "Fast and easy claims process"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Agriculture Pump Set Protection",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹10,000 – ₹5 L coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹1,800 – ₹4,500/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1,800/year",
                coverage: "₹10,000 – ₹5 L",
                details: [
                    "Covers damage from natural disasters, fire, lightning and theft",
                    "Includes pump set, motor and electrical components",
                    "Flexible policy terms with optional add-ons for water damage",
                    "Quick claims settlement for business continuity",
                    "Suitable for individual farmers and commercial agricultural operations"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Agriculture Pump Set Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "₹15,000 – ₹5 L coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "₹2,000 – ₹6,000/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2,000/year",
                coverage: "₹15,000 – ₹5 L",
                details: [
                    "Covers all risks related to theft, fire, lightning and accidental damage",
                    "Protection for pump, motor and associated parts",
                    "Flexible coverage options for multiple pump sets",
                    "Fast and hassle-free claims process to avoid downtime",
                    "Add-ons for electrical surges and water damage"
                ]
            }
        ],

        faq: [
            { question: "What does the Agriculture Pump Set Policy cover?", answer: "It provides insurance coverage for agricultural pump sets (up to 25 HP*) against risks like fire, theft, lightning, explosion, flood, storm and accidental damage." },
            { question: "Who is eligible for this policy?", answer: "Farmers or landowners who own and operate agricultural pump sets (up to 25 HP*) for irrigation purposes are eligible for this policy." },
            { question: "How is the premium calculated?", answer: "The premium is based on the pump set's insured value, horsepower (up to 25 HP*), risk location and selected coverage options. Discounts may apply for safety measures." },
            { question: "What is the claim process like?", answer: "Notify the insurer immediately after a loss, submit a duly filled claim form with required documents (e.g., FIR for theft) and allow for inspection. The insurer will assess the damage and process the claim accordingly." },
            { question: "Is theft covered under the policy?", answer: "Yes, theft is covered under the Agriculture Pump Set Policy, provided it is specifically included in the coverage and supported by necessary documentation such as an FIR." }
        ],

        content: "Agriculture Pump Set Insurance protects farmers' essential irrigation equipment against fire, theft, lightning, breakdowns and natural disasters. With affordable premiums and quick claims settlement, it ensures uninterrupted farming operations.",

        resources: [
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Farm Equipment Safety",
                description: "Tips to ensure the safe operation of agricultural pump sets.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Irrigation Best Practices",
                description: "Maximize water efficiency while protecting your pumps.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Insurance for Farm Assets",
                description: "Comprehensive guide to insuring your agricultural equipment.",
                link: "#"
            }
        ]
    },
    "contractor-all-risk": {
        title: "Contractor All Risk Insurance",
        icon: WorkmanCompensation,
        description: "Protect your construction projects against accidents, damage and third-party claims—from start to finish",

        hero: {
            title: "Secure every step of your construction journey",
            subtitle: "Protect your construction projects against accidents, damage and third-party claims—from start to finish",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Comprehensive insurance for construction projects, covering accidental damage, material loss and third-party liabilities from initiation to completion.",

        keyBenefits: [
            { image: Carcoverage, title: "Comprehensive Project Coverage", desc: "Protects construction works, materials and on-site equipment against accidental damage." },
            { image: CarPro, title: "Third-Party Liability Protection", desc: "Covers legal liability for injury or property damage to third parties during construction." },
            { image: CarLoss, title: "Minimized Financial Loss", desc: "Reduces out-of-pocket expenses from unforeseen site incidents, delays or damage." }
        ],

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Contractors All Risk Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Custom (total contract value)", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.1–0.3%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of contract value",
                coverage: "Custom, corresponding to total contract value",
                details: [
                    "Covers accidental physical damage to construction works, buildings, bridges, tunnels",
                    "Includes legal liability for third-party injury and property damage",
                    "Extended cover for subcontractors, principal's interest & site clearing",
                    "Policy term aligns with construction schedule",
                    "Quick claim support for uninterrupted project progress"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Contractors All Risks Insurance",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Contract/work value", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.1–0.3%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of sum insured",
                coverage: "Equivalent to contract/work value",
                details: [
                    "Section I: Material damage to works-in-progress",
                    "Section II: Third-party liability for injury or property damage",
                    "Optional add-ons: debris removal, earthquake, terrorism, maintenance",
                    "Flexible premium payments (quarterly instalments)",
                    "Supports contract extensions via escalation clause"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Contractors All Risk Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Based on project cost", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.1–0.3%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of contract value",
                coverage: "Based on project cost",
                details: [
                    "Comprehensive accidental damage cover for civil projects",
                    "Third-party liability section for injury or damage claims",
                    "Extensions for debris removal, surrounding property, earthquake, demolition",
                    "Joint coverage for principal, contractor & subcontractor"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Contractors All Risk Insurance",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to project value", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.1–0.3%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of contract value",
                coverage: "Up to total contract/project value",
                details: [
                    "Protects civil works from accidental on-site damage",
                    "Third-party liability for site-related injury/damage",
                    "Add-ons: partner interest, debris removal, terrorism, boiler cover",
                    "Rapid claim settlement",
                    "Policy period tailored to project timeline"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Contractor’s All Risk Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Full contract/project valuation", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.1–0.3%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of insured value",
                coverage: "Up to full contract/project valuation",
                details: [
                    "Covers accidental damage/loss to construction work",
                    "Third-party liability for injury/property damage",
                    "Optional cover: debris removal, principal interest, terrorism",
                    "Supports single & multi-location projects",
                    "Efficient claims and project continuity"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Contractor’s All Risk Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Equal to contract value", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.1–0.3%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of contract value",
                coverage: "Equal to contract cost/project value",
                details: [
                    "Accidental damage cover for ongoing works",
                    "Third-party liability protection",
                    "Add-ons: surrounding property, debris, earthquake, terrorism",
                    "Covers principal's, contractor's & subcontractor's interests",
                    "Policy aligned with project duration"
                ]
            }
        ],

        faq: [
            { question: "What is Contractor’s All Risk Insurance?", answer: "CAR Insurance covers construction projects against accidental physical damage to works, materials and third-party liabilities during execution." },
            { question: "Who should buy this policy?", answer: "Contractors, builders, civil engineers, infrastructure developers and project owners involved in construction or renovation projects." },
            { question: "What does the policy typically cover?", answer: "Damage to construction works, equipment and materials, third-party injury or property damage, loss due to fire, storms, theft, collapse or negligence, optional add-ons: debris removal, terrorism, earthquake, surrounding property." },
            { question: "Is third-party liability included?", answer: "Yes, CAR policies include a section for third-party liability—covering injury and property damage caused to others." },
            { question: "What is the policy period?", answer: "The policy is usually valid for the full duration of the project—from site mobilization to completion or handover. Extensions can be added if the project timeline shifts." },
            { question: "How is the premium calculated?", answer: "Premium is based on the total contract value, nature of construction, project duration, risk exposure and selected add-ons. Typically, it ranges from 0.1% to 0.3% of the project cost." },
            { question: "Does it cover damage caused by natural disasters?", answer: "Yes, with appropriate add-ons. Events like earthquakes, floods and storms can be covered under extensions to the base policy." }
        ],

        content: "Contractor All Risk Insurance safeguards construction projects from accidental damage, equipment loss and third-party liabilities, ensuring uninterrupted progress until completion.",

        resources: [
            {
                image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=800&auto=format&fit=crop",
                title: "Construction Site Safety",
                description: "Best practices to keep your construction projects safe and on track.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=800&auto=format&fit=crop",
                title: "Risk Management in Construction",
                description: "Strategies to mitigate risks and protect your project investments.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop",
                title: "Understanding CAR Insurance",
                description: "Everything you need to know about Contractor All Risk coverage.",
                link: "#"
            }
        ]
    },
    "erection-all-risk": {
        title: "Erection All Risk Insurance",
        icon: ElectionInsurance,
        description: "Comprehensive coverage for equipment, staff and liabilities during elections",

        hero: {
            title: "Building Confidence into Every Structure",
            subtitle: "Erection All Risk Insurance for seamless project protection",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Specialized insurance protection against risks faced during election operations—covering assets, staff, liabilities and unforeseen incidents from setup to result day.",

        keyBenefits: [
            { image: EarCov, title: "Accident Cover", desc: "Protects against sudden mishaps." },
            { image: EarLiab, title: "Natural Perils Cover", desc: "Safeguards against floods, storms, earthquakes." },
            { image: EarAcc, title: "Business Confidence", desc: "Protects stakeholders and ensures smooth project delivery." }
        ],

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Election Cover – All Risks Policy",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹50 Cr", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.05–0.15%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: " Depends on Project Size & Duration, Nature of Machinery/Equipment, Erection Method & Safety Standards, Geographic Risk Zone, Claims History / Contractor Profile, Add-On Covers, Deductibles / Excess Chosen",
                coverage: "Depends on Project value, Erection & Commissioning Costs, Civil Engineering Works, Location & Risk Exposure, Third-Party Liability Add-Ons",
                details: [
                    "Covers material damage from unloading to commissioning",
                    "Includes protection against fire, theft, natural perils and accidents",
                    "Third-party liability for property and personal injury",
                    "Flexible add-ons for specific project needs",
                    
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Election Risk Insurance Policy",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹100 Cr", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.05–0.15%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: " Depends on Project Size & Duration, Nature of Machinery/Equipment, Erection Method & Safety Standards, Geographic Risk Zone, Claims History / Contractor Profile, Add-On Covers, Deductibles / Excess Chosen",
                coverage: "Depends on Project value, Erection & Commissioning Costs, Civil Engineering Works, Location & Risk Exposure, Third-Party Liability Add-Ons",
                details: [
                    "Comprehensive protection for erection & installation works",
                    "Covers accidental damage, natural calamities and transit risks",
                    "Strong PSU backing with nationwide service",
                    "Third-party liability extensions available",
                 
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Election All Risk Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹100 Cr+", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.05–0.15%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "Depends on Project Size & Duration, Nature of Machinery/Equipment, Erection Method & Safety Standards, Geographic Risk Zone, Claims History / Contractor Profile, Add-On Covers, Deductibles / Excess Chosen",
                coverage: " Depends on Project value, Erection & Commissioning Costs, Civil Engineering Works, Location & Risk Exposure, Third-Party Liability Add-Ons",
                details: [
                    "Covers project sites, machinery and equipment",
                    "Protection against unforeseen material damage during erection",
                    "Public sector reliability with wide claims network",
                    "Flexible liability cover for contractors & principals"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "All Risks Election & Political Violence Cover",
                icon: "Icicilom",
                iconBg: "bg-blue-100",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹200 Cr", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.05–0.2%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "Depends on Project Size & Duration, Nature of Machinery/Equipment, Erection Method & Safety Standards, Geographic Risk Zone, Claims History / Contractor Profile, Add-On Covers, Deductibles / Excess Chosen",
                coverage: "Depends on Project value, Erection & Commissioning Costs, Civil Engineering Works, Location & Risk Exposure, Third-Party Liability Add-Ons",
                details: [
                    'End-to-end protection: storage, erection, testing & commissioning',


                    'Covers fire, explosion, theft, negligence and natural disasters',


                    'Fast claims settlement with expert risk advisory',


                    'Optional third-party liability up to high limits',

                   

                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Election Risk All–Risk Insurance",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹100 Cr", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.05–0.2%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "Depends on Project Size & Duration, Nature of Machinery/Equipment, Erection Method & Safety Standards, Geographic Risk Zone, Claims History / Contractor Profile, Add-On Covers, Deductibles / Excess Chosen",
                coverage: "Depends on Project value, Erection & Commissioning Costs, Civil Engineering Works, Location & Risk Exposure, Third-Party Liability Add-Ons",
                details: [
                    "Protection for construction machinery, equipment & structures",
                    "Covers material damage and accidental risks at site",
                    "Wide add-on options for tailored coverage",
                    "Reliable claims handling and strong financial backing"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Erection All Risk Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹100 Cr+", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Premium: ~0.05–0.15%", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "Depends on Project Size & Duration, Nature of Machinery/Equipment, Erection Method & Safety Standards, Geographic Risk Zone, Claims History / Contractor Profile, Add-On Covers, Deductibles / Excess Chosen",
                coverage: "Depends on Project value, Erection & Commissioning Costs, Civil Engineering Works, Location & Risk Exposure, Third-Party Liability Add-Ons",
                details: [
                    'Covers unforeseen physical loss or damage during erection',


                    'Includes fire, flood, storm and accident protection',


                    'Optional extensions for third-party liability',


                    'Backed by a trusted PSU legacy',

                ]
            }
        ],

      faq: [
  { 
    question: "What is Erection All Risk (EAR) Insurance?", 
    answer: "It’s a project insurance that protects machinery, equipment and civil works during erection, testing and commissioning." 
  },
  { 
    question: "Who should buy EAR Insurance?", 
    answer: "Contractors, project owners, principals and financiers involved in machinery erection and large installations." 
  },
  { 
    question: "What does it cover?", 
    answer: "Covers accidental damage, fire, theft, natural calamities, faulty operation and third-party liability." 
  },
  { 
    question: "How is the premium decided?", 
    answer: "Premium depends on project value, duration, location, equipment type and add-on covers chosen." 
  },
  { 
    question: "What is the sum insured?", 
    answer: "The sum insured equals the total erected value – including equipment cost, freight, duties, erection and civil work." 
  }
],


        content: "Election All Risk Insurance ensures comprehensive protection for election operations, covering critical assets, liabilities and transit risks to maintain smooth, secure polling processes.",

        resources: [
            {
                image: "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Managing Election Logistics",
                description: "Best practices for securing election assets during operations.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Political Risk Management",
                description: "Strategies to minimize disruptions during election season.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                title: "Understanding Election Risk Insurance",
                description: "An overview of coverage benefits for election-related activities.",
                link: "#"
            }
        ]
    },
    "plate-glass-insurance": {
        title: "Plate Glass Insurance Policy",
        icon: PlantGlassInsurance,
        description: "Safeguard your storefront glass from costly accidental breakages",

        hero: {
            title: "Crystal Clear Protection",
            subtitle: "Safeguard your storefront glass from costly accidental breakages",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading:
            "Specialized insurance to protect shopfront, display and commercial plate glass from accidental breakages, ensuring minimal downtime and fast repairs.",

        keyBenefits: [
            { image: PlateClaims, title: "Fast Claims", desc: "Claim processed within 30 days, hassle-free approval." },
            { image: PlateProtection, title: "Tempered Protection", desc: "Covers accidental breakage, including safety-glass and films." },
            { image: PlateMinimal, title: "Minimal Downtime", desc: "Includes temporary boarding for continued operations." }
        ],

        plans: [
            {
                title: "IFFCO-Tokio",
                subtitle: "Display & Shopfront Cover",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹50 Lakhs", bg: "bg-green-100", color: "text-green-700" },
                    { text: "Premium: Starts at ₹300/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹300/year*",
                coverage: "Up to ₹50 Lakhs",
                details: [
                    "Covers accidental breakages of plate glass in display windows and showcases.",
                    "Includes repair or replacement of reflective films, alarm tapes and ornamentation.",
                    "Temporary boarding or securing costs are covered.",
                    "Tailored premium based on type of glass, location and neighborhood risk.",
                    "Annual policy—quick application & simple claims."
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Commercial Glass Protection",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹50 Lakhs", bg: "bg-green-100", color: "text-green-700" },
                    { text: "Premium: Starts at ₹300/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹300/year*",
                coverage: "Up to ₹50 Lakhs",
                details: [
                    "Accidental breakage covered for display or shopfront glass.",
                    "Covers full replacement costs (excluding frames, scratches, cracks).",
                    "Premium varies with glass type, location and history.",
                    "Annual policy tailored to retail, showrooms and commercial establishments.",
                    "Simple, business-friendly structure with easy purchase."
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Public Sector Plate Glass Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹45 Lakhs", bg: "bg-green-100", color: "text-green-700" },
                    { text: "Premium: Starts at ₹320/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹320/year*",
                coverage: "Up to ₹45 Lakhs",
                details: [
                    "Offers plate glass coverage—common among public sector insurers.",
                    "Covers breakage due to accidental causes (not during renovations).",
                    "Typically excludes frames, scratches, seismic or fire damage.",
                    "Custom quotes based on business setup and glass specifics.",
                    "Annual renewal; claim process straightforward."
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Property Add-on Glass Cover",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹50 Lakhs", bg: "bg-green-100", color: "text-green-700" },
                    { text: "Premium: Starts at ₹330/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹330/year*",
                coverage: "Up to ₹50 Lakhs",
                details: [
                    "Provides plate glass protection under property insurance add-ons.",
                    "Covers accidental breakage including attached films or ornamentation.",
                    "Premium depends on location, sum insured and business history.",
                    "Responsive claim settlement tailored for commercial needs."
                ]
            },
            {
                title: "HDFC ERGO",
                subtitle: "Commercial Property Glass Cover",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹50 Lakhs", bg: "bg-green-100", color: "text-green-700" },
                    { text: "Premium: Starts at ₹340/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹340/year*",
                coverage: "Up to ₹50 Lakhs",
                details: [
                    "Plate glass insurance available under commercial property extensions.",
                    "Protects against accidental breakage and accessories (lettering, films).",
                    "Premium determined by glass type, location and sum insured.",
                    "Modern digital claims interface for quick resolution."
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Public Sector Plate Glass Cover",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Coverage: Up to ₹50 Lakhs", bg: "bg-green-100", color: "text-green-700" },
                    { text: "Premium: Starts at ₹310/year", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹310/year*",
                coverage: "Up to ₹50 Lakhs",
                details: [
                    "Public insurer offering plate glass cover for commercial setups.",
                    "Covers accidental breakage and replacement costs.",
                    "Standard exclusions apply—frames, scratches, natural disasters.",
                    "Premium tailored to risk and sum insured."
                ]
            }
        ],

        faq: [
            {
                question: "What exactly is Plate Glass Insurance?",
                answer: "It's an annual policy covering accidental breakage of plate glass in commercial premises, like showrooms or display windows."
            },
            {
                question: "What’s included in the coverage?",
                answer: "Accidental damage to plain glass, reflective films, lettering, temporary boarding, alarm tapes and ornamentation (if covered)."
            },
            {
                question: "What are common exclusions?",
                answer: "Natural calamities (fires, earthquakes), damage during renovations, superficial scratches, imperfect or cracked glass and unnoticed defects."
            },
            {
                question: "How are premiums calculated?",
                answer: "Based on glass type, location, sum insured, neighborhood risk and claim history. Custom quotes issued post-evaluation."
            },
            {
                question: "How quickly are claims settled?",
                answer: "Claims can be settled in as little as 30 days after filing, depending on documentation and inspection."
            }
        ],

        content:
            "Plate Glass Insurance Policy ensures your storefront, display and commercial glass remain protected against accidental breakages, reducing downtime and unexpected expenses.",

        resources: []
    },
    "fidelity-insurance": {
        "title": "Fidelity Insurance",
        "icon": FidelityInsurance,
        "description": "Protect your business from financial losses caused by employee dishonesty, including theft, fraud and embezzlement",

        "hero": {
            "title": "Safeguard Your Business from Employee Dishonesty",
            "subtitle": "Shield your business against employee theft, fraud and embezzlement with comprehensive fidelity coverage",
            "button": { "text": "Get a Quote", "color": "bg-[#F26422]", "textColor": "text-white" }
        },

        "subheading": "Comprehensive protection against financial losses caused by dishonest acts of employees, helping you secure your assets, maintain trust and safeguard your reputation.",

        "keyBenefits": [
            { image: FidelityPro, "title": "Financial Protection", "desc": "Covers losses from employee theft, fraud or embezzlement." },
            { image: FidelityPeace, "title": "Peace of Mind", "desc": "Safeguards your business assets and reputation." },
            { image: FidelityCov, "title": "Comprehensive Coverage", "desc": "Protects against both intentional and accidental dishonest acts." }
        ],

        "plans": [
            {
                "title": "Iffco Tokio",
                "subtitle": "Employee Dishonesty Cover",
                "icon": "Iffcotokio",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: Custom per employee/position", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ~0.1–0.5%", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.1% of sum insured annually",
                "coverage": "Up to the specified limit per employee or role",
                "details": [
                    "Covers direct financial loss due to employee theft, fraud or embezzlement",
                    ' Ideal for high-risk roles like cashiers, storekeepers, accountants',
                    'Flexible naming: individual employee or position-based or floater',

                    "Designed for businesses with weak internal controls",
                    "Quick claims processing to reduce financial impact"
                ]
            },
            {
                "title": "New India Assurance",
                "subtitle": "Fidelity Guarantee Policy",
                "icon": "NewIndia",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹1 L – ₹10 Cr+", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ~0.1–0.5%", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.1% of sum insured",
                "coverage": "₹1 L to ₹10 Cr+",
                "details": [
                    ' Protects against pecuniary loss from employee dishonesty in office or transit',
                    'Can insure individual employees or groups under one policy',
                    'PSU-backed reliability and wide branch network',
                    'Covers direct loss of money or goods handled by employees',
                    'Add-ons for transit or off-premises work'

                ]
            },
            {
                "title": "United India Insurance",
                "subtitle": "Fidelity Guarantee Insurance",
                "icon": "United",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹1 L – ₹10 Cr+", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ~0.1–0.5%", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.1% of sum insured annually",
                "coverage": "₹1 L to ₹10 Cr+",
                "details": [
                    "Covers financial loss from employee fraud or misappropriation",
                    "Supports both position-wise and floater basis for roles",
                    "Covers loss during employment until policy expiry",
                    'PSU-grade process and timely claim settlements',
                    'Suitable for cash-handling staff, storekeepers, accountants'

                ]
            },
            {
                "title": "ICICI Lombard",
                "subtitle": "Fidelity Guarantee Insurance Policy",
                "icon": "Icicilom",
                "iconBg": "bg-blue-100",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: Up to ₹10 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ~0.1–0.5%", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.1% of sum insured",
                "coverage": "Individual or position-based limits up to ₹10 Cr",
                "details": [
                    'Covers monetary loss due to employee dishonesty or fraud',
                    'Cover for trusted positions: cashier, storekeeper, etc. under named or floater format',
                    'Premium influenced by internal controls and audit systems',
                    'Ideal for firms seeking risk mitigation for key roles'

                ]
            },
            {
                "title": "HDFC Ergo",
                "subtitle": "Fidelity Guarantee Insurance Policy",
                "icon": "Hdfcergo",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: Custom", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ~0.1–0.5%", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.1% of sum insured annually",
                "coverage": "Custom per employee or position",
                "details": [
                    'Protects against financial loss from employee fraud, theft or dishonesty',
                    'Covers collateral, money and assets mishandled by authorised staff',
                    'Option to include terrorism-related dishonesty at extra premium',
                    'Covers dishonest acts during tenure and up to 12 months post-termination',
                    '24/7 in-house claims support for swift settlement'

                ]
            },
            {
                "title": "Oriental Insurance",
                "subtitle": "Fidelity Insurance",
                "icon": "Orintal",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹1 L – ₹10 Cr+", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ~0.1–0.5%", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.1% of sum insured",
                "coverage": "₹1 L to ₹10 Cr+",
                "details": [
                    'Covers direct loss of money due to employee larceny, embezzlement or fraud',
                    'Named employee or position coverage—ideal for cash-handling roles',
                    'PSU security & strong nationwide branch support',
                    'Simple wording makes it easy to explain and implement',
                    'Covers loss during service period only',
                ]
            }
        ],

        "faq": [
            { "question": "What is Fidelity Insurance?", "answer": "Fidelity Insurance protects businesses from financial losses caused by employee dishonesty, including theft, fraud or embezzlement." },
            { "question": "Who should buy Fidelity Insurance?", "answer": "Businesses of all sizes, especially those with employees handling cash, assets or sensitive information should consider Fidelity Insurance." },
            { "question": "What risks are covered under Fidelity Insurance?", "answer": "It typically covers theft of cash or goods by employees, embezzlement or misappropriation, forgery or fraudulent accounting and losses discovered during or after the employee’s tenure (within policy terms)." },
            { "question": "Can I cover all my employees under one policy?", "answer": "Yes. You can opt for named Basis which includes specific individuals, position basis which includes roles (e.g., cashier, storekeeper) and floater basis which includes a group of employees under one sum insured." },
            { "question": "How is the premium calculated?", "answer": "Premium depends on the number of employees covered, type of roles and responsibilities, internal control measures, chosen sum insured. Generally, premiums range from 0.1% to 0.5% of the total coverage amount." },
            // { "question": "Does it cover fraud discovered after the employee leaves?", "answer": "Premium depends on the number of employees covered, type of roles and responsibilities, internal control measures, chosen sum insured. Generally, premiums range from 0.1% to 0.5% of the total coverage amount." },
            { "question": "What documents are required to file a claim?", "answer": "You will typically need proof of loss (audit report, internal inquiry), FIR or complaint (if criminal), employee records, claim form and loss details." },
            { "question": "Does it cover fraud discovered after the employee leaves?", "answer": "Yes, most policies cover fraudulent acts discovered within 12 months of termination, provided the loss occurred during the insured employment period." },
        ],

        "content": "Fidelity Insurance offers peace of mind by safeguarding your business from losses caused by employee dishonesty, whether intentional or accidental. With flexible coverage formats and customizable limits, it is a crucial tool for protecting assets and maintaining trust in your workforce.",

        "resources": [
            {
                "image": "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
                "title": "Understanding Fidelity Insurance",
                "description": "Learn the essentials of protecting your business from employee fraud.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                "title": "Managing Workplace Risk",
                "description": "How to implement controls to prevent employee dishonesty.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?q=80&w=800&auto=format&fit=crop",
                "title": "Choosing the Right Fidelity Policy",
                "description": "A guide to selecting coverage that fits your business needs.",
                "link": "#"
            }
        ]
    },
    "multimedia-liability-insurance": {
        "title": "Multimedia Liability Insurance",
        icon: MultimediaLiability,
        "description": "Coverage for defamation, copyright infringement and other media-related liabilities",

        "hero": {
            "title": "Protect Your Business from Multimedia Risks",
            "subtitle": "Coverage for defamation, copyright infringement and other media-related liabilities",
            "button": { "text": "Get a Quote", "color": "bg-[#F26422]", "textColor": "text-white" }
        },

        "subheading": "Specialized protection for businesses, agencies and content creators against legal liabilities from print, digital and broadcast media operations.",

        "keyBenefits": [
            { image: MultimediaPro, "title": "Defamation Protection", "desc": "Covers legal costs related to defamation claims." },
            { image: MultimediaCopy, "title": "Copyright & Trademark Coverage", "desc": "Safeguards against infringement lawsuits." },
            { image: MultimediaRisk, "title": "Comprehensive Media Risk", "desc": "Protects against liabilities arising from digital, print and broadcast media." }
        ],

        "plans": [
            {
                "title": "Iffco Tokio",
                "subtitle": "Creative Media Liability Cover",
                "icon": "Iffcotokio",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹10 L – ₹5 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: From ₹15,000/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹15,000/year*",
                "coverage": "₹10 L – ₹5 Cr",
                "details": [
                    ' Protects against copyright infringement, defamation and privacy violations in multimedia content',


                    'Covers legal defense costs, settlements and court awards',


                    'Ideal for agencies, content creators and digital marketers',


                    ' Optional add-ons for advertising injury and content-related claims'

                ]
            },
            {
                "title": "New India Assurance",
                "subtitle": "Multimedia Liability Insurance",
                "icon": "NewIndia",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹10 L – ₹5 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹12k – ₹50k/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹12,000/year*",
                "coverage": "₹10 L – ₹5 Cr",
                "details": [
                    ' Shields media professionals from claims due to libel, slander, defamation and image rights',
                    'Covers cost of legal defense and claim settlements',

                    'Flexible cover for print, digital, broadcast and social media projects',


                    'Optional extension for data privacy or cyber-related liabilities'

                ]
            },
            {
                "title": "United India Insurance",
                "subtitle": "Media & Content Liability Plan",
                "icon": "United",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹10 L – ₹5 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹12k – ₹45k/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹12,000/year*",
                "coverage": "₹10 L – ₹5 Cr",
                "details": [
                    'Protects against intellectual property infringement and reputational risks',


                    'Covers legal expenses, settlements and third-party claims',


                    'Suits agencies, influencers, publishers and broadcasters',

                    'Add-on options for privacy breach and product disparagement'

                ]
            },
            {
                "title": "ICICI Lombard",
                "subtitle": "Media Liability Insurance",
                "icon": "Icicilom",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹10 L – ₹10 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹20k – ₹60k/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹20,000/year*",
                "coverage": "₹10 L – ₹10 Cr",
                "details": [
                    ' Covers multimedia errors including copyright, trademark, defamation and privacy breaches—under their cyber liability suite',
                    'Legal defense, settlements and award costs included',


                    'Tailored for content agencies, app developers and online publishers',

                    'Optional extensions for advertising and social media campaigns'

                ]
            },
            {
                "title": "HDFC Ergo",
                "subtitle": "Media & Privacy Liability Cover",
                "icon": "Hdfcergo",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹10 L – ₹10 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹18k – ₹55k/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹18,000/year*",
                "coverage": "₹10 L – ₹10 Cr",
                "details": [
                    "Protects against defamation, invasion of privacy, copyright/trademark infringement",
                    "Includes legal defense and claim payment",
                    "Optional add-ons for advertising injury and data breaches",
                    "Ideal for production houses, PR agencies and digital media"
                ]
            },
            {
                "title": "Oriental Insurance",
                "subtitle": "Multimedia Liability Insurance",
                "icon": "Orintal",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹10 L – ₹5 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹12k – ₹50k/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹12,000/year*",
                "coverage": "₹10 L – ₹5 Cr",
                "details": [
                    "Guards against media-related legal liabilities: defamation, IP violations, media negligence",
                    "Suitable for print, digital, broadcast and event media",
                    "Extensions for privacy breaches and advertising content",
                    "Includes defense costs and third-party claims"
                ]
            }
        ],

        "faq": [
            { "question": "What is Multimedia Liability Insurance?", "answer": "Multimedia Liability Insurance covers businesses against risks like defamation, copyright infringement and other media-related legal liabilities." },
            { "question": "Who needs this insurance?", "answer": "Businesses, content creators, media agencies and individuals involved in producing or distributing digital, print or broadcast media." },
            { "question": "What does this insurance cover?", "answer": "It covers defamation, infringement of intellectual property rights, advertising errors and other media-related legal claims." },
            { "question": "Why is Multimedia Liability Insurance important?", "answer": "It helps protect against costly lawsuits and legal fees arising from media-related issues that can damage your business or reputation." },
            { "question": " Does Multimedia Liability Insurance cover social media risks?", "answer": "Yes, it can cover risks associated with social media content, including defamation, privacy violations and copyright infringement." },
            { "question": "Is legal defense included in this insurance?", "answer": "Yes, the policy typically includes coverage for legal defense costs in the event of a lawsuit related to media content." }
        ],

        "content": "Multimedia Liability Insurance offers comprehensive protection against legal liabilities in the creation and distribution of media content—covering print, digital, broadcast and social channels.",

        "resources": [
            {
                "image": "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                "title": "Managing Media Risks",
                "description": "Best practices to reduce exposure to multimedia legal claims.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1551033406-611cf9a28f67?q=80&w=800&auto=format&fit=crop",
                "title": "Copyright Law Basics for Creators",
                "description": "Understanding intellectual property rights in media production.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                "title": "Social Media Compliance",
                "description": "How to stay compliant and avoid liability on social platforms.",
                "link": "#"
            }
        ]
    },
    "kidnap-ransom-extortion-policy": {
        "title": "Kidnap, Ransom & Extortion Policy",
        icon: Kidnapransom,
        "description": "Coverage for detention, ransom demands and extortion events with expert crisis response support.",

        "hero": {
            "title": "Protect Against Kidnap, Ransom & Extortion Threats",
            "subtitle": "Coverage for detention, ransom demands and extortion events",
            "button": { "text": "Get a Quote", "color": "bg-[#F26422]", "textColor": "text-white" }
        },

        "subheading": "Specialized coverage against kidnap, ransom demands, extortion threats and wrongful detention, with 24/7 crisis response and worldwide protection.",

        "keyBenefits": [
            { image: KidnapPro, "title": "Financial Protection", "desc": "Covers ransom payments, loss of income and related expenses." },
            { image: KidnapCrisis, "title": "Crisis Response Support", "desc": "Access to expert negotiators, consultants and legal advisors." },
            { image: KidnapGlobal, "title": "Global Coverage", "desc": "Protection for individuals and employees anywhere in the world." }
        ],

        "plans": [
            {
                "title": "Iffco Tokio",
                "subtitle": "Kidnap, Ransom & Extortion Cover",
                "icon": "Iffcotokio",
                "iconBg": "bg-blue-100",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: Up to ₹40 Cr*", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹4–12 Lakh*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹4–12 Lakh*",
                "coverage": "Up to ₹40 Cr*",
                "details": [
                    '  Covers ransom/extortion payments, loss of ransom in transit, plus medical & personal accident',


                    'Provides for crisis consultants, negotiator fees and legal expenses',


                    'Includes wrongful detention coverage',

                    'Covers product, cyber and criminal extortion events',


                    '24/7 emergency response and global support'

                ]
            },
            {
                "title": "New India Assurance",
                "subtitle": "K&R All Risk Policy",
                "icon": "NewIndia",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹8–40 Cr*", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: 3.3–10.5k/employee/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "3.3k per employee/year*",
                "coverage": "₹8–40 Cr*",
                "details": [
                    'Covers ransom/extortion, delivery loss, wrongful detention and disappearance',
                    'Includes crisis response consultancy and legal defense',
                    'Covers political violence and threat-only events',
                    'Option for trauma, PR expenses and evacuation',
                    'Customizable limits for employees, families and assets',

                ]
            },
            {
                "title": "United India Insurance",
                "subtitle": "Kidnap & Ransom Insurance",
                "icon": "United",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹40 Cr*", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹4.29–₹12.87 Lakh/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹4.29 Lakh/year*",
                "coverage": "₹40 Cr*",
                "details": [
                    "Comprehensive cover: ransom, extortion, wrongful detention and hijack",
                    "Covers ransom in transit and delivery failures",
                    "Includes crisis management consulting and negotiation",
                    '  Includes legal liability & personal accident protection',


                    'Option for business interruption and PR expense add-ons'

                ]
            },
            {
                "title": "ICICI Lombard",
                "subtitle": "Kidnap, Ransom & Extortion Cover",
                "icon": "Icicilom",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹8–40 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹3–10 Lakh/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹3 Lakh/year* per executive",
                "coverage": "₹8–40 Cr",
                "details": [
                    'Covers ransom and extortion including cyber extortion threats',
                    'Includes negotiators, crisis consultants and legal costs',
                    'Covers wrongful detention and hostage crisis',
                    'Additional expenses: medical, travel, salary continuation, PR',
                    'Popular with contractors and executives in high-risk zones'

                ]
            },
            {
                "title": "HDFC Ergo",
                "subtitle": "Kidnap, Ransom & Extortion Insurance",
                "icon": "Hdfcergo",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: ₹8–40 Cr", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹3–13 Lakh/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹3 Lakh/year*",
                "coverage": "₹8–40 Cr",
                "details": [
                    "Reimburses ransom/extortion payments and transit losses",
                    "Provides negotiators and crisis consultants",
                    "Covers wrongful detention and legal liabilities",
                    "Medical, delivery and personal accident expenses included",
                    "Optional terrorism, evacuation and reputational injury cover"
                ]
            },
            {
                "title": "Oriental Insurance",
                "subtitle": "Kidnap & Ransom Cover",
                "icon": "Orintal",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Coverage: Up to ₹40 Cr*", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "Premium: ₹3–10 Lakh/year*", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "₹3 Lakh/year* per person",
                "coverage": "Up to ₹40 Cr*",
                "details": [
                    "Covers ransom, extortion and wrongful detention",
                    "Includes ransom delivery/transit, personal accident and legal fees",
                    ' Crisis management, medical, and evacuation costs covered',
                    'Optional PR, business interruption, and political violence cover',

                    "Confidential issuance with code names for insured individuals"
                ]
            }
        ],

        "faq": [
            { "question": "What is Kidnap, Ransom & Extortion (K&R) Insurance?", "answer": "Provides financial protection and expert support in cases of kidnapping, ransom demands, extortion and unlawful detention." },
            { "question": "Who should consider this policy?", "answer": "Corporate executives, high-net-worth individuals, journalists, NGO workers, diplomats and companies with global or remote operations should strongly consider K&R coverage." },
            { "question": "What does the policy typically cover?", "answer": "Ransom and extortion payments, loss during ransom delivery, crisis response consultants and negotiator fees, legal expenses and liability and personal accident, trauma counseling and evacuation." },
            { "question": "Is ransom reimbursed or paid directly?", "answer": "Insurers do not directly pay ransoms. The insured party typically pays the ransom and the amount is later reimbursed upon claim submission and verification." },
            { "question": "Does the policy cover threats or attempted extortion?", "answer": "Yes, most K&R policies cover credible threats and attempted extortion, including associated costs like security measures and crisis management." },
            { "question": " Will my coverage apply globally?", "answer": "Yes. Most K&R policies provide worldwide coverage, including travel to high-risk countries—though some exclusions (like active war zones) may apply." },
            { "question": "Is my identity kept confidential under this policy?", "answer": "Yes, the policy ensures confidentiality, with all claims and details handled discreetly to protect your privacy and security." }
        ],

        "content": "Kidnap, Ransom & Extortion (K&R) Insurance safeguards individuals and businesses from the severe financial and operational risks of kidnapping, ransom demands and extortion events—backed by expert crisis management and global support.",

        "resources": [
            {
                "image": "https://images.unsplash.com/photo-1556740772-1a741367b93e?q=80&w=800&auto=format&fit=crop",
                "title": "Managing Kidnap & Extortion Risks",
                "description": "Best practices for reducing exposure to kidnap and extortion threats.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                "title": "Corporate Travel Security",
                "description": "Essential safety measures for executives and employees in high-risk zones.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                "title": "Crisis Response Planning",
                "description": "How to prepare your organization for potential ransom or extortion events.",
                "link": "#"
            }
        ]
    },
    "crop-insurance": {
        "title": "Crop Insurance",
        "icon": CropInsurancePolicy,
        "description": "Comprehensive coverage to protect farmers from financial losses caused by natural disasters, pests and crop failure, ensuring income stability and food security.",

        "hero": {
            "title": "Protect Your Crop, Secure Your Future",
            "subtitle": "Comprehensive coverage against natural disasters, pests and crop failure",
            "button": { "text": "Get a Quote", "color": "bg-[#F26422]", "textColor": "text-white" }
        },

        "subheading": "Safeguard your livelihood with crop insurance plans that cover yield loss, post-harvest damage, pest attacks and unpredictable weather conditions—tailored for farmers of all scales.",

        "keyBenefits": [
            { image: CropFinance, "title": "Financial Security", "desc": "Protects against losses due to natural disasters, pests and crop failure." },
            { image: CropRisk, "title": "Risk Mitigation", "desc": "Helps stabilize income during unpredictable farming conditions." },
            { image: CropPeace, "title": "Peace of Mind", "desc": "Provides coverage for both small and large-scale farmers." }
        ],

        "plans": [
            {
                "title": "Iffco Tokio",
                "subtitle": "PMFBY / Weather-Based Crop Insurance",
                "icon": "Iffcotokio",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Area & individual assessment", "bg": "bg-green-100", "color": "text-green-700" },
                    { "text": "Govt-supported claims", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "2% (Kharif), 1.5% (Rabi), 5% (Commercial/Horticulture)",
                "coverage": "Sum insured based on full cost of cultivation",
                "details": [
                    "Protects against yield losses from drought, floods, unseasonal rain, hailstorms, pests, diseases",
                    "Supports area-based and individual loss models",
                    "Covers post-harvest losses within two weeks of harvest",
                    "Available for food grains, oilseeds and horticultural crops",
                    "Fast, government-supported claim process"
                ]
            },
            {
                "title": "New India Assurance",
                "subtitle": "Horticulture & Field Crop Insurance",
                "icon": "NewIndia",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Horticulture & plantation focus", "bg": "bg-green-100", "color": "text-green-700" },
                    { "text": "Optional theft & pest cover", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "Actuarial (2%–5% of sum insured)",
                "coverage": "Based on input cost (manure, labor, seedlings, etc.)",
                "details": [
                    'Covers plants, trees, fruits and field crops from fire, lightning, flood and riots',
                    'Insures against both standing crop losses and natural disasters',
                    'Ideal for horticulture and plantation crops',


                    'Optional cover for theft, pest damage or irrigation mishaps'

                ]
            },
            {
                "title": "United India Insurance",
                "subtitle": "Field & Tree Crop Protection",
                "icon": "United",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Post-harvest loss cover", "bg": "bg-green-100", "color": "text-green-700" },
                    { "text": "Customizable risk cover", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "Actuarial (2%–5% of sum insured)",
                "coverage": "Based on cost of cultivation & crop season",
                "details": [
                    'Shields field crops and horticultural plantations from natural perils',

                    'Covers both standing crop and post-harvest losses (weather-dependent)',


                    'Customizable for pests, diseases, flood and storms',


                    'PSU reliability with regional and individual coverage'

                ]
            },
            {
                "title": "ICICI Lombard",
                "subtitle": "Weather-Indexed Crop Insurance",
                "icon": "Icici",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Weather index payouts", "bg": "bg-green-100", "color": "text-green-700" },
                    { "text": "Quick claim settlement", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "Actuarial (crop & region-specific)",
                "coverage": "Based on weather index representing crop value",
                "details": [
                    ' Pays indemnity for adverse weather triggers—rainfall deficit/excess, temperature extremes, wind, humidity',


                    'Covers defined perils across food grains, oilseeds, commercial crops',


                    'Quick payouts based on verifiable weather data, reducing delay',


                    'Minimal documentation—server data-driven approach'

                ]
            },
            {
                "title": "HDFC Ergo",
                "subtitle": "Crop / Weather Insurance Cover",
                "icon": "Hdfc",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Weather & pest cover", "bg": "bg-green-100", "color": "text-green-700" },
                    { "text": "Area or farm level", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "Actuarial (based on crop & location)",
                "coverage": "Based on crop input cost/value",
                "details": [
                    'Covers yield losses due to adverse weather, pests or plant diseases',


                    'Suitable for rain-dependent and irrigated crops',


                    'Payouts aligned with area-level or farm-level assessments',


                    'Premiums based on historical weather and hypothesis of risk'

                ]
            },
            {
                "title": "Oriental Insurance",
                "subtitle": "PMFBY Crop Insurance",
                "icon": "Orintal",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Govt PMFBY scheme", "bg": "bg-green-100", "color": "text-green-700" },
                    { "text": "Full crop value cover", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "2% (Kharif), 1.5% (Rabi), 5% (Commercial/Horticulture)",
                "coverage": "Full crop value as per PMFBY guidelines",
                "details": [
                    ' Offers standard PMFBY coverage under government mandate',


                    'Covers yield loss, post-harvest damage',


                    'Covers third-party crop losses via flood/insurance models',


                    'PSU-backed claim settlement under government scheme'

                ]
            }
        ],

        "faq": [
            { "question": "What is Crop Insurance?", "answer": "Crop insurance protects farmers against financial losses due to crop failure or damage caused by natural calamities, pests and diseases." },
            { "question": "Which crops are covered?", "answer": "Most policies cover food grains, oilseeds, commercial crops (like cotton or sugarcane) and horticultural crops (like fruits and vegetables)." },
            { "question": "What risks are covered?", "answer": "Drought, flood, hail, cyclone and unseasonal rain, pests and plant diseases, fire, lightning and storm damage Some plans also cover post-harvest losses." },
            { "question": "Who can buy crop insurance?", "answer": "Farmers, growers and agricultural producers of all sizes, including individual farmers, cooperatives and agribusinesses can purchase crop insurance." },
            { "question": "How is the premium calculated?", "answer": "The premium is based on factors such as the type of crop, the area’s risk level, the coverage amount and the historical yield or production data." },
            { "question": "What is the claim process?", "answer": "Claims are processed based on weather data, crop-cutting experiments or area-based assessments. Some policies offer fast payouts via weather index triggers." },
            { "question": "Is there a deadline to apply?", "answer": "Yes, usually before the planting season or a cut-off date set by the insurer." }
        ],

        "resources": [
            {
                "image": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop",
                "title": "Best Practices for Crop Protection",
                "description": "Learn essential tips to safeguard your crops from weather and pests.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop",
                "title": "Understanding PMFBY",
                "description": "A complete guide to the Pradhan Mantri Fasal Bima Yojana scheme.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop",
                "title": "Weather Risk & Farming",
                "description": "How weather index-based insurance benefits farmers.",
                "link": "#"
            }
        ],

        "content": "Crop Insurance provides farmers with financial protection against losses from natural disasters, pests and crop failure. It ensures income stability, supports post-harvest damage claims and offers quick payouts under weather-indexed schemes. Suitable for all types of farmers, agribusinesses and cooperatives, these policies reduce financial risks in agriculture."
    },
    "art-insurance": {
        "title": "Art Insurance",
        icon: Artinsurance,
        "description": "Comprehensive coverage for valuable artworks against loss, theft, damage and restoration costs, with worldwide protection whether in storage, transit or display.",

        "hero": {
            "title": "Protect Your Priceless Art Collection",
            "subtitle": "Comprehensive coverage for loss, theft, damage and restoration of artworks",
            "button": { "text": "Get a Quote", "color": "bg-[#F26422]", "textColor": "text-white" }
        },

        "subheading": "Tailored insurance solutions for fine art collectors, galleries and institutions, ensuring peace of mind and financial protection against unforeseen risks anywhere in the world.",

        "keyBenefits": [
            { image: ArtLoss, "title": "Loss & Theft Protection", "desc": "Covers theft, loss or accidental damage to artworks." },
            { image: ArtCoverage, "title": "Restoration Coverage", "desc": "Includes costs for repair and restoration of damaged pieces." },
            { image: ArtGlobal, "title": "Global Coverage", "desc": "Protects your art whether at home, in transit or on display worldwide." }
        ],

        "plans": [
            {
                "title": "Iffco Tokio",
                "subtitle": "Fine Arts Insurance",
                "icon": "Iffcotokio",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Worldwide coverage", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "0.2%–0.5% premium", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.2% of insured value/year",
                "coverage": "Customized; up to agreed market value",
                "details": [
                    ' Covers accidental loss or damage to art, collectibles and antiques',
                    'Insures artworks in transit, display or storage—including exhibitions',

                    "Agreed-value basis ensures full payout without depreciation",
                    "Worldwide territorial coverage (within policy schedule)",
                    "Simple claims process tailored for high-value pieces"
                ]
            },
            {
                "title": "New India Assurance",
                "subtitle": "Fine Art & Antique Cover",
                "icon": "NewIndia",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Transit coverage included", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "0.2%–0.6% premium", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.2% of sum insured/year",
                "coverage": "Up to market value of the collection",
                "details": [
                    'Protects against fire, theft, accidental breakage and natural disasters',
                    "Covers artworks during movement—transit insurance included",
                    "Agreed-value settlement ensures complete valuation support",
                    "Extension options: display coverage, packing/unpacking"
                ]
            },
            {
                "title": "United India Insurance",
                "subtitle": "Artwork and Antique Insurance",
                "icon": "United",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "PSU-backed reliability", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "0.2%–0.5% premium", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.2% of insured amount/year",
                "coverage": "Up to full agreed market value",
                "details": [
                    "Insures fine art, antiques and collectibles in homes, offices or galleries",
                    "Covers risks including burglary, fire and vandalism",
                    "Optional transit and exhibition extension",
                    "PSU-backed reliability and claims processing"
                ]
            },
            {
                "title": "ICICI Lombard",
                "subtitle": "Fine Arts & Collectibles Cover",
                "icon": "Icicilom",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Agreed-value basis", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "₹20k–₹50k/year for ₹1 Cr value", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~₹20,000/year for ₹1 Cr value",
                "coverage": "Up to ₹10 Cr+ depending on appraised value",
                "details": [
                    "Covers art pieces, antiques and collectibles against accidental damage, theft, fire and natural perils",
                    "Includes transit to/from exhibitions",
                    "Global coverage on agreed-value basis",
                    "Easy claims handling with art-valuation expertise"
                ]
            },
            {
                "title": "HDFC Ergo",
                "subtitle": "Fine Art Insurance Policy",
                "icon": "Hdfcergo",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "Display & transit cover", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "0.25%–0.6% premium", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.25% of insured value/year",
                "coverage": "Up to market value as agreed",
                "details": [
                    "Protects against loss or damage at home, gallery, transit or exhibition",
                    "Covers fire, breakage, theft, storm and water damage",
                    "Offers agreed-value settlement—no depreciation involved",
                    "Extensions available for packing and display setups"
                ]
            },
            {
                "title": "Oriental Insurance",
                "subtitle": "Artwork & Antique Insurance",
                "icon": "Orintal",
                "iconBg": "bg-blue-50",
                "iconColor": "text-[#F26422]",
                "tags": [
                    { "text": "PSU-backed claims", "bg": "bg-blue-100", "color": "text-[#F26422]" },
                    { "text": "0.2%–0.5% premium", "bg": "bg-yellow-100", "color": "text-yellow-800" }
                ],
                "starting": "~0.2% of insured value/year",
                "coverage": "Custom up to market value",
                "details": [
                    "Covers accidental damage, theft, fire and natural perils for artwork and antiques",
                    "Transit/exhibition coverage available as add-on",
                    "Agreed-value payouts—peace of mind for collectors",
                    "PSU reliability with simplified claim procedure"
                ]
            }
        ],

        "faq": [
            { "question": "What is Art Insurance?", "answer": "Art insurance provides coverage for valuable artworks against risks like theft, damage, loss and accidental destruction, ensuring protection for collectors and galleries." },
            { "question": "What types of art are covered under the policy?", "answer": "The policy typically covers paintings, sculptures, photographs, antiques and other valuable artwork, including those on display, in storage or in transit." },
            { "question": "Do I need an appraisal to get my artwork insured?", "answer": "Yes, an appraisal is usually required to determine the value of the artwork and set the appropriate coverage amount." },
            { "question": "Does the policy cover art during transit or exhibition?", "answer": "Yes, most art insurance policies cover artworks during transit and while on display at exhibitions or galleries." },
            { "question": "Is theft covered under art insurance?", "answer": "Yes, art insurance covers theft, including stolen artwork from galleries, private collections or while in transit." },
            { "question": "How is the value of my art determined?", "answer": "The value is typically determined through an appraisal by a certified expert, considering factors like market value, provenance, condition and rarity." },
            { "question": "What is the claims process like for art insurance?", "answer": "To file a claim, report the loss or damage to the insurer, provide necessary documentation and allow for an assessment. The insurer will review the claim and determine compensation based on the policy terms." }
        ],

        "resources": [
            {
                "image": "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                "title": "Caring for Your Art Collection",
                "description": "Best practices for protecting your art from environmental damage and theft.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                "title": "Understanding Art Valuation",
                "description": "How professional appraisals determine the value of artworks.",
                "link": "#"
            },
            {
                "image": "https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                "title": "Art Insurance Explained",
                "description": "A complete guide to insuring your art collection effectively.",
                "link": "#"
            }
        ],

        "content": "Art Insurance Policy offers financial protection for valuable artworks, antiques and collectibles against loss, theft, accidental damage and restoration expenses. It provides worldwide coverage, agreed-value settlements and options for transit or exhibition protection, making it essential for collectors, galleries and institutions."
    },
    "farmer-package-policy": {
        title: "Farmer Package Policy",
        icon: FarmerPackageInsurance,
        description: "Comprehensive protection for farmers covering crops, livestock, equipment, property and personal accidents under one convenient policy.",
        hero: {
            title: "Comprehensive Protection for Your Farming Business",
            subtitle: "Coverage for crops, livestock, equipment and more, all in one policy",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
        },
        subheading: "Safeguard your farming livelihood with all-in-one coverage tailored to your specific agricultural needs.",
        plans: [
            {
                title: "HDFC ERGO",
                subtitle: "Kisan Sarva Suraksha Kawach",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Covers Livestock & Equipment", bg: "bg-green-100", color: "text-green-800" },
                    { text: "Flexible Sum Insured", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "Varies by selected sections and sum insured",
                coverage: "Up to ₹50,000 for property damage in Plan I",
                details: [
                    '  Comprehensive coverage for farm assets, livestock and personal accident.',


                    'Insures agricultural pumpsets, animal-driven carts and household contents.',

                    "Optional tractor and farm equipment coverage",
                    "Personal accident cover for insured and family",
                    "Flexible sum insured options for each section",
                ],
            },
            {
                title: "IFFCO Tokio",
                subtitle: "Kisan Suvidha Bima",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Household & Produce Cover", bg: "bg-green-100", color: "text-green-800" },
                    { text: "Includes Tractor Insurance", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "Varies by section and sum insured",
                coverage: "₹50,000 for household contents",
                details: [
                    "Covers household contents against fire, burglary and perils",
                    "Farm produce coverage against fire and burglary",
                    "Includes tractor insurance",
                    "Personal accident & critical illness cover",
                    "Tailored for rural households",
                ],
            },
            {
                title: "United India Insurance",
                subtitle: "Farmers Package Policy",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Fire & Allied Perils", bg: "bg-green-100", color: "text-green-800" },
                    { text: "Optional Equipment Cover", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "Premium as per selected section rates",
                coverage: "E.g., ₹100 for Class I construction; ₹5 per ₹100 sum insured for fire",
                details: [
                    "Fire and allied peril cover for buildings and contents",
                    "Coverage for farm produce (excluding open storage).",
                    "Covers burglary, livestock and pumpsets",
                    "Optional animal-driven cart and tractor coverage",
                    "Extras like pedal cycles & TV/VCR coverage",
                ],
            },
            {
                title: "ICICI Lombard",
                subtitle: "Farmer Package Policy",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Crops & Livestock", bg: "bg-green-100", color: "text-green-800" },
                    { text: "Household Protection", bg: "bg-yellow-100", color: "text-yellow-800" },
                ],
                starting: "Based on selected sections and sum insured",
                coverage: "Flexible sum insured options",
                details: [
                    ' Coverage for crops, livestock and agricultural assets.',


                    'Personal accident cover for the insured and family.',


                    'Optional coverage for tractors and farm equipment.',


                    'Protection for residential structures and household contents.',


                    'Flexible sum insured options across various sections'

                ],
            },
         
        ],
        keyBenefits: [
            { image: FarmerCov, title: "All-in-One Coverage", desc: "Protection for crops, livestock, equipment and property." },
            { image: FarmerRisk, title: "Risk Mitigation", desc: "Safeguards against natural disasters, theft and accidents." },
            { image: FarmerOptions, title: "Flexible Options", desc: "Tailored to meet the specific needs of farmers and their operations." },
        ],
        faq: [
            { question: "What is a Farmer Package Policy?", answer: "A Farmer Package Policy is a comprehensive insurance plan that covers various farming assets like crops, livestock, machinery and farm property under a single policy." },
            { question: "Who can buy this policy?", answer: "Individual farmers, farm owners, tenant farmers and agricultural businesses involved in farming operations can buy this policy." },
            { question: "What does the policy typically cover?", answer: "It usually covers crops, livestock, farm equipment, residential and farm structures, personal accident and liability risks associated with farming activities." },
            { question: "Is crop damage due to weather included?", answer: "Yes, most Farmer Package Policies include coverage for crop damage caused by weather events like drought, floods, storms and hail, depending on the policy terms." },
            { question: "Can I customize my policy based on my farm needs?", answer: "Yes, the policy is flexible and can be tailored to cover specific     risks based on your farm’s size, operations and assets." },
            { question: "What is the policy duration?", answer: " The typical duration of a Farmer Package Policy is one year, with the option to renew annually." },
            { question: "How do I file a claim?", answer: " Notify the insurer immediately, submit a completed claim form with supporting documents and allow inspection. The insurer will assess the loss and process the claim as per policy terms." },
        ],
        resources: [
            {
                image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1170&auto=format&fit=crop",
                title: "Complete Guide to Farmer Package Insurance",
                description: "Understand how to protect your entire farming business under one policy.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1170&auto=format&fit=crop",
                title: "Government Subsidies for Farmer Insurance",
                description: "Find out how to reduce your premium costs with subsidy programs.",
                link: "#",
            },
            {
                image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1170&auto=format&fit=crop",
                title: "Best Practices for Farm Risk Management",
                description: "Tips to minimise losses and make the most of your insurance coverage.",
                link: "#",
            },
        ],
        content: "The Farmer Package Policy is an all-in-one protection solution for farmers, covering everything from crops and livestock to farm equipment and residential property. With flexible options and tailored coverage, it offers peace of mind and financial security against a wide range of risks."
    },
    "business-suraksha-policy": {
        title: "Business Suraksha Policy",
        icon: BusinessSurkshaPolicy,
        description: "Comprehensive insurance coverage for businesses against fire, theft, natural calamities and liabilities—ideal for protecting premises, stock, equipment and operations.",

        hero: {
            title: "Protect Your Business, Secure Your Future",
            subtitle: "Comprehensive Coverage for Fire, Theft, Liability and Natural Calamities",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Safeguard your physical assets, stock, machinery and legal liabilities with customizable all-in-one protection plans tailored for small to medium enterprises.",

        keyBenefits: [
            { image: SurakshaCover, title: "Covers Fire, Theft & Natural Calamities", desc: "Safeguards physical assets from major risks" },
            { image: SurakshaPro, title: "Protects Stock & Machinery", desc: "Ensures coverage for damage or loss to business assets" },
            { image: SurakshaLiability, title: "Liability Protection", desc: "Covers legal liabilities to third parties" }
        ],

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Trade Suvidha Policy",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Business asset-based coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Affordable premium", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2.25 per ₹1,000 of sum insured (applicable to fire & allied perils)",
                coverage: "Based on value of business assets",
                details: [
                    "Covers fire, burglary, natural disasters & electronic equipment damage",
                    "Includes personal accident, fidelity, burglary and money-in-transit cover",
                    "Optional add-ons: cash in safe, public liability, glass breakage"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Bharat Sookshma Udyam Suraksha Policy (≤ ₹5 Cr risk)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "MSME Focused", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Quick claims", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of sum insured",
                coverage: "Up to ₹5 Cr",
                details: [
                    "Protection for building, machinery, stock and plant against fire and perils",
                    "Includes additions, temporary removals, debris removal and outside stocks",
                    "24/7 support with claims processed within 10 days"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Corporate–Office Package",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Custom coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Wide protection", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of sum insured",
                coverage: "Custom by asset value",
                details: [
                    "Covers fire, burglary, all-risk, legal liability, data restoration and in‑transit cash",
                    "Includes personal accident, fidelity, cheque forgery, glass damage",
                    "Add-ons: earthquake, terrorism, loss of rent, tenant’s liability"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Corporate/Office Package Insurance",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Modular add-ons", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Comprehensive cover", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of sum insured",
                coverage: "Based on insured assets",
                details: [
                    "Comprehensive protection: fire, theft, all-risk equipment cover, liability",
                    "Covers money, fidelity, personal accident and more",
                    "Modular add-ons: terrorism, earthquake, loss of rent, transit"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Business Shield / Corporate Cover",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Flexible protection", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Fast claim", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹10,000+ for ₹1 Cr asset value",
                coverage: "Customizable to suit MSMEs",
                details: [
                    "Covers fire, theft, natural perils, burglary, cash, debris removal",
                    "Includes personal accident, fidelity, money in transit, data loss",
                    "Add-ons: liability, glass breakage, tenant’s improvements"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Business Package Policy",
                icon: "Orintal",
                iconBg: "bg-blue-100",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "All-in-one cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Tailored for SMEs", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.1% of sum insured",
                coverage: "Based on asset sum insured",
                details: [
                    "All-in-one cover: fire, burglary, machinery breakdown, money, fidelity",
                    "Optional extensions: liability, earthquake, terrorism, rent loss",
                    "Tailored for shops, offices, small industries"
                ]
            }
        ],

        faq: [
            { question: "What is a Business Suraksha Policy?", answer: "It's a comprehensive insurance policy that protects your business premises, assets and liabilities against risks like fire, theft, natural disasters and third-party claims. Ideal for small to medium enterprises." },
            { question: "Who should buy a Business Suraksha Policy?", answer: "Business owners, shopkeepers, manufacturers and service providers looking to protect their premises, stock, equipment and liabilities should consider this policy." },
            { question: "What is typically covered under this policy?", answer: "The policy usually covers fire, burglary, natural calamities, machinery and stock damage, business interruption and third-party liability." },
            { question: "Can I customize the coverage based on my business needs?", answer: "Yes, the policy offers flexible add-ons and optional covers to tailor protection as per your specific business requirements." },
            { question: "Is stock-in-trade covered under the policy?", answer: "Yes, stock-in-trade is covered against risks like fire, theft and natural calamities, subject to policy terms." },
            { question: "Does the policy cover natural calamities like floods or earthquakes?", answer: "Yes, the policy can cover natural calamities such as floods and earthquakes, depending on the selected coverage and add-ons." },
            { question: "How is the premium calculated?", answer: "The premium is calculated based on factors like the value of assets, coverage limits, business type, location and the chosen add-ons." }
        ],

        resources: [
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Protecting Legal Documents",
                description: "Learn strategies to safeguard essential legal and financial papers.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Disaster Preparedness for Document Safety",
                description: "How to keep critical records safe during natural disasters.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
                title: "Understanding Insurance for Documents",
                description: "A complete guide to valuable documents insurance coverage.",
                link: "#"
            }
        ],

        content: "Business Suraksha Policy provides complete protection for business premises, assets and liabilities against fire, theft, natural calamities and legal risks. Ideal for MSMEs, it offers modular coverage options, fast claims and flexible add-ons tailored to your industry needs."
    },
    "political-risk-policy": {
        title: "Political Risk Policy",
        icon: PoliticalInsurance,
        description: "Insurance coverage that protects businesses from financial losses caused by political events such as war, terrorism, expropriation, civil unrest or currency inconvertibility in foreign or unstable markets.",

        hero: {
            title: "Protect Your Business from Political Uncertainty",
            subtitle: "Coverage for War, Terrorism, Expropriation and Civil Unrest",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading: "Safeguard your investments and overseas operations from losses caused by political instability, ensuring minimal disruption to your business.",

        keyBenefits: [
            { image: PoliticalPro, title: "Protection Against Political Instability", desc: "Covers losses from events like war, terrorism and civil unrest." },
            { image: PoliticalSafe, title: "Safeguards Investments", desc: "Provides coverage for expropriation or nationalization of assets." },
            { image: PoliticalMin, title: "Minimizes Business Interruptions", desc: "Protects against disruptions due to political events in foreign markets." }
        ],

        plans: [
            {
                title: "Iffco Tokio",
                subtitle: "Export Credit (Political Risk) Insurance",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Export-focused", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Global co-insurance", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.2% of turnover",
                coverage: "Up to insured turnover",
                details: [
                    "Protects against non-payment by overseas buyers due to political events",
                    "Covers risks like war, civil unrest, import license cancellation",
                    "Ideal for exporters and businesses engaged in global trade",
                    "Backed by co-insurance of global expert Coface"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Political Risk Insurance (PRI)",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "PSU-backed", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Global claim processing", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.2% of insured amount",
                coverage: "Custom, based on exposure",
                details: [
                    "Shields businesses from political events impacting foreign receivables",
                    "Covers political violence, expropriation, currency inconvertibility",
                    "Supported by PSU credibility and global claim processing"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Export Credit & Political Risk Cover",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Combined coverage", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Flexible terms", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.2% of turnover",
                coverage: "Based on export value per contract",
                details: [
                    "Combines commercial and political risk coverage under one policy",
                    "Protects against buyer insolvency due to political actions or currency blockades",
                    "Supports exporters and overseas contractors",
                    "Flexible policy terms and limits per export contract"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Credit Insurance (Political Risk Extension)",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "High-risk country cover", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Receivables protection", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.3% of turnover",
                coverage: "Turnover-based or individual contract value",
                details: [
                    "Intended for non-payment due to political violence, war, government restrictions",
                    "Covers protracted defaults, license cancellations, moratoriums",
                    "Ideal for exporters to high-risk countries",
                    "Flexible; indemnity based on outstanding receivables"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Political Risk & Credit Protection",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Customizable by industry", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Cross-border projects", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.3% of exposure",
                coverage: "Up to foreign receivables or project value",
                details: [
                    "Protects exporters from default due to political instability abroad",
                    "Covers government interference, war, currency convertibility issues",
                    "Suitable for cross-border trade, infrastructure projects, overseas investments"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Export Credit & Political Risk Insurance",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Risk-geography tailored", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Flexible contract basis", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "~0.2% of coverage",
                coverage: "Per contract or turnover basis",
                details: [
                    "Offers protection against buyer default due to political or economic events",
                    "Covers political violence, civil unrest, expropriation, currency controls",
                    "Flexible policy based on risk geography and transaction size"
                ]
            }
        ],

        faq: [
            { question: "What is Political Risk Insurance?", answer: "Political Risk Insurance protects businesses against financial losses caused by political events like war, terrorism, expropriation, civil unrest or currency inconvertibility in foreign or unstable regions." },
            { question: " Who should consider buying Political Risk Insurance?", answer: "Businesses investing or operating in politically unstable or foreign countries—such as exporters, manufacturers and multinational companies—should consider this insurance." },
            { question: "What types of risks are covered under this policy?", answer: "The policy covers risks like war, terrorism, civil unrest, expropriation, political violence and currency inconvertibility." },
            { question: "Does this policy cover contract frustration or payment default?", answer: "Yes, it can cover contract frustration and payment default due to political events, subject to policy terms and conditions." },
            { question: "What’s not covered under this insurance?", answer: "It typically excludes losses from commercial disputes, poor business decisions, non-political causes of default and pre-existing conditions not disclosed." },
            { question: "How is the premium calculated?", answer: "The premium is based on factors like country risk, type of coverage, investment size, duration of the policy and industry sector." },
            { question: "How do I file a claim for a political risk loss?", answer: "Notify your insurer immediately, provide detailed documentation of the loss and political event and follow the insurer’s claims process as outlined in the policy." }
        ],

        resources: [
            {
                image: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=800&auto=format&fit=crop",
                title: "Managing Political Risks in International Business",
                description: "Key strategies for mitigating political risks when operating in foreign markets.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=800&auto=format&fit=crop",
                title: "Understanding Export Credit & Political Risk Insurance",
                description: "A complete guide to protecting exports and investments from political events.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?q=80&w=800&auto=format&fit=crop",
                title: "Case Studies on Political Risk Claims",
                description: "Real-world examples of how political risk insurance saved businesses.",
                link: "#"
            }
        ],

        content: "Political Risk Insurance shields businesses from losses caused by political instability, violence, expropriation and currency controls in foreign markets. Essential for exporters, investors and multinational companies, it ensures financial protection and operational continuity during geopolitical disruptions."
    },
    "mutual-fund-assets-insurance": {
        title: "Mutual Fund Assets Insurance",
        icon: MutualFundAssets,
        description:
            "Protect mutual fund assets from non‑market operational risks such as fraud, errors, cyber breaches and vendor failures—enhancing investor confidence and business continuity.",

        hero: {
            title: "Because Even Funds Need a Safety Net",
            subtitle: "Protect your mutual fund assets from fraud, error and disruption",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading:
            "Comprehensive protection for Asset Management Companies against non‑market risks—covering fraud, human/operational errors, cyber threats and third‑party failures—so your fund operations stay resilient and trusted.",

        keyBenefits: [
            {
                image: MutualRisk,
                title: "Covers Non‑Market Risks",
                desc: "Protects against fraud, operational errors, cyber threats and vendor failures."
            },
            {
                image: MutualBoost,
                title: "Boosts Investor Trust",
                desc: "Enhances credibility and confidence in your fund."
            },
            {
                image: MutualBusiness,
                title: "Ensures Business Continuity",
                desc: "Minimizes financial disruption and downtime during unforeseen events."
            }
        ],

        plans: [
            {
                title: "IFFCO Tokio",
                subtitle: "Comprehensive non‑market risk cover",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Cyber + Fraud", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Regulatory support", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2 lakh",
                coverage: "Coverage up to ₹5 crore",
                details: [
                    "Comprehensive cover for operational errors, fraud and cyber risks",
                    "Customized policies tailored for mutual fund asset managers",
                    "Quick claims settlement with transparent processes",
                    "Strong regulatory compliance support"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Operational & cyber risk protection",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "PSU-backed", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Flexible terms", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1.8 lakh",
                coverage: "Coverage up to ₹4 crore",
                details: [
                    "Protection against employee dishonesty and system failures",
                    "Covers financial losses from cyber‑attacks on asset data",
                    "Flexible policy terms to match fund size and risk appetite",
                    "Reliable claim support from a government‑backed insurer"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Fraud, cyber & vendor risk cover",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Vendor failures", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Institutional focus", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1.7 lakh",
                coverage: "Coverage up to ₹4 crore",
                details: [
                    "Safeguards assets from internal fraud and external cyber threats",
                    "Includes cover for third‑party vendor failures impacting assets",
                    "Tailored indemnity periods and coverage limits",
                    "Strong track record with institutional clients"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Operational & technology risk program",
                icon: "Icicilom",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Tech risks", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Add‑ons", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2.5 lakh",
                coverage: "Coverage up to ₹6 crore",
                details: [
                    "Robust coverage against operational and technology risks",
                    "Enhanced cyber liability protection included",
                    "Fast digital claim processing for minimal downtime",
                    "Add‑ons for extended coverage and business interruption"
                ]
            },
            {
                title: "HDFC Ergo",
                subtitle: "Integrated asset & cyber protection",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "AMC‑tailored", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Digital‑first", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2.2 lakh",
                coverage: "Coverage up to ₹5 crore",
                details: [
                    "Comprehensive asset protection including employee fraud",
                    "Cyber risk coverage integrated into the policy",
                    "Flexible premium options based on fund asset size",
                    "Digital‑first service for ease of policy management"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Employee dishonesty & cyber breach cover",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "PSU trust", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Vendor extensions", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: " ₹1.9 lakh",
                coverage: "Coverage up to ₹4 crore",
                details: [
                    "Covers financial losses from employee dishonesty and cyber breaches",
                    "Optional extensions for vendor and technology risks",
                    "Focus on regulatory compliance and operational continuity",
                    "Trusted public sector insurer with wide reach"
                ]
            }
        ],

        faq: [
            {
                question: "What is Mutual Fund Assets Insurance?",
                answer:
                    "It protects mutual fund assets from operational risks like fraud, errors and cyber threats."
            },
            {
                question: "Who should buy this insurance?",
                answer:
                    "Mutual fund managers and asset management companies seeking to safeguard their investments."
            },
            {
                question: "What risks does it cover?",
                answer:
                    "Employee dishonesty, cyberattacks, system failures and third-party vendor risks."
            },
            {
                question: "Does it cover market losses?",
                answer:
                    "No, it protects against non-market operational risks only."
            },
            {
                question: "How is the premium determined?",
                answer:
                    "Premium depends on coverage amount, fund size and specific risk exposures."
            }
        ],

        resources: [
            {
                image:
                    "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=800&auto=format&fit=crop",
                title: "Operational Risk Management for AMCs",
                description:
                    "Best practices to reduce fraud, error and technology risks in fund operations.",
                link: "#"
            },
            {
                image:
                    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop",
                title: "Cyber Risk in Asset Management",
                description:
                    "How funds can harden systems against breaches and data exfiltration.",
                link: "#"
            },
            {
                image:
                    "https://images.unsplash.com/photo-1554224154-22dec7ec8818?q=80&w=800&auto=format&fit=crop",
                title: "Claims Playbook for Non‑Market Losses",
                description:
                    "Documentation and timelines that speed up claim outcomes for AMCs.",
                link: "#"
            }
        ],

        content:
            "Mutual Fund Assets Insurance is designed for Asset Management Companies to transfer non‑market operational risks—including fraud, human error, technology failures, cyber breaches and vendor disruptions. By cushioning these exposures, it strengthens investor trust and supports uninterrupted fund operations."
    },
    "delay-startup-insurance": {
        title: "Delay in Startup Insurance",
        icon: DelayInStartupInsurancePolicy,
        description:
            "Link Marine Cargo with Delay in Startup Insurance to protect revenue from project delays caused by shipment setbacks such as cargo loss, damage or late arrival.",

        hero: {
            title: "When Cargo Delays, Don’t Delay Your Startup",
            subtitle: "Link Marine Cargo with Delay in Startup Insurance to keep projects on schedule",
            button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" }
        },

        subheading:
            "Protect your project's revenue and financial stability from delays caused by cargo-related issues. Designed for businesses relying on timely delivery of equipment, materials or machinery for project commencement.",

        keyBenefits: [
            {
                image: DelayRev,
                title: "Covers Revenue Loss",
                desc: "Protects against income lost due to project delays caused by cargo issues."
            },
            {
                image: DelayMarine,
                title: "Linked to Marine Cargo Risks",
                desc: "Extends coverage to delays from damaged, lost or late-arriving cargo."
            },
            {
                image: DelayTrack,
                title: "Keeps Projects on Track",
                desc: "Ensures financial stability even when shipments disrupt timelines."
            }
        ],

        plans: [
            {
                title: "IFFCO Tokio",
                subtitle: "Revenue protection linked to Marine Cargo delays",
                icon: "Iffcotokio",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Marine-linked", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Revenue protection", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2 lakh",
                coverage: "Coverage up to ₹5 crore",
                details: [
                    "Revenue protection when startup timelines stall due to cargo issues",
                    "Global Marine Cargo link ensures delays or damage during transit are covered",
                    "Wide indemnity options – select based on project’s revenue exposure",
                    "Prompt digital claims handling with strong settlement record"
                ]
            },
            {
                title: "New India Assurance",
                subtitle: "Public sector-backed delay cover",
                icon: "NewIndia",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "PSU-backed", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Flexible indemnity", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2.2 lakh",
                coverage: "Coverage up to ₹5 crore",
                details: [
                    "Covers pre-revenue and operational loss from shipment delays",
                    "Seamless integration with Marine Cargo for transit-related setbacks",
                    "Flexible indemnity periods tailored to project startup",
                    "Strong public-sector trust and robust claim settlement"
                ]
            },
            {
                title: "United India Insurance",
                subtitle: "Delay cover for inland & overseas cargo",
                icon: "United",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Government-backed", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Flexible waiting periods", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹1.8 lakh",
                coverage: "Coverage up to ₹4 crore",
                details: [
                    "Shields income loss when cargo issues delay commissioning",
                    "Marine Cargo linkage covers inland & overseas transit risks",
                    "Options for waiting-period deferral to match startup schedule",
                    "Government-backed reliability with extensive claims network"
                ]
            },
            {
                title: "ICICI Lombard",
                subtitle: "Customizable delay cover with add-ons",
                icon: "Icicilom",
                iconBg: "bg-blue-100",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Daily indemnity", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Add-on options", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2.5 lakh",
                coverage: "Coverage up to ₹6 crore",
                details: [
                    "Customizable delay cover with daily indemnity benefits",
                    "Marine Cargo link ensures coverage from port to site",
                    "Fast-track digital claims and real-time cash flow support",
                    "Add-ons available such as extra indemnity days and express settlements"
                ]
            },
            {
                title: "HDFC ERGO",
                subtitle: "Daily loss cover from cargo delays",
                icon: "Hdfcergo",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Flexible terms", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Digital-first", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2.3 lakh",
                coverage: "Coverage up to ₹6 crore",
                details: [
                    "Daily loss cover from project commencement delays due to cargo",
                    "Marine Cargo integration for transit-related setbacks",
                    "Flexible indemnity period choices (30–365 days)",
                    "Digital portal simplifies claims & documentation"
                ]
            },
            {
                title: "Oriental Insurance",
                subtitle: "Post-commissioning revenue shortfall cover",
                icon: "Orintal",
                iconBg: "bg-blue-50",
                iconColor: "text-[#F26422]",
                tags: [
                    { text: "Government-backed", bg: "bg-blue-100", color: "text-[#F26422]" },
                    { text: "Extended indemnity", bg: "bg-yellow-100", color: "text-yellow-800" }
                ],
                starting: "₹2 lakh",
                coverage: "Coverage up to ₹4 crore",
                details: [
                    "Covers post-commissioning revenue shortfall from shipment delays",
                    "Marine Cargo add-on included for marine transit risks",
                    "Options to extend indemnity beyond physical project completion",
                    "Backed by government assurance and claim discipline"
                ]
            }
        ],

        faq: [
            {
                question: "What is Delay in Startup Insurance?",
                answer:
                    "It's coverage that compensates for financial loss if your project is delayed due to events like cargo damage, shipment delays or equipment loss."
            },
            {
                question: "How is it linked to Marine Cargo Insurance?",
                answer:
                    "Delay in Startup Insurance can be triggered by losses covered under Marine Cargo Insurance — such as late, lost or damaged shipments that delay project commissioning."
            },
            {
                question: "Who needs this insurance?",
                answer:
                    " Businesses that depend on imported equipment, materials or machinery for new projects — like construction, energy or manufacturing sectors."
            },
            {
                question: "What risks are typically covered?",
                answer:
                    "Delays due to marine cargo damage, customs issues, transit accidents or port strikes — if they lead to a measurable revenue loss."
            },
            {
                question: "Does Marine Cargo Insurance alone cover delay losses?",
                answer:
                    "No. Marine Cargo covers physical loss or damage only. To protect lost profits or fixed costs from delays, you need Delay in Startup Insurance."
            }
        ],

        resources: [
            {
                image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=800&auto=format&fit=crop",
                title: "Managing Project Delays in Supply Chain",
                description: "Best practices to reduce financial impact when critical cargo is delayed.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1505839673365-e3971f8d9184?q=80&w=800&auto=format&fit=crop",
                title: "Marine Cargo & Delay in Startup: How They Work Together",
                description: "Understanding the link between cargo insurance and revenue protection.",
                link: "#"
            },
            {
                image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop",
                title: "Claims Process for Startup Delay Losses",
                description: "Step-by-step guide for filing and settling delay in startup claims.",
                link: "#"
            }
        ],

        content:
            "Delay in Startup Insurance protects businesses from revenue loss when project commissioning is delayed due to shipment setbacks covered under Marine Cargo Insurance. It’s essential for industries dependent on timely delivery of imported equipment and materials, ensuring financial stability and project continuity."
    },



};
