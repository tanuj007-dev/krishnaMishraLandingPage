// File: WatchLearnScale.jsx

import React from "react";
import watchLearnImage from "../assets/whatlearn.png";

const WatchLearnScale = () => {
  return (
    <section className="w-full bg-[#F3F3F3] py-6 md:py-10 lg:py-[48px] md:pb-[56px] overflow-hidden relative">
      <div className="max-w-[1344px] mx-auto px-5 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Header - Tightened margins */}
        <div className="text-center mb-6 md:mb-9">
          <h2 className="font-['Neue_Haas_Grotesk_Display_Pro',sans-serif] text-[26px] sm:text-[34px] lg:text-[44px] xl:text-[48px] font-semibold leading-[1.15] tracking-[0%] text-black">
            Watch, Learn, and Scale
          </h2>

          <p className="mt-1.5 font-['Neue_Haas_Grotesk_Display_Pro',sans-serif] text-[14px] sm:text-[15px] lg:text-[18px] xl:text-[18px] font-medium leading-[1.3] tracking-[0%] text-black/50">
            Improve rankings, expand reach, and grow your revenue
          </p>
        </div>

        {/* Content Grid - Reduced row/column gaps */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 md:gap-8 xl:gap-12 items-center">
          
          {/* Left Content */}
          <div className="w-full max-w-none lg:max-w-[627px] flex flex-col text-center lg:text-left">
            <h3 className="font-['Neue_Haas_Grotesk_Display_Pro',sans-serif] text-[16px] sm:text-[18px] font-semibold leading-[1.3] tracking-[0%] text-[#BB2026] mb-3 lg:mb-4">
              Your Digital Marketing Consultant & Mentor
            </h3>

            {/* Tightened space between paragraphs */}
            <div className="space-y-3.5 md:space-y-4.5">
              <p className="font-['Neue_Haas_Grotesk_Display_Pro',sans-serif] text-[14px] sm:text-[15px] xl:text-[16px] font-medium leading-[1.4] tracking-[0%] text-black">
                Wanna grow your business using Digital Marketing Consultant and
                looking for a best one? Then I am humbly glad that you have
                landed on this page.
              </p>

              <p className="font-['Neue_Haas_Grotesk_Display_Pro',sans-serif] text-[14px] sm:text-[15px] xl:text-[16px] font-medium leading-[1.4] tracking-[0%] text-black">
                Basically, digital marketing consultants are the best people to
                hire for growing your business leveraging the power of various
                digital platforms with an excellent digital marketing strategist.
              </p>

              <p className="font-['Neue_Haas_Grotesk_Display_Pro',sans-serif] text-[14px] sm:text-[15px] xl:text-[16px] font-medium leading-[1.4] tracking-[0%] text-black">
                You can get more awareness for your brand, acquire new
                customers, and generate more sales/leads by planning and
                implementing a good strategy by digital marketing experts or
                with the help of a digital marketing consultant. The proper
                roadmap and planning are very important in brand growth.
              </p>
            </div>
          </div>

          {/* Right Media Card - Decreased overall layout height */}
          <div className="w-full max-w-none lg:max-w-[695px] h-[180px] sm:h-[280px] md:h-[320px] lg:h-[340px] rounded-[18px] md:rounded-[24px] overflow-hidden relative bg-[#111111] shrink-0 group mx-auto">
            <img
              src={watchLearnImage}
              alt="Watch Learn and Scale"
              className="w-full h-full object-cover rounded-[18px] md:rounded-[24px] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WatchLearnScale;