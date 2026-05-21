import React from "react";
import {
  BadgeCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";

const cards = [
  {
    icon: <BadgeCheck size={20} />,
    title: "Welcome",
    description:
      "Helping brands grow through powerful SEO strategies, digital visibility, and scalable online growth solutions.",
    button: "Learn More",
  },
  {
    icon: <Users size={20} />,
    title: "Who We Help",
    description:
      "We work with startups, businesses, and modern brands looking to scale through smart digital marketing.",
    button: "Explore Services",
  },
];

const IntroWelcomeSection = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-[48px]
        md:py-[58px]
      "
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute left-[-100px] top-[30px] h-[240px] w-[240px] rounded-full bg-[#BB2026]/5 blur-[100px]" />

      <div className="absolute right-[-100px] bottom-[-40px] h-[220px] w-[220px] rounded-full bg-[#BB2026]/5 blur-[100px]" />

      {/* CONTAINER */}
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
        {/* TOP CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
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
              px-[14px]
              py-[6px]
            "
          >
            <span
              className="
                text-[12px]
                font-[600]
                tracking-[0.2px]
                text-[#BB2026]
              "
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              WHO WE ARE
            </span>
          </div>

          {/* HEADING */}
          <h2
            className="
              mt-[18px]
              text-[30px]
              font-[600]
              leading-[1.05]
              tracking-[-0.04em]
              text-[#111111]
              sm:text-[38px]
              md:text-[44px]
            "
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Digital Marketing Expert & SEO Specialist
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mx-auto
              mt-[16px]
              max-w-[700px]
              text-[15px]
              font-[400]
              leading-[26px]
              text-[#111111]/65
            "
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            We help businesses grow online through SEO,
            branding, digital campaigns, and measurable
            marketing strategies.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <div
          className="
            mt-[42px]
            grid
            grid-cols-1
            items-center
            gap-[28px]
            lg:grid-cols-[0.82fr_1fr]
            lg:gap-[36px]
          "
        >
          {/* IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* IMAGE CARD */}
            <div
              className="
                group
                relative
                overflow-hidden
                rounded-[28px]
                border
                border-[#F1E5E5]
                bg-white
                p-[12px]
                shadow-[0px_12px_40px_rgba(0,0,0,0.05)]
                transition-all
                duration-500
                hover:-translate-y-[4px]
              "
            >
              {/* IMAGE */}
              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[22px]
                "
              >
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
                  alt="About"
                  className="
                    h-[420px]
                    w-full
                    object-cover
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

              {/* EXPERIENCE CARD */}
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
                  right-[18px]
                  top-[18px]
                  rounded-[20px]
                  border
                  border-white/60
                  bg-white/80
                  px-[18px]
                  py-[14px]
                  backdrop-blur-xl
                  shadow-[0px_14px_35px_rgba(187,32,38,0.10)]
                "
              >
                <h3
                  className="
                    text-[34px]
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
                    mt-[6px]
                    text-[13px]
                    font-[500]
                    leading-[20px]
                    text-[#111111]/70
                  "
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Experience
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col gap-[16px]">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="
                  group
                  rounded-[24px]
                  border
                  border-[#F1E5E5]
                  bg-white
                  p-[22px]
                  shadow-[0px_8px_24px_rgba(0,0,0,0.04)]
                  transition-all
                  duration-300
                  hover:-translate-y-[3px]
                  hover:shadow-[0px_18px_40px_rgba(187,32,38,0.08)]
                "
              >
                <div
                  className="
                    flex
                    gap-[18px]
                  "
                >
                  {/* ICON */}
                  <div
                    className="
                      flex
                      h-[56px]
                      w-[56px]
                      items-center
                      justify-center
                      rounded-[18px]
                      bg-[#BB2026]/8
                      text-[#BB2026]
                      shrink-0
                    "
                  >
                    {card.icon}
                  </div>

                  {/* CONTENT */}
                  <div className="flex-1">
                    {/* TITLE */}
                    <h3
                      className="
                        text-[20px]
                        font-[700]
                        tracking-[-0.03em]
                        text-[#111111]
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {card.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p
                      className="
                        mt-[10px]
                        text-[14px]
                        font-[400]
                        leading-[24px]
                        text-[#111111]/65
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {card.description}
                    </p>

                    {/* BUTTON */}
                    <button
                      className="
                        group/button
                        mt-[16px]
                        inline-flex
                        items-center
                        gap-[8px]
                        text-[13px]
                        font-[600]
                        text-[#BB2026]
                        transition-all
                        duration-300
                      "
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {card.button}

                      <ArrowUpRight
                        size={15}
                        className="
                          transition-transform
                          duration-300
                          group-hover/button:translate-x-[2px]
                          group-hover/button:-translate-y-[2px]
                        "
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroWelcomeSection;