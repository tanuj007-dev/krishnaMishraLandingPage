import React from "react";

import {
  Search,
  Target,
  BarChart3,
  ShieldCheck,
  Headphones,
  TrendingUp,
} from "lucide-react";

import { motion } from "framer-motion";

const features = [
  {
    title: "SEO Excellence",
    description:
      "Advanced SEO strategies focused on improving rankings, visibility, and long-term organic growth.",
    icon: <Search size={22} />,
  },
  {
    title: "ROI Focused",
    description:
      "Performance-driven campaigns built to generate measurable business growth and conversions.",
    icon: <Target size={22} />,
  },
  {
    title: "Data Driven",
    description:
      "Every decision is backed by analytics, reporting, and real-time campaign insights.",
    icon: <BarChart3 size={22} />,
  },
  {
    title: "Transparent Process",
    description:
      "Clear communication, detailed reporting, and transparency throughout every project.",
    icon: <ShieldCheck size={22} />,
  },
  {
    title: "Dedicated Support",
    description:
      "Long-term partnerships and continuous expert guidance for sustainable business growth.",
    icon: <Headphones size={22} />,
  },
  {
    title: "Growth Strategy",
    description:
      "Scalable marketing solutions tailored to help businesses grow faster online.",
    icon: <TrendingUp size={22} />,
  },
];

const WhyChooseUsSection = () => {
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
      {/* SOFT GLOWS */}
      <div className="absolute left-[-120px] top-[20px] h-[260px] w-[260px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      <div className="absolute right-[-120px] bottom-[-40px] h-[240px] w-[240px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      {/* DOTS */}
      <div
        className="
          absolute
          left-[6%]
          top-[18%]
          hidden
          grid-cols-5
          gap-[10px]
          opacity-20
          lg:grid
        "
      >
        {Array.from({ length: 25 }).map((_, i) => (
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
              WHY CHOOSE US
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
            Why Brands Trust Our Digital Expertise
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mx-auto
              mt-[20px]
              max-w-[700px]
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
            We help businesses achieve long-term growth through
            SEO, performance marketing, transparent communication,
            and data-driven digital strategies designed for real
            business results.
          </p>
        </motion.div>

        {/* GRID */}
        <div
          className="
            mt-[52px]
            grid
            grid-cols-1
            gap-[18px]
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {features.map((feature, index) => (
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
                overflow-hidden
                rounded-[28px]
                border
                border-[#F1E5E5]
                bg-white
                p-[24px]
                shadow-[0px_10px_35px_rgba(0,0,0,0.04)]
                transition-all
                duration-300
                hover:-translate-y-[4px]
                hover:shadow-[0px_18px_45px_rgba(187,32,38,0.08)]
                md:p-[28px]
              "
            >
              {/* HOVER GRADIENT */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-white
                  via-white
                  to-[#FFF8F8]
                  opacity-0
                  transition-opacity
                  duration-300
                  group-hover:opacity-100
                "
              />

              {/* CONTENT */}
              <div className="relative z-10">
                {/* ICON */}
                <div
                  className="
                    flex
                    h-[68px]
                    w-[68px]
                    items-center
                    justify-center
                    rounded-[22px]
                    bg-[#BB2026]/8
                    text-[#BB2026]
                    transition-all
                    duration-300
                    group-hover:scale-[1.05]
                  "
                >
                  {feature.icon}
                </div>

                {/* TITLE */}
                <h3
                  className="
                    mt-[22px]
                    text-[22px]
                    font-[700]
                    leading-[1.3]
                    tracking-[-0.03em]
                    text-[#111111]
                    lg:text-[24px]
                  "
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {feature.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                    mt-[14px]
                    text-[15px]
                    font-[400]
                    leading-[27px]
                    text-[#111111]/60
                    md:text-[16px]
                  "
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {feature.description}
                </p>

                {/* ACCENT LINE */}
                <div
                  className="
                    mt-[22px]
                    h-[3px]
                    w-[54px]
                    rounded-full
                    bg-gradient-to-r
                    from-[#BB2026]
                    to-[#F4A3A3]
                    transition-all
                    duration-300
                    group-hover:w-[82px]
                  "
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;