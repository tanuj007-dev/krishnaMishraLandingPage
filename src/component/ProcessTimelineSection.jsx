import React from "react";

import {
  SearchCheck,
  Lightbulb,
  Rocket,
  LineChart,
  TrendingUp,
} from "lucide-react";

import { motion } from "framer-motion";

const processSteps = [
  {
    id: "01",
    title: "Understand",
    description:
      "Understanding business goals, audience, and digital growth opportunities.",
    icon: <SearchCheck size={22} />,
  },
  {
    id: "02",
    title: "Strategize",
    description:
      "Creating custom SEO and marketing strategies focused on measurable growth.",
    icon: <Lightbulb size={22} />,
  },
  {
    id: "03",
    title: "Execute",
    description:
      "Launching high-performing campaigns with precision and consistency.",
    icon: <Rocket size={22} />,
  },
  {
    id: "04",
    title: "Optimize",
    description:
      "Improving campaigns using analytics, insights, and performance tracking.",
    icon: <LineChart size={22} />,
  },
  {
    id: "05",
    title: "Grow",
    description:
      "Scaling traffic, conversions, leads, and long-term digital visibility.",
    icon: <TrendingUp size={22} />,
  },
];

const ProcessTimelineSection = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-[60px]
        md:py-[74px]
      "
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute left-[-120px] top-[30px] h-[260px] w-[260px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      <div className="absolute right-[-120px] bottom-[-40px] h-[240px] w-[240px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      {/* DOTS */}
      <div
        className="
          absolute
          right-[6%]
          top-[18%]
          hidden
          grid-cols-5
          gap-[10px]
          opacity-25
          lg:grid
        "
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="
              h-[5px]
              w-[5px]
              rounded-full
              bg-[#BB2026]
            "
          />
        ))}
      </div>

      {/* MAIN CONTAINER */}
      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1280px]
          px-[20px]
          md:px-[28px]
          lg:px-[40px]
        "
      >
        {/* TOP CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            mx-auto
            max-w-[760px]
            text-center
          "
        >
          {/* LABEL */}
          <div
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-[#F3D8D9]
              bg-[#FFF6F6]
              px-[16px]
              py-[8px]
            "
          >
            <span
              className="
                text-[14px]
                font-[600]
                tracking-[0.2px]
                text-[#BB2026]
              "
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              OUR PROCESS
            </span>
          </div>

          {/* HEADING */}
          <h2
            className="
              mt-[20px]
              text-[34px]
              font-[600]
              leading-[1.05]
              tracking-[-0.04em]
              text-[#111111]
              sm:text-[42px]
              md:text-[46px]
              lg:text-[48px]
            "
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            How We Deliver Real Results
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mx-auto
              mt-[20px]
              max-w-[690px]
              text-[16px]
              font-[400]
              leading-[28px]
              text-[#111111]/65
              md:text-[17px]
              lg:text-[18px]
            "
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Our proven digital growth process helps businesses
            improve visibility, generate leads, optimize
            performance, and scale long-term online growth.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative mt-[52px]">
          {/* DESKTOP LINE */}
          <div
            className="
              absolute
              left-0
              top-[52px]
              hidden
              h-[2px]
              w-full
              bg-gradient-to-r
              from-[#FEECEC]
              via-[#BB2026]/30
              to-[#FEECEC]
              lg:block
            "
          />

          {/* GRID */}
          <div
            className="
              relative
              grid
              grid-cols-1
              gap-[18px]
              lg:grid-cols-5
            "
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="
                  group
                  relative
                  flex
                  flex-col
                  items-center
                  text-center
                "
              >
                {/* DESKTOP CONNECTOR */}
                {index !== processSteps.length - 1 && (
                  <div
                    className="
                      absolute
                      right-[-18px]
                      top-[48px]
                      z-20
                      hidden
                      lg:block
                    "
                  >
                    <svg
                      width="36"
                      height="10"
                      viewBox="0 0 36 10"
                      fill="none"
                    >
                      <path
                        d="M1 5H34"
                        stroke="#BB2026"
                        strokeOpacity="0.25"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  </div>
                )}

                {/* CARD */}
                <div
                  className="
                    relative
                    w-full
                    rounded-[28px]
                    border
                    border-[#F1E5E5]
                    bg-white
                    p-[22px]
                    shadow-[0px_10px_35px_rgba(0,0,0,0.04)]
                    transition-all
                    duration-300
                    hover:-translate-y-[4px]
                    hover:shadow-[0px_18px_45px_rgba(187,32,38,0.08)]
                  "
                >
                  {/* ICON WRAPPER */}
                  <div
                    className="
                      relative
                      z-10
                      mx-auto
                      flex
                      h-[84px]
                      w-[84px]
                      items-center
                      justify-center
                      rounded-full
                      bg-[#BB2026]/8
                      transition-all
                      duration-300
                      group-hover:scale-[1.05]
                    "
                  >
                    {/* INNER ICON */}
                    <div
                      className="
                        flex
                        h-[58px]
                        w-[58px]
                        items-center
                        justify-center
                        rounded-full
                        bg-[#BB2026]
                        text-white
                      "
                    >
                      {step.icon}
                    </div>

                    {/* NUMBER */}
                    <div
                      className="
                        absolute
                        -right-[2px]
                        top-0
                        flex
                        h-[26px]
                        w-[26px]
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white
                        bg-white
                        text-[11px]
                        font-[700]
                        text-[#BB2026]
                        shadow-sm
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {step.id}
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="mt-[22px]">
                    {/* TITLE */}
                    <h3
                      className="
                        text-[22px]
                        font-[700]
                        leading-[1.2]
                        tracking-[-0.03em]
                        text-[#111111]
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {step.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p
                      className="
                        mt-[12px]
                        text-[15px]
                        font-[400]
                        leading-[26px]
                        text-[#111111]/60
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* MOBILE LINE */}
                {index !== processSteps.length - 1 && (
                  <div className="mt-[8px] flex justify-center lg:hidden">
                    <div
                      className="
                        h-[34px]
                        w-[2px]
                        bg-gradient-to-b
                        from-[#BB2026]/40
                        to-[#FEECEC]
                      "
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimelineSection;