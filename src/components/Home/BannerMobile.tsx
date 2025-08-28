import React from "react";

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
        <section className="block lg:hidden bg-white p-4 mt-20">
            <div className="flex flex-row items-center justify-between">
                {/* Text Left */}
                <div className="flex-1 text-left">
                    <h1 className="font-[900] text-[14px] leading-snug mb-2">{heading}</h1>
                    <p className="text-[12px] mb-1">{subheading}</p>
                    <p className="text-[10px] font-medium">{paraheading}</p>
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
            <div className="mt-6 flex flex-col gap-2">
                <button
                    className="bg-[#F26422] text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-orange-600 transition"
                    onClick={onButton1Click}
                >
                    {button1}
                </button>
                <a
                    href="/contact-us"
                    className="border border-[#F26422] text-[#F26422] px-4 py-2 rounded-md text-xs font-semibold text-center"
                >
                    {button2}
                </a>
            </div>

        </section>
    );
};

export default BannerMobile;