import React from "react";
import Link from "next/link";

type Props = {
  image: string;
  heading: React.ReactNode;
  subheading: React.ReactNode;
  paraheading: React.ReactNode;
  button1: string;
  button2: string;
  onButton1Click: () => void;
};

const BannerDesktop: React.FC<Props> = ({
  image,
  heading,
  subheading,
  paraheading,
  button1,
  button2,
  onButton1Click,
}) => {
  return (
    <section className="relative hidden lg:flex h-screen items-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />

      {/* Content */}
      <div className="relative z-10 px-12 w-1/2 text-left">
        {/* h2, not h1 — the carousel renders five slides (desktop + mobile), so the
            page's single H1 lives on the page itself. Styling is unchanged. */}
        <h2 className="font-[900] text-[50px] leading-tight mb-4">{heading}</h2>
        <p className="text-xl mb-3 whitespace-nowrap">{subheading}</p>
        <p className="text-2xl mb-6">{paraheading}</p>
        <div className="flex gap-4">
          <button
            className="bg-[#F26422] text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-orange-600 transition"
            onClick={onButton1Click}
          >
            {button1}
          </button>
          <Link
            href="/contact-us"
            className="border border-[#F26422] text-[#F26422] px-6 py-3 rounded-md text-sm font-semibold"
          >
            {button2}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BannerDesktop;