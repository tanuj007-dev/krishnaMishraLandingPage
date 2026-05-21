// File: InsightsIdeasSection.jsx

import React, { useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const blogs = [
  {
    id: 1,
    category: "SEO Strategy",
    author: "Krishna Mishra",
    date: "10 Nov, 2025",
    highlight: "SEO Unlocked:",
    title: " How Organic Visibility Drives Real Business Growth",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "Digital Marketing",
    author: "Krishna Mishra",
    date: "10 May, 2026",
    highlight: "Marketing Made Simple:",
    title: " Convert Visitors into Customers",
    image: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "Branding",
    author: "Krishna Mishra",
    date: "10 Jun, 2023",
    highlight: "Brand Growth Secrets:",
    title: " Build an Online Presence People Trust",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 4,
    category: "Content Marketing",
    author: "Krishna Mishra",
    date: "12 Jan, 2026",
    highlight: "Content That Converts:",
    title: " Build Authority Through Strategic Storytelling",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 5,
    category: "Social Media",
    author: "Krishna Mishra",
    date: "28 Feb, 2026",
    highlight: "Social Media Mastery:",
    title: " Create Campaigns That People Remember",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1400&auto=format&fit=crop",
  },
];

// Duplicate list for infinite scrolling illusion
const loopBlogs = [...blogs, ...blogs];

const InsightsIdeasSection = () => {
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null); // Keeps track of restarting auto-scroll after manual clicks

  // Setup/Cleanup auto slide
  useEffect(() => {
    startAutoSlide();
    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  const startAutoSlide = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      slider.scrollLeft += 1;

      // Reset to start seamlessly if reached the middle point of duplicated list
      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.scrollLeft = 0;
      }
    }, 15);
  };

  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  // Helper function to pause auto-slide momentarily when manual navigation buttons are used
  const handleManualNavigation = (amount) => {
    const slider = sliderRef.current;
    if (!slider) return;

    // Stop auto scrolling so it doesn't fight the smooth animation
    stopAutoSlide();
    clearTimeout(timeoutRef.current);

    slider.scrollBy({
      left: amount,
      behavior: "smooth",
    });

    // Resume auto slide after 2.5 seconds of user inactivity
    timeoutRef.current = setTimeout(() => {
      startAutoSlide();
    }, 2500);
  };

  const handleNext = () => {
    // Dynamic card width jump (approx 360px)
    handleManualNavigation(360);
  };

  const handlePrev = () => {
    handleManualNavigation(-360);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#F3F3F3] py-[45px] md:py-[55px]">
      
      {/* LEFT FADE (Hidden on small screens to make mobile swiping less restrictive) */}
      <div className="pointer-events-none absolute left-0 top-0 z-40 hidden h-full w-[160px] bg-gradient-to-r from-[#F3F3F3] via-[#F3F3F3]/95 to-transparent sm:block" />

      {/* RIGHT FADE */}
      <div className="pointer-events-none absolute right-0 top-0 z-40 hidden h-full w-[160px] bg-gradient-to-l from-[#F3F3F3] via-[#F3F3F3]/95 to-transparent sm:block" />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-5">
        
        {/* HEADER */}
        <div className="relative mb-[38px] flex flex-col items-center">
          
          {/* TITLE */}
          <h2
            className="text-center font-semibold leading-[100%] tracking-[-1.5px] text-[28px] md:text-[42px] xl:text-[46px]"
            style={{ fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif' }}
          >
            Insights & Ideas
          </h2>

          {/* SUBTITLE */}
          <p
            className="mt-3 max-w-[480px] text-center text-black/50 font-medium leading-[140%] text-[14px] md:text-[17px] xl:text-[18px]"
            style={{ fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif' }}
          >
            Fresh insights to help you grow smarter online
          </p>

          {/* BUTTONS */}
          <div className="relative mt-5 flex items-center gap-2 md:absolute md:right-0 md:top-[2px] md:mt-0">
            {/* PREV */}
            <button
              onClick={handlePrev}
              className="flex h-[48px] w-[48px] items-center justify-center rounded-full transition-all duration-300 hover:scale-105 hover:bg-[#BB2026]/10 active:scale-95"
              aria-label="Previous posts"
            >
              <ArrowLeft size={28} strokeWidth={1.8} color="#000" />
            </button>

            {/* NEXT */}
            <button
              onClick={handleNext}
              className="flex h-[48px] w-[48px] items-center justify-center rounded-full transition-all duration-300 hover:scale-105 hover:bg-[#BB2026]/10 active:scale-95"
              aria-label="Next posts"
            >
              <ArrowRight size={28} strokeWidth={1.8} color="#000" />
            </button>
          </div>
        </div>

        {/* SLIDER */}
        <div
          ref={sliderRef}
          onMouseEnter={stopAutoSlide}
          onMouseLeave={startAutoSlide}
          className="no-scrollbar relative z-10 flex gap-5 overflow-x-auto scroll-smooth pb-4"
        >
          {loopBlogs.map((blog, index) => (
            <div
              key={`${blog.id}-${index}`}
              className="group relative flex min-w-[85%] shrink-0 flex-col transition-all duration-500 hover:-translate-y-1 sm:min-w-[50%] md:min-w-[46%] xl:min-w-[340px] xl:max-w-[340px]"
            >
              {/* CARD */}
              <div className="relative h-[220px] overflow-visible rounded-[26px] bg-white shadow-[0_4px_45px_rgba(0,0,0,0.04)] md:h-[240px] xl:h-[285px]">
                {/* IMAGE */}
                <div className="h-full w-full overflow-hidden rounded-[26px]">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>

                {/* CTA BUTTON */}
                <button
                  className="absolute bottom-[-14px] right-[-14px] z-20 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#BB2026] shadow-[0_10px_25px_rgba(187,32,38,0.28)] transition-all duration-500 hover:scale-105 hover:bg-[#981B20]"
                  aria-label={`Read more about ${blog.title}`}
                >
                  <ArrowUpRight size={26} strokeWidth={2.3} color="#fff" />
                </button>
              </div>

              {/* CATEGORY */}
              <div className="mt-5 flex h-[30px] w-fit items-center justify-center rounded-full bg-[#F5F5F5] px-[13px]">
                <span className="text-[12px] font-semibold text-black">
                  {blog.category}
                </span>
              </div>

              {/* META INFO */}
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                <div className="flex items-center gap-[8px]">
                  <span className="h-2 w-2 rounded-full bg-[#BB2026]" />
                  <span className="text-[13px] font-medium text-black/80">
                    {blog.author}
                  </span>
                </div>

                <div className="flex items-center gap-[8px]">
                  <span className="h-2 w-2 rounded-full bg-[#BB2026]" />
                  <span className="text-[13px] font-medium text-black/80">
                    {blog.date}
                  </span>
                </div>
              </div>

              {/* TITLE */}
              <h3
                className="mt-4 text-[19px] font-medium leading-[118%] tracking-[-0.8px] text-[#141313] md:text-[22px] xl:text-[24px]"
                style={{ fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif' }}
              >
                <span className="text-[#BB2026]">{blog.highlight}</span>
                {blog.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* SCOPED CSS FOR SCROLLBARS */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default InsightsIdeasSection;