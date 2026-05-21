// File: WhatWeAreBuilding.jsx

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    category: "Digital Marketing",
    title: "Business Growth Strategy",
    image:
      "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    category: "SEO Strategy",
    title: "Search Ranking Strategy",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    category: "Reputation Management",
    title: "Brand Trust Campaign",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    category: "SEO Optimization",
    title: "Organic Traffic Growth",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
];

// Framer Motion Variants for Staggered Orchestration
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12, // Delay between each card
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1], // Cubic-bezier easing for a premium feel
    },
  },
};

const WhatWeAreBuilding = () => {
  return (
    <section className="w-full bg-white py-6 md:py-10 lg:py-[48px] md:pb-[56px] overflow-hidden relative">
      <div className="w-full max-w-[1344px] mx-auto flex flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2
          className="
            text-center
            text-black
            font-semibold
            leading-[1.15]
            tracking-[0]
            mb-1
            text-[26px]
            md:text-[38px]
            xl:text-[48px]
          "
          style={{
            fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
          }}
        >
          What We’re Building
        </h2>

        {/* Subtitle */}
        <p
          className="
            text-center
            text-black/50
            font-medium
            leading-[1.3]
            tracking-[0]
            mb-6
            md:mb-[36px]
            text-[14px]
            sm:text-[15px]
            xl:text-[18px]
          "
          style={{
            fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
          }}
        >
          Current projects focused on growth, visibility, and impact
        </p>

        {/* Grid Wrapper with Viewport Trigger */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }} // Triggers slightly before element enters center view
          className="
            w-full
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-x-3 gap-y-6
            sm:gap-x-4
            md:gap-x-5
            xl:gap-x-[24px]
            justify-items-center
          "
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="
                group
                w-full
                flex
                flex-col
                items-start
                gap-2
                transition-all
                duration-300
                ease-in-out
                hover:-translate-y-[4px]
              "
            >
              {/* Image Container */}
              <div
                className="
                  w-full
                  h-[110px]
                  sm:h-[150px]
                  lg:h-[160px]
                  rounded-[12px]
                  sm:rounded-[18px]
                  md:rounded-[20px]
                  overflow-hidden
                  bg-[#F5F5F5]
                  shrink-0
                "
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-[1.03]
                  "
                />
              </div>

              {/* Compact Content */}
              <div className="w-full flex flex-col gap-0 mt-0.5">
                {/* Category */}
                <span
                  className="
                    text-[#BB2026]
                    italic
                    font-semibold
                    leading-tight
                    tracking-[0]
                    text-[11px]
                    sm:text-[12px]
                    md:text-[13px]
                  "
                  style={{
                    fontFamily:
                      '"Neue Haas Grotesk Display Pro", sans-serif',
                  }}
                >
                  {project.category}
                </span>

                {/* Title & Arrow Row */}
                <div className="flex items-start justify-between gap-1.5 mt-0.5">
                  <h3
                    className="
                      text-[#141313]
                      font-medium
                      tracking-[0]
                      leading-[1.15]
                      text-[14px]
                      sm:text-[16px]
                      md:text-[18px]
                      xl:text-[22px]
                    "
                    style={{
                      fontFamily:
                        '"Neue Haas Grotesk Display Pro", sans-serif',
                    }}
                  >
                    {project.title}
                  </h3>

                  {/* Micro Arrow */}
                  <button
                    className="
                      bg-transparent
                      transition-all
                      duration-300
                      ease-in-out
                      hover:translate-x-[2px]
                      hover:-translate-y-[2px]
                      shrink-0
                      mt-0.5
                    "
                  >
                    <ArrowUpRight
                      className="
                        text-[#141313]
                        w-4 h-4
                        sm:w-5 h-5
                        md:w-6 h-6
                      "
                      strokeWidth={1.8}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <button
          className="
            mt-6
            md:mt-9
            h-[44px]
            px-5
            rounded-full
            bg-[#BB2026]
            flex
            items-center
            gap-[8px]
            transition-all
            duration-300
            ease-in-out
            hover:bg-[#a51c22]
            hover:-translate-y-[2px]
          "
        >
          <span
            className="
              text-white
              text-[14px]
              font-medium
              leading-[100%]
            "
            style={{
              fontFamily:
                '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            Explore More
          </span>

          <ArrowUpRight
            className="text-white w-4 h-4"
            strokeWidth={2}
          />
        </button>
      </div>
    </section>
  );
};

export default WhatWeAreBuilding;