import React from "react";

import {
  ArrowUpRight,
  BarChart3,
  Target,
  TrendingUp,
  Sparkles,
} from "lucide-react";

import { motion } from "framer-motion";

const CTABannerSection = () => {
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
      {/* SOFT BACKGROUND GLOWS */}
      <div className="absolute left-[-120px] top-[20px] h-[260px] w-[260px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      <div className="absolute right-[-120px] bottom-[-40px] h-[240px] w-[240px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative
          mx-auto
          max-w-[1280px]
          px-[20px]
          md:px-[28px]
          lg:px-[40px]
        "
      >
        {/* CTA CARD */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            relative
            overflow-hidden
            rounded-[34px]
            border
            border-[#ffffff20]
            px-[26px]
            py-[42px]
            shadow-[0px_25px_70px_rgba(187,32,38,0.16)]
            md:px-[40px]
            lg:px-[54px]
            lg:py-[54px]
          "
          style={{
            background:
              "linear-gradient(135deg, #BB2026 0%, #C61F26 45%, #D92E35 100%)",
          }}
        >
          {/* INNER GLOWS */}
          <div className="absolute left-[-70px] top-[-70px] h-[220px] w-[220px] rounded-full bg-white/10 blur-[100px]" />

          <div className="absolute bottom-[-90px] right-[-70px] h-[240px] w-[240px] rounded-full bg-[#ffb3b3]/10 blur-[100px]" />

          {/* DOTS */}
          <div
            className="
              absolute
              right-[12%]
              top-[18%]
              hidden
              grid-cols-5
              gap-[10px]
              opacity-20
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
                  bg-white
                "
              />
            ))}
          </div>

          {/* LAYOUT */}
          <div
            className="
              relative
              z-10
              grid
              items-center
              gap-[42px]
              lg:grid-cols-[1fr_0.88fr]
            "
          >
            {/* LEFT CONTENT */}
            <div>
              {/* LABEL */}
              <div
                className="
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-[16px]
                  py-[8px]
                  backdrop-blur-xl
                "
              >
                <span
                  className="
                    text-[14px]
                    font-[600]
                    tracking-[0.2px]
                    text-white
                  "
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  READY TO GROW?
                </span>
              </div>

              {/* HEADING */}
              <h2
                className="
                  mt-[20px]
                  max-w-[620px]
                  text-[34px]
                  font-[600]
                  leading-[1.05]
                  tracking-[-0.04em]
                  text-white
                  sm:text-[42px]
                  md:text-[46px]
                  lg:text-[50px]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Let’s Achieve Your Business Goals Together
              </h2>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-[20px]
                  max-w-[580px]
                  text-[16px]
                  font-[400]
                  leading-[28px]
                  text-white/75
                  md:text-[17px]
                  lg:text-[18px]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Improve your SEO rankings, generate quality
                leads, strengthen your brand presence, and
                scale your business with data-driven digital
                marketing strategies built for long-term growth.
              </p>

              {/* BUTTONS */}
              <div
                className="
                  mt-[28px]
                  flex
                  flex-col
                  gap-[14px]
                  sm:flex-row
                "
              >
                {/* PRIMARY BUTTON */}
                <button
                  className="
                    group
                    flex
                    h-[54px]
                    items-center
                    justify-center
                    gap-[10px]
                    rounded-full
                    bg-white
                    px-[26px]
                    text-[#BB2026]
                    shadow-[0px_15px_35px_rgba(0,0,0,0.10)]
                    transition-all
                    duration-300
                    hover:-translate-y-[3px]
                  "
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  <span
                    className="
                      text-[14px]
                      font-[600]
                    "
                  >
                    Book Free Consultation
                  </span>

                  <ArrowUpRight
                    size={18}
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
                    h-[54px]
                    items-center
                    justify-center
                    gap-[10px]
                    rounded-full
                    border
                    border-white/20
                    bg-white/10
                    px-[26px]
                    text-white
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:-translate-y-[3px]
                    hover:bg-white/15
                  "
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  <span
                    className="
                      text-[14px]
                      font-[600]
                    "
                  >
                    View Services
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-[2px]
                      group-hover:-translate-y-[2px]
                    "
                  />
                </button>
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="
                relative
                flex
                items-center
                justify-center
              "
            >
              {/* MAIN CIRCLE */}
              <div className="relative">
                {/* OUTER GLOW */}
                <div className="absolute inset-0 rounded-full bg-white/10 blur-[60px]" />

                {/* TARGET WRAPPER */}
                <div
                  className="
                    relative
                    flex
                    h-[240px]
                    w-[240px]
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/15
                    bg-white/10
                    backdrop-blur-xl
                    md:h-[280px]
                    md:w-[280px]
                  "
                >
                  <div
                    className="
                      flex
                      h-[190px]
                      w-[190px]
                      items-center
                      justify-center
                      rounded-full
                      bg-white/10
                    "
                  >
                    <div
                      className="
                        flex
                        h-[140px]
                        w-[140px]
                        items-center
                        justify-center
                        rounded-full
                        bg-white
                      "
                    >
                      <div
                        className="
                          flex
                          h-[92px]
                          w-[92px]
                          items-center
                          justify-center
                          rounded-full
                          bg-[#FEECEC]
                        "
                      >
                        <div
                          className="
                            flex
                            h-[50px]
                            w-[50px]
                            items-center
                            justify-center
                            rounded-full
                            bg-[#BB2026]
                          "
                        >
                          <Target
                            size={22}
                            className="text-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ARROW */}
                <div className="absolute right-[16px] top-[38px] rotate-[-18deg]">
                  <svg
                    width="70"
                    height="70"
                    viewBox="0 0 70 70"
                    fill="none"
                  >
                    <path
                      d="M8 62L62 8"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <path
                      d="M48 8H62V22"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* FLOATING CARD 1 */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  left-0
                  top-[30px]
                  hidden
                  rounded-[24px]
                  border
                  border-white/15
                  bg-white/10
                  p-[18px]
                  shadow-[0px_18px_45px_rgba(0,0,0,0.10)]
                  backdrop-blur-xl
                  md:block
                "
              >
                <div className="flex items-center gap-[14px]">
                  {/* ICON */}
                  <div
                    className="
                      flex
                      h-[50px]
                      w-[50px]
                      items-center
                      justify-center
                      rounded-[18px]
                      bg-white
                      text-[#BB2026]
                    "
                  >
                    <BarChart3 size={24} />
                  </div>

                  {/* CONTENT */}
                  <div>
                    <h3
                      className="
                        text-[28px]
                        font-[700]
                        leading-none
                        tracking-[-0.04em]
                        text-white
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      +250%
                    </h3>

                    <p
                      className="
                        mt-[6px]
                        text-[13px]
                        font-[500]
                        text-white/70
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      Traffic Growth
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING CARD 2 */}
              <motion.div
                animate={{
                  y: [0, 6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  bottom-0
                  right-0
                  hidden
                  rounded-[24px]
                  border
                  border-white/15
                  bg-white/10
                  p-[18px]
                  shadow-[0px_18px_45px_rgba(0,0,0,0.10)]
                  backdrop-blur-xl
                  md:block
                "
              >
                <div className="flex items-center gap-[14px]">
                  {/* ICON */}
                  <div
                    className="
                      flex
                      h-[50px]
                      w-[50px]
                      items-center
                      justify-center
                      rounded-[18px]
                      bg-white
                      text-[#BB2026]
                    "
                  >
                    <TrendingUp size={24} />
                  </div>

                  {/* CONTENT */}
                  <div>
                    <h3
                      className="
                        text-[28px]
                        font-[700]
                        leading-none
                        tracking-[-0.04em]
                        text-white
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      5M+
                    </h3>

                    <p
                      className="
                        mt-[6px]
                        text-[13px]
                        font-[500]
                        text-white/70
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      Leads Generated
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* SPARKLE */}
              <div className="absolute right-[30px] top-[8px] text-white/70">
                <Sparkles size={22} />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default CTABannerSection;