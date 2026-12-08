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

const BannerMobile: React.FC<Props> = ({
    image,
    heading,
    subheading,
    paraheading,
    button1,
    button2,
    onButton1Click,
}) => {
    return (
        <section className="block lg:hidden bg-white p-2 mt-20">
            <div className="flex flex-row items-center justify-between">
                {/* Text Left */}
                <div className="flex-2 text-left md:pl-8">
                    {/* h2 — see BannerDesktop: one H1 per page, owned by the page. */}
                    <h2 className="font-[900] text-[14px] md:text-[24px] leading-snug mb-1">{heading}</h2>
                    <p className="text-[11px] md:text-[14px] mb-2">{subheading}</p>
                    <p className="text-[12px] md:text-[16px] font-bold">{paraheading}</p>
                </div>


                {/* Image Right */}
                <div className="flex-1 flex justify-end">
                    <img
                        src={image}
                        alt="Mobile Banner"
                        className="w-[140px] sm:w-[180px] object-contain"
                    />
                </div>
            </div>

            {/* Buttons Bottom */}
            <div className="mt-5 flex flex-col gap-2 md:mb-10">
                <button
                    className="bg-[#F26422] text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-orange-600 transition"
                    onClick={onButton1Click}
                >
                    {button1}
                </button>
                <Link
                    href="/contact-us"
                    className="border border-[#F26422] text-[#F26422] px-4 py-2 rounded-md text-xs font-semibold text-center"
                >
                    {button2}
                </Link>
            </div>

        </section>
    );
};

export default BannerMobile;