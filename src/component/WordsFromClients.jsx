// File: WordsFromClients.jsx

import React, { useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Quote,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Our leads increased dramatically within the first few months. The strategy was clean, transparent, and focused completely on long-term growth instead of shortcuts.",
    name: "Priya Verma",
    location: "Mumbai",
    company: "Brand Visibility Boost",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
  },

  {
    id: 2,
    text: "The communication and execution quality were exceptional. Every campaign was optimized properly and the ROI improved consistently month after month.",
    name: "Arjun Mehta",
    location: "Delhi",
    company: "Higher Conversion Results",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },

  {
    id: 3,
    text: "We finally started ranking for important keywords that mattered to our business. The complete digital presence feels much stronger now.",
    name: "Sneha Kapoor",
    location: "Bangalore",
    company: "SEO Growth Success",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
  },

  {
    id: 4,
    text: "The branding and ad creatives looked premium and converted better than our previous campaigns. Everything felt structured and data-driven.",
    name: "Rohan Sharma",
    location: "Pune",
    company: "Creative Ad Scaling",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
  },

  {
    id: 5,
    text: "Their reporting system was extremely easy to understand. We always knew where the traffic and conversions were coming from.",
    name: "Ananya Singh",
    location: "Hyderabad",
    company: "Transparent Analytics",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=400&auto=format&fit=crop",
  },
];

const WordsFromClients = () => {
  const containerRef = useRef(null);

  const scroll = (direction) => {
    if (containerRef.current) {
      const scrollAmount =
        containerRef.current.clientWidth;

      containerRef.current.scrollBy({
        left:
          direction === "left"
            ? -scrollAmount
            : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-10 md:py-14">

      {/* Left Fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-[90px] bg-gradient-to-r from-white via-white/80 to-transparent" />

      {/* Right Fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-[90px] bg-gradient-to-l from-white via-white/80 to-transparent" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 md:mb-10">

          <div className="flex-1 text-center md:text-left">

            <span className="inline-block text-[#BB2026] font-semibold text-[12px] uppercase tracking-[2px] mb-2">
              Testimonials
            </span>

            <h2 className="text-[26px] md:text-[40px] xl:text-[46px] font-bold text-black leading-[1.1] tracking-tight mb-2">
              Words from Clients
            </h2>

            <p className="text-[14px] md:text-[17px] text-black/60 font-medium leading-relaxed max-w-2xl">
              Real feedback from businesses that trusted
              our marketing strategies and growth systems.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-3">

            <button
              onClick={() => scroll("left")}
              className="flex items-center justify-center h-11 w-11 rounded-full border border-black/10 bg-white hover:bg-black hover:text-white transition-all duration-300 active:scale-95"
              aria-label="Previous testimonials"
            >
              <ArrowLeft
                size={20}
                strokeWidth={2}
              />
            </button>

            <button
              onClick={() => scroll("right")}
              className="flex items-center justify-center h-11 w-11 rounded-full border border-black/10 bg-white hover:bg-black hover:text-white transition-all duration-300 active:scale-95"
              aria-label="Next testimonials"
            >
              <ArrowRight
                size={20}
                strokeWidth={2}
              />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={containerRef}
          className="
            flex
            overflow-x-auto
            snap-x
            snap-mandatory
            gap-5
            pb-2
            scroll-smooth
            [-ms-overflow-style:none]
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >

          {testimonials.map((item) => (
            <div
              key={item.id}
              className="
                min-w-[88%]
                sm:min-w-[48%]
                lg:min-w-[32%]
                snap-center
                rounded-[28px]
                border
                border-black/5
                bg-[#F8F8F8]
                p-5
                md:p-6
                flex
                flex-col
                justify-between
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_18px_50px_rgba(0,0,0,0.06)]
              "
            >

              {/* Top */}
              <div>

                {/* Rating + Quote */}
                <div className="flex items-center justify-between mb-5">

                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="#BB2026"
                        color="#BB2026"
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[#BB2026]/10">

                    <Quote
                      size={18}
                      className="text-[#BB2026]"
                    />
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-[14px] md:text-[15px] text-[#1A1A1A]/80 leading-relaxed font-medium mb-8">
                  {item.text}
                </p>
              </div>

              {/* User */}
              <div className="flex items-center gap-4 mt-auto">

                {/* Image */}
                <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-[#BB2026] shrink-0">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-col min-w-0">

                  <h4 className="text-[16px] font-semibold text-black leading-tight truncate">
                    {item.name}
                  </h4>

                  <span className="text-[13px] text-black/50 font-medium">
                    {item.location}
                  </span>

                  <span className="text-[#BB2026] text-[11px] font-bold uppercase tracking-[1px] mt-1 truncate">
                    {item.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WordsFromClients;