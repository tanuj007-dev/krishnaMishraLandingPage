// File: HireDigitalMarketingConsultant.jsx

import React from "react";
import { BadgeCheck } from "lucide-react";

const HireDigitalMarketingConsultant = () => {
  return (
    <section className="w-full bg-white overflow-hidden py-10 md:py-14 px-5">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-center text-black font-semibold tracking-[0] leading-[1.2] text-[28px] sm:text-[34px] md:text-[44px] xl:text-[50px] mb-4">
          Hire a Digital Marketing Consultant
        </h2>

        {/* Section Subtitle */}
        <p className="max-w-[920px] text-center text-black/50 font-medium leading-[1.4] tracking-[0] text-[16px] sm:text-[18px] md:text-[20px] xl:text-[18px] mb-7 md:mb-10">
          Grow your business with data-driven SEO, smart strategy, and 360°
          digital marketing support
        </p>

        {/* Content Card */}
        <div className="w-full max-w-[1116px] bg-[#F9F9F9] border border-black/10 rounded-[24px] md:rounded-[28px] p-5 sm:p-6 md:p-7 xl:p-9 flex flex-col lg:flex-row justify-between gap-6 lg:gap-8 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          {/* Left Content */}
          <div className="flex-1 flex flex-col">
            {/* Heading */}
            <h3 className="text-black font-semibold tracking-[0] text-[17px] sm:text-[20px] md:text-[22px] leading-[1.4] md:leading-[30px] mb-3 max-w-[725px]">
              Maximizing Business Growth and Revenue: Proven Digital Marketing
              Techniques to Increase Sales, Conversions, and Profit in 2025.
            </h3>

            {/* Highlight */}
            <span className="block text-[#BB2026] font-semibold text-[17px] sm:text-[20px] md:text-[22px] leading-[1.4] md:leading-[30px] mb-4 md:mb-5">
              DM is Mandatory for All Industries.
            </span>

            {/* Description */}
            <p className="max-w-[725px] text-black font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[22px] tracking-[0] mb-5 md:mb-6">
              Digital marketing refers to the use of online channels, digital
              platforms, and strategies to promote products or services to a
              wide audience. Unlike traditional marketing methods, digital
              marketing leverages the power of the internet to target, engage,
              and convert potential customers in real-time, making it a highly
              effective and measurable approach for businesses of all sizes.
            </p>

            {/* Bottom CTA */}
            <p className="max-w-[720px] text-[#BB2026] font-semibold text-[15px] sm:text-[16px] leading-[22px] tracking-[0]">
              Connect with the Best Digital Marketing Consultant & AI Engine
              Optimization (AI SEO Expert) for a complete 360° Marketing
              Strategy. Contact Us Today: 9990874945
            </p>
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-[220px] relative flex flex-col items-start pt-5 lg:pt-0">
            {/* Responsive Divider */}
            <div className="absolute left-0 top-0 w-full h-[1px] bg-[#BB2026]/20 lg:w-[1px] lg:h-[110px] lg:bg-[#BB2026] lg:top-2" />

            {/* Metric Block */}
            <div className="pl-0 lg:pl-6 mb-5 lg:mb-7">
              <p className="uppercase text-[#990013] font-semibold text-[13px] sm:text-[14px] leading-[20px] tracking-[1.4px] mb-2">
                Growth Metric
              </p>

              <h4 className="text-[#1B1C1C] font-semibold text-[34px] sm:text-[40px] md:text-[50px] leading-[100%] mb-2">
                94.2%
              </h4>

              <p className="max-w-full lg:max-w-[180px] text-black/60 font-normal text-[15px] sm:text-[16px] leading-[26px]">
                Average retention increase for our managed partners.
              </p>
            </div>

            {/* Certified Box */}
            <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4 pl-0 lg:pl-6">
              {/* Icon Circle */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[rgba(187,32,38,0.08)] flex items-center justify-center shrink-0">
                <BadgeCheck className="text-[#BB2026] w-6 h-6" />
              </div>

              {/* Certified Text */}
              <p className="text-[#1B1C1C] font-semibold text-[15px] sm:text-[16px] leading-[20px] tracking-[0.7px]">
                Certified Methodology
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HireDigitalMarketingConsultant;