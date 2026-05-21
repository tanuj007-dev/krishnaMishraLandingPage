// File: ContactCTASection.jsx

import React from "react";

const ContactCTASection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-16 md:px-8 lg:px-10 lg:py-[64px]">
      <div className="relative mx-auto flex w-full max-w-[1180px] flex-col">
        
        {/* CTA Circle */}
        <div className="relative mt-10 flex justify-center lg:absolute lg:right-0 lg:top-10 lg:mt-0">
          <button className="group relative flex h-[180px] w-[180px] animate-float items-center justify-center overflow-hidden rounded-full bg-[#BB2026] transition-all duration-500 hover:scale-105 hover:rotate-[4deg] hover:shadow-[0px_30px_80px_rgba(187,32,38,0.35)] md:h-[220px] md:w-[220px] lg:h-[278px] lg:w-[278px]">
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),transparent_70%)]" />
            </div>

            <span className="relative z-10 text-center text-[24px] font-medium leading-none tracking-normal text-white md:text-[32px] lg:text-[40px]">
              Get in touch
            </span>
          </button>
        </div>

        {/* Small Top Text */}
        <p className="mb-3 text-[18px] font-normal leading-none tracking-normal text-black md:text-[22px] lg:text-[24px]">
          That&apos;s all for now.
        </p>

        {/* Main Heading */}
        <h2 className="max-w-[720px] whitespace-pre-line text-[40px] font-semibold leading-[100%] tracking-[-0.02em] text-black md:text-[56px] lg:text-[60px]">
          {"Got a project in mind?\nLet’s talk"}
        </h2>

        {/* Divider Fix */}
        <div className="lg:pr-[340px]">
          <div className="relative my-10 h-[1px] w-full overflow-hidden bg-black/10 md:my-12 lg:mb-14 lg:mt-2">
            <div className="animate-divider h-full w-full bg-black/50" />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col gap-8 md:gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
          
          {/* Left Contact Area */}
          <div className="flex flex-col gap-8 md:flex-row md:flex-wrap md:gap-[80px] lg:gap-[120px]">
            
            {/* Email */}
            <div className="flex flex-col gap-[14px]">
              <span className="text-[18px] font-semibold leading-none text-[#BB2026] md:text-[20px]">
                Email :
              </span>

              <a
                href="mailto:krishna@ksquare99web.com"
                className="text-[18px] font-medium leading-none text-black transition-all duration-300 hover:text-[#BB2026] md:text-[22px] lg:text-[24px]"
              >
                krishna@ksquare99web.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-[14px]">
              <span className="text-[18px] font-semibold leading-none text-[#BB2026] md:text-[20px]">
                Phone :
              </span>

              <a
                href="tel:+919990874945"
                className="text-[18px] font-medium leading-none text-black transition-all duration-300 hover:text-[#BB2026] md:text-[22px] lg:text-[24px]"
              >
                +91 9990874945
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-10px);
          }

          100% {
            transform: translateY(0px);
          }
        }

        @keyframes divider {
          0% {
            width: 0%;
          }

          100% {
            width: 100%;
          }
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-divider {
          animation: divider 1.2s ease forwards;
        }
      `}</style>
    </section>
  );
};

export default ContactCTASection;