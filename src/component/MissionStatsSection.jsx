import React from "react";

import {
  CheckCircle2,
  CalendarDays,
  BriefcaseBusiness,
  SmilePlus,
  Users,
  TrendingUp,
  Repeat,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  useInView,
  animate,
} from "framer-motion";

const stats = [
  {
    number: 12,
    suffix: "+",
    label: "Years Experience",
    icon: <CalendarDays size={22} />,
  },
  {
    number: 2500,
    suffix: "+",
    label: "Projects Completed",
    icon: <BriefcaseBusiness size={22} />,
  },
  {
    number: 96,
    suffix: "%",
    label: "Client Satisfaction",
    icon: <SmilePlus size={22} />,
  },
  {
    number: 5,
    suffix: "M+",
    label: "Leads Generated",
    icon: <TrendingUp size={22} />,
  },
  {
    number: 120,
    suffix: "+",
    label: "Global Clients",
    icon: <Users size={22} />,
  },
  {
    number: 85,
    suffix: "%",
    label: "Repeat Clients",
    icon: <Repeat size={22} />,
  },
];

const checklist = [
  "Results Driven Strategy",
  "Transparent Communication",
  "ROI Focused Campaigns",
  "Long-Term Partnerships",
  "Data-Based Decisions",
];

/* COUNTUP COMPONENT */
const Counter = ({ from = 0, to, suffix = "" }) => {
  const ref = React.useRef(null);

  const isInView = useInView(ref, {
    once: true,
  });

  React.useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: 2,
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent =
              Math.floor(value).toLocaleString() + suffix;
          }
        },
      });

      return () => controls.stop();
    }
  }, [isInView, from, to, suffix]);

  return <span ref={ref}>0</span>;
};

const MissionStatsSection = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#FAFAFA]
        py-[80px]
        md:py-[100px]
      "
    >
      {/* PREMIUM AMBIENT GLOWS */}
      <div className="absolute left-[-10%] top-[-10%] h-[400px] w-[400px] rounded-full bg-[#BB2026]/4 blur-[140px]" />
      <div className="absolute right-[-10%] bottom-[-10%] h-[400px] w-[400px] rounded-full bg-[#BB2026]/4 blur-[140px]" />

      {/* REFINED DECORATIVE DOTS */}
      <div
        className="
          absolute
          right-[4%]
          top-[6%]
          hidden
          grid-cols-8
          gap-[12px]
          opacity-[0.15]
          lg:grid
        "
      >
        {Array.from({ length: 32 }).map((_, i) => (
          <span
            key={i}
            className="
              h-[4px]
              w-[4px]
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
          px-[24px]
          md:px-[40px]
        "
      >
        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-[56px]
            lg:grid-cols-[1fr_1.2fr]
            lg:gap-[80px]
          "
        >
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-col items-start"
          >
            {/* KICKER LABEL */}
            <div
              className="
                inline-flex
                items-center
                rounded-full
                bg-[#BB2026]/6
                px-[14px]
                py-[6px]
              "
            >
              <span
                className="
                  text-[12px]
                  font-[700]
                  tracking-[0.1em]
                  text-[#BB2026]
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                OUR MISSION
              </span>
            </div>

            {/* HEADING */}
            <h2
              className="
                mt-[24px]
                text-[36px]
                font-[700]
                leading-[1.15]
                tracking-[-0.03em]
                text-[#111111]
                sm:text-[44px]
                md:text-[50px]
              "
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Helping Brands Grow Through{" "}
              <span className="text-[#BB2026]">Smart Strategies</span>
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-[20px]
                text-[16px]
                font-[400]
                leading-[1.75]
                text-[#555555]
                md:text-[18px]
              "
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              We help businesses scale online through strategic SEO, branding,
              performance marketing, and data-driven campaigns designed for
              sustainable growth.
            </p>

            {/* CLEAN MINIMALIST CHECKLIST */}
            <div className="mt-[36px] flex flex-col gap-[18px] w-full">
              {checklist.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  className="flex items-center gap-[14px] py-[2px]"
                >
                  <div className="text-[#BB2026] shrink-0">
                    <CheckCircle2 size={20} className="stroke-[2.5]" />
                  </div>
                  <span
                    className="
                      text-[16px]
                      font-[600]
                      tracking-[-0.01em]
                      text-[#222222]
                    "
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* ACTION BUTTON */}
            <button
              className="
                group
                mt-[40px]
                flex
                h-[56px]
                items-center
                justify-center
                gap-[12px]
                rounded-full
                bg-[#BB2026]
                px-[32px]
                text-white
                shadow-[0px_10px_30px_rgba(187,32,38,0.2)]
                transition-all
                duration-300
                hover:-translate-y-[2px]
                hover:bg-[#A81C21]
                hover:shadow-[0px_15px_35px_rgba(187,32,38,0.3)]
              "
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <span className="text-[15px] font-[600]">
                Let’s Grow Your Brand
              </span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
              />
            </button>
          </motion.div>

          {/* RIGHT GRID */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full"
          >
            <div
              className="
                grid
                grid-cols-1
                gap-[20px]
                sm:grid-cols-2
              "
            >
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                  }}
                  viewport={{ once: true }}
                  className="
                    group
                    rounded-[24px]
                    border
                    border-[#EAEAEA]
                    bg-white
                    p-[28px]
                    shadow-[0px_4px_20px_rgba(0,0,0,0.02)]
                    transition-all
                    duration-300
                    hover:-translate-y-[6px]
                    hover:border-[#F1E5E5]
                    hover:bg-[#FFFDFD]
                    hover:shadow-[0px_20px_40px_rgba(187,32,38,0.05)]
                  "
                >
                  {/* ICON BLOCK */}
                  <div
                    className="
                      flex
                      h-[48px]
                      w-[48px]
                      items-center
                      justify-center
                      rounded-[16px]
                      bg-[#FAFAFA]
                      text-[#666666]
                      transition-colors
                      duration-300
                      group-hover:bg-[#BB2026]/8
                      group-hover:text-[#BB2026]
                    "
                  >
                    {item.icon}
                  </div>

                  {/* COUNTER NUMBER */}
                  <h3
                    className="
                      mt-[24px]
                      text-[38px]
                      font-[700]
                      leading-none
                      tracking-[-0.04em]
                      text-[#111111]
                      md:text-[42px]
                    "
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    <Counter to={item.number} suffix={item.suffix} />
                  </h3>

                  {/* LABEL */}
                  <p
                    className="
                      mt-[12px]
                      text-[15px]
                      font-[500]
                      leading-[22px]
                      text-[#666666]
                      transition-colors
                      duration-300
                      group-hover:text-[#333333]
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
        </div>
      </div>
    </section>
  );
};

export default MissionStatsSection;