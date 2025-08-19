import InsuranceForm from "@/components/Home/Insuranceform";
import InsuranceSolutions from "@/components/Home/InsuranceSolutions";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import Layout from "@/components/layouts/Layout";
import BannerCarousel, { BannerSlide } from "@/components/Home/HomeBanner"; // Use BannerSlide for type!
import Banner from "../../public/images/bannerone.jpg";
import Bannertwo from "../../public/images/bannertwo.jpg";
import Bannerthree from "../../public/images/bannerthree.jpg";
import Bannerfour from "../../public/images/bannerfour.jpg";
import Bannerfive from "../../public/images/bannerfive.jpg";
import GetForm from "../components/Form";
import Image from "next/image";
import TrustBadges from "@/components/Home/TrustBadges";
import Testimonials from "@/components/Home/Testimonials";
import OurPartner from "@/components/Home/OurPartner";
import CTASection from "@/components/Home/PospCta";
import CallToAction from "@/components/Home/CallToAction";
import ScrollToTop from "@/components/ScrollToTop";

const slidesData: BannerSlide[] = [
  {
    image: Banner.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">STATIC ASSETS,</span><br />
          <span className="text-[#2D3691]">SAFELY SECURED</span>
        </span>
      </>
    ),
    subheading: (
      <span className="text-black">
        Protect your home, business and valuables from unexpected loss
      </span>
    ),
    paraheading: (
      <>
        <span className="text-black tracking-wide">Starting at just </span>
        <span className="text-[#2D3691]">₹50K/year*<span className="text-xs text-gray-500 ml-1">(T&amp;C Apply)</span></span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Bannertwo.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">LIFE COVERAGE,</span><br />
          <span className="text-[#2D3691]">LIFELONG CONFIDENCE</span>
        </span>
      </>
    ),
    subheading: (<span className="text-black">A plan that grows with your needs and safeguards your future</span>),
    paraheading: (
      <>
        <span className="text-black tracking-wide">Starting at just </span>
        <span className="text-[#2D3691]">₹475/month*<span className="text-xs text-gray-500 ml-1">(T&amp;C Apply)</span></span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Bannerthree.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">EVERYDAY PROTECTION,</span><br />
          <span className="text-[#2D3691] ">EXTRAORDINARY CARE</span>
        </span>
      </>
    ),
    subheading: (<span className="text-black">Shield yourself against life’s sudden shocks and setbacks</span>),
    paraheading: (
      <>
        <span className="text-black tracking-wide">Starts at </span>
        <span className="text-[#2D3691]">₹999/year*<span className="text-xs text-gray-500 ml-1">(T&amp;C Apply)</span></span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Bannerfour.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">SMART TRAVEL BEGINS</span><br />
          <span className="text-[#2D3691]">WITH SMARTER INSURANCE</span>
        </span>
      </>
    ),
    subheading: (<span className="text-black">Wherever you travel, your safety, comfort and coverage goes with you</span>),
    paraheading: (
      <>
        <span className="text-black  tracking-wide">Plans from </span>
        <span className="text-[#2D3691]">
          ₹2499/International Trip*
          <span className="text-xs text-gray-500 ml-1">(T&amp;C Apply)</span>
        </span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Bannerfive.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">RELIABLE COVER FOR</span><br />
          <span className="text-[#2D3691]">LIFE'S UNCERTAINTIES</span>
        </span>
      </>
    ),
    subheading: (<span className="text-black">Medical emergencies are manageable, financially and emotionally</span>),
    paraheading: (
      <>
        <span className="text-black  tracking-wide">Premium from </span>
        <span className="text-[#2D3691]">₹399/month*<span className="text-xs text-gray-500 ml-1">(T&amp;C Apply)</span></span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
];

export default function Home() {
  return (
    <Layout>
      <>
        <BannerCarousel slidesData={slidesData} GetFormComponent={GetForm} />
        <TrustBadges />
        <InsuranceForm />
        <InsuranceSolutions />
        <WhyChooseUs />
        <Testimonials />
        <OurPartner />
        <CTASection />
        <CallToAction />
        <ScrollToTop />
      </>
    </Layout>
  );
}