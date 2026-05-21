// HeroSection.jsx

import React from "react";
import { ArrowUpRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#FFFFFF] py-[80px]">
      
      {/* MAIN CONTAINER */}
      <div className="max-w-[1242px] w-full mx-auto px-5 lg:px-0 flex flex-col lg:flex-row items-center justify-between gap-[80px]">

        {/* LEFT CONTENT */}
        <div className="w-full max-w-[662px] flex flex-col gap-6 text-center lg:text-left items-center lg:items-start animate-fadeIn">

          {/* TOP LABEL */}
          <p
            className="
              text-[#BB2026]
              font-medium
              text-[18px]
              md:text-[22px]
              lg:text-[24px]
              leading-[20px]
            "
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            Top Digital Marketing Consultant in India
          </p>

          {/* MAIN HEADING */}
          <h1
            className="
              text-[#1E2228]
              font-medium
              tracking-[-2px]
              leading-[100%]
              text-[42px]
              md:text-[56px]
              lg:text-[72px]
            "
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            Hello, I'm Krishna Mishra.
          </h1>

          {/* SUBTEXT */}
          <p
            className="
              max-w-[563px]
              text-[#70757D]
              font-medium
              text-[16px]
              md:text-[18px]
              leading-[24px]
            "
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            Generate the{" "}
            <span className="italic text-[#BB2026]">10X</span> and made the
            companies in profitability to leverages the best digital marketing &
            SEO strategy
          </p>

          {/* BUTTON */}
          <button
            className="
              group
              mt-2
              h-[64px]
              px-[28px]
              rounded-[100px]
              bg-[#BB2026]
              flex
              items-center
              justify-center
              gap-[14px]
              transition-all
              duration-300
              hover:bg-[#a31c22]
              hover:-translate-y-[2px]
              hover:shadow-[0_12px_30px_rgba(187,32,38,0.25)]
              w-full
              sm:w-fit
            "
          >
            <span
              className="text-white text-[16px] font-medium"
              style={{
                fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
              }}
            >
              Book Premium Consultancy
            </span>

            <ArrowUpRight
              size={22}
              className="text-white transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </div>

        {/* RIGHT TYPOGRAPHY */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left relative gap-[10px] animate-float">

          <h2
            className="
              text-[32px]
              md:text-[44px]
              lg:text-[56px]
              leading-[56px]
              font-medium
              text-[rgba(187,32,38,0.25)]
            "
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            Consultant
          </h2>

          <h2
            className="
              text-[32px]
              md:text-[44px]
              lg:text-[56px]
              leading-[56px]
              font-medium
              text-[#BB2026]
            "
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            Digital Marketing Expert
          </h2>

          <h2
            className="
              text-[32px]
              md:text-[44px]
              lg:text-[56px]
              leading-[56px]
              font-medium
              text-[rgba(187,32,38,0.25)]
            "
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            AI SEO Specialist
          </h2>

          <h2
            className="
              text-[32px]
              md:text-[44px]
              lg:text-[56px]
              leading-[56px]
              font-medium
              text-[rgba(187,32,38,0.25)]
            "
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            SEO Specialist
          </h2>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease forwards;
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;