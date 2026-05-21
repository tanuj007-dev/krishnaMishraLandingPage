import React from "react";
import {
  ArrowUpRight,
  ChevronRight,
  BadgeCheck,
} from "lucide-react";

import { motion } from "framer-motion";

const stats = [
  {
    number: "12+",
    label: "Years Experience",
  },
  {
    number: "2000+",
    label: "Happy Clients",
  },
  {
    number: "96%",
    label: "Client Satisfaction",
  },
];

const AboutHeroSection = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-[48px]
        md:py-[60px]
      "
    >
      {/* PREMIUM BACKGROUND GLOWS */}
      <div className="absolute left-[-120px] top-[40px] h-[240px] w-[240px] rounded-full bg-[#BB2026]/5 blur-[100px]" />

      <div className="absolute right-[-100px] bottom-[-40px] h-[220px] w-[220px] rounded-full bg-[#BB2026]/5 blur-[100px]" />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1240px]
          px-[20px]
          md:px-[28px]
          lg:px-[36px]
        "
      >
        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-[38px]
            lg:grid-cols-2
            lg:gap-[52px]
          "
        >
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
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
                px-[14px]
                py-[7px]
              "
            >
              <span
                className="
                  text-[13px]
                  font-[600]
                  tracking-[0.2px]
                  text-[#BB2026]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Know More About Us
              </span>
            </div>

            {/* HEADING */}
            <h1
              className="
                mt-[18px]
                max-w-[580px]
                text-[36px]
                font-[600]
                leading-[1]
                tracking-[-0.05em]
                text-[#111111]
                sm:text-[46px]
                md:text-[56px]
                lg:text-[62px]
              "
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              We Build Brands Through Smart Digital Growth
            </h1>

            {/* BREADCRUMB */}
            <div
              className="
                mt-[16px]
                flex
                items-center
                gap-[8px]
              "
            >
              <span
                className="
                  cursor-pointer
                  text-[14px]
                  font-[500]
                  text-[#111111]/55
                  transition-all
                  duration-300
                  hover:text-[#BB2026]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Home
              </span>

              <ChevronRight
                size={15}
                className="text-[#BB2026]"
              />

              <span
                className="
                  text-[14px]
                  font-[600]
                  text-[#111111]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                About Us
              </span>
            </div>

            {/* DESCRIPTION */}
            <p
              className="
                mt-[20px]
                max-w-[580px]
                text-[15px]
                font-[400]
                leading-[28px]
                text-[#111111]/65
                md:text-[16px]
              "
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Helping businesses grow with performance-driven SEO,
              digital marketing strategy, branding, and scalable
              online growth solutions designed for long-term success.
            </p>

            {/* BUTTONS */}
            <div
              className="
                mt-[26px]
                flex
                flex-col
                gap-[12px]
                sm:flex-row
              "
            >
              {/* PRIMARY BUTTON */}
              <button
                className="
                  group
                  flex
                  h-[50px]
                  items-center
                  justify-center
                  gap-[10px]
                  rounded-full
                  bg-[#BB2026]
                  px-[24px]
                  text-white
                  shadow-[0px_12px_30px_rgba(187,32,38,0.16)]
                  transition-all
                  duration-300
                  hover:-translate-y-[3px]
                  hover:bg-[#A81C21]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span className="text-[14px] font-[600]">
                  Let’s Work Together
                </span>

                <ArrowUpRight
                  size={17}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-[2px]
                    group-hover:-translate-y-[2px]
                  "
                />
              </button>

              {/* SECONDARY BUTTON */}
              <button
                className="
                  group
                  flex
                  h-[50px]
                  items-center
                  justify-center
                  gap-[10px]
                  rounded-full
                  border
                  border-[#E8E8E8]
                  bg-white
                  px-[24px]
                  text-[#111111]
                  transition-all
                  duration-300
                  hover:-translate-y-[3px]
                  hover:border-[#BB2026]
                  hover:text-[#BB2026]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span className="text-[14px] font-[600]">
                  View Services
                </span>

                <ArrowUpRight
                  size={17}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-[2px]
                    group-hover:-translate-y-[2px]
                  "
                />
              </button>
            </div>

            {/* STATS */}
            <div
              className="
                mt-[32px]
                grid
                grid-cols-1
                gap-[12px]
                sm:grid-cols-3
              "
            >
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  className="
                    rounded-[22px]
                    border
                    border-[#EFEFEF]
                    bg-white
                    p-[18px]
                    shadow-[0px_8px_24px_rgba(0,0,0,0.04)]
                    transition-all
                    duration-300
                    hover:-translate-y-[4px]
                  "
                >
                  <div
                    className="
                      flex
                      h-[42px]
                      w-[42px]
                      items-center
                      justify-center
                      rounded-full
                      bg-[#BB2026]/8
                    "
                  >
                    <BadgeCheck
                      size={18}
                      className="text-[#BB2026]"
                    />
                  </div>

                  <h3
                    className="
                      mt-[14px]
                      text-[24px]
                      font-[700]
                      leading-none
                      tracking-[-0.03em]
                      text-[#111111]
                    "
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {item.number}
                  </h3>

                  <p
                    className="
                      mt-[8px]
                      text-[13px]
                      font-[500]
                      leading-[20px]
                      text-[#111111]/60
                    "
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
              relative
              flex
              items-center
              justify-center
            "
          >
            {/* SOFT GRADIENT BG */}
            <div
              className="
                absolute
                h-[360px]
                w-[360px]
                rounded-full
                bg-[#BB2026]/6
                blur-[70px]
              "
            />

            {/* IMAGE */}
            <div
              className="
                group
                relative
                overflow-hidden
                rounded-[28px]
              "
            >
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
                alt="About"
                className="
                  h-[430px]
                  w-full
                  max-w-[390px]
                  object-cover
                  shadow-[0px_20px_50px_rgba(0,0,0,0.10)]
                  transition-all
                  duration-700
                  group-hover:scale-[1.03]
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/10
                  to-transparent
                "
              />
            </div>

            {/* FLOATING CARD */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="
                absolute
                right-[-6px]
                top-[30px]
                rounded-[24px]
                border
                border-white/60
                bg-white/80
                p-[18px]
                backdrop-blur-xl
                shadow-[0px_15px_40px_rgba(187,32,38,0.10)]
              "
            >
              <div
                className="
                  flex
                  h-[48px]
                  w-[48px]
                  items-center
                  justify-center
                  rounded-full
                  bg-[#BB2026]/8
                "
              >
                <span className="text-[22px] text-[#BB2026]">
                  ✦
                </span>
              </div>

              <h3
                className="
                  mt-[14px]
                  text-[38px]
                  font-[700]
                  leading-none
                  tracking-[-0.05em]
                  text-[#BB2026]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                12+
              </h3>

              <p
                className="
                  mt-[8px]
                  text-[14px]
                  font-[500]
                  leading-[22px]
                  text-[#111111]/70
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Years of Experience
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;