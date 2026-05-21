// File: StrategyThatWorks.jsx

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  MoveRight,
} from "lucide-react";

const strategies = [
  {
    title: "Customer-Centric Focus",
    description:
      "Your success is our success. We're dedicated to building long-term relationships with our clients and are driven by your growth and prosperity in the digital space.",
    button: "Get Free Consultation",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Personalized Approach",
    description:
      "We don’t offer one-size-fits-all solutions. We take the time to understand your business, its challenges, and its aspirations.",
    button: "Connect with Coach",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Data-Driven Decision Making",
    description:
      "Our approach is rooted in data. We analyze important metrics and provide actionable insights for every campaign.",
    button: "Click here for Strategies",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Omnichannel Visibility",
    description:
      "We position your brand across search engines and social platforms with a unified customer experience.",
    button: "Maximize My Reach",
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Continuous Optimization",
    description:
      "We constantly improve campaigns through testing, analysis, and strategic refinements.",
    button: "Optimize My Campaigns",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b446d2e4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Transparent Reporting",
    description:
      "Receive honest analytics dashboards that clearly track conversions and business growth.",
    button: "View Sample Reports",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
  },
];

const StrategyThatWorks = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCards(2);
      } else {
        setVisibleCards(1);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxSlides = Math.max(
    0,
    strategies.length - visibleCards
  );

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev >= maxSlides ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? maxSlides : prev - 1
    );
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#F3F3F3] py-10 md:py-14 px-4 sm:px-6">

      {/* LEFT WHITE FADE */}
      <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-[90px] bg-gradient-to-r from-white via-white/80 to-transparent" />

      {/* RIGHT WHITE FADE */}
      <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-[90px] bg-gradient-to-l from-white via-white/80 to-transparent" />

      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <div className="relative flex flex-col items-center lg:items-start mb-7 md:mb-10">

          <h2 className="text-center lg:text-left text-black font-bold tracking-tight text-[24px] md:text-[38px] xl:text-[42px] mb-2 leading-[1.1]">
            Strategy That Works
          </h2>

          <p className="text-center lg:text-left text-black/60 font-medium text-[13px] sm:text-[15px] md:text-[17px] max-w-xl leading-relaxed">
            Practical marketing strategies built to deliver measurable results
          </p>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex absolute right-0 bottom-0 items-center gap-3">

            <button
              onClick={prevSlide}
              aria-label="Previous Strategy"
              className="p-2.5 rounded-full bg-white border border-black/10 text-black hover:bg-black hover:text-white transition-all active:scale-95 shadow-sm"
            >
              <ArrowLeft size={20} strokeWidth={2} />
            </button>

            <button
              onClick={nextSlide}
              aria-label="Next Strategy"
              className="p-2.5 rounded-full bg-white border border-black/10 text-black hover:bg-black hover:text-white transition-all active:scale-95 shadow-sm"
            >
              <ArrowRight size={20} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="w-full overflow-hidden px-1 py-2">

          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${
                currentSlide * (100 / visibleCards)
              }%)`,
            }}
          >

            {strategies.map((strategy, index) => (
              <div
                key={index}
                className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-2 sm:px-3 flex justify-center"
              >

                {/* Card */}
                <div className="group bg-white w-full max-w-[360px] rounded-[22px] p-3.5 sm:p-4 shadow-sm border border-black/5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                  <div>

                    <h3 className="text-center text-[17px] sm:text-[19px] xl:text-[21px] font-bold py-1 mb-2 text-black tracking-tight leading-tight">
                      {strategy.title}
                    </h3>

                    {/* Image */}
                    <div className="rounded-xl overflow-hidden aspect-[1.7/1] bg-neutral-100">

                      <img
                        src={strategy.image}
                        alt={strategy.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Description */}
                    <p className="text-[#1A1A1A]/80 font-medium leading-relaxed text-[12px] sm:text-[13px] xl:text-[14px] mt-4 mb-4 px-1">
                      {strategy.description}
                    </p>
                  </div>

                  {/* CTA */}
                  <button className="w-full bg-[#BB2026] hover:bg-[#9E1B20] text-white rounded-full py-3 px-4 flex items-center justify-between transition-colors shadow-md shadow-red-900/10 active:scale-[0.98] mt-auto">

                    <span className="font-bold text-[12px] sm:text-[13px] tracking-wide">
                      {strategy.button}
                    </span>

                    <MoveRight
                      size={16}
                      className="shrink-0 ml-2"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden justify-center items-center gap-5 mt-5">

          <button
            onClick={prevSlide}
            aria-label="Previous Strategy"
            className="p-2.5 rounded-full bg-white border border-black/10 text-black active:bg-neutral-100 transition-colors shadow-sm"
          >
            <ArrowLeft size={18} strokeWidth={2.5} />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next Strategy"
            className="p-2.5 rounded-full bg-white border border-black/10 text-black active:bg-neutral-100 transition-colors shadow-sm"
          >
            <ArrowRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default StrategyThatWorks;