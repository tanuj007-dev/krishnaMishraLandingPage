import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import {
  TrendingUp,
  Users,
  Play,
  BarChart3,
  Sparkles,
  Link2,
} from "lucide-react";

const milestones = [
  {
    number: 96,
    suffix: "%",
    label: "Happy Clients",
    color: "#16A34A",
    Icon: TrendingUp,
  },
  {
    number: 2000,
    suffix: "+",
    label: "Clients Served",
    color: "#FB923C",
    Icon: Users,
  },
  {
    number: 12,
    suffix: "+",
    label: "Years Of Experience",
    color: "#38BDF8",
    Icon: Play,
  },
  {
    number: 4,
    suffix: "L+",
    label: "Keywords Ranked",
    color: "#EAB308",
    Icon: BarChart3,
  },
  {
    number: 800,
    suffix: "M+",
    label: "Organic Traffic Generated",
    color: "#BB2026",
    Icon: Sparkles,
  },
  {
    number: 5,
    suffix: "M+",
    label: "Backlinks Created",
    color: "#F472B6",
    Icon: Link2,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 16,
    },
  },
};

const ProudMilestones = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] py-[50px] md:py-[70px] select-none">
      
      {/* PREMIUM RADIAL ACCENT MATRIX BACKGROUND */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
        <div
          className="h-[700px] w-[1200px] scale-[0.85] bg-contain bg-center bg-no-repeat md:scale-100"
          style={{
            backgroundImage:
              "radial-gradient(rgba(187,32,38,0.15) 1.5px, transparent 1.5px)",
            backgroundSize: "14px 14px",
            maskImage:
              "radial-gradient(circle at center, black 30%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, black 30%, transparent 85%)",
          }}
        />
      </div>

      {/* AMBIENT GLOW SYSTEM */}
      <div className="absolute left-[-10%] top-[20%] h-[300px] w-[300px] rounded-full bg-[#BB2026]/4 blur-[120px] pointer-events-none" />
      <div className="absolute right-[-10%] bottom-[10%] h-[320px] w-[320px] rounded-full bg-[#BB2026]/4 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-10">

        {/* HEADER SECTION */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-2 text-[14px] md:text-xs font-semibold uppercase tracking-[0.18em] text-[#BB2026]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Proven Growth Achievements
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="max-w-[760px] text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl lg:text-[50px] lg:leading-[1.1]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Proud Milestones
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 max-w-[600px] text-xs md:text-sm leading-relaxed  text-[18px]  text-[#111111]/60"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Celebrating impactful achievements, measurable results,
            and long-term success built with consistency and trust.
          </motion.p>
        </div>

        {/* GRID */}
        <motion.div
          className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {milestones.map((item, index) => (
            <MilestoneCard key={index} item={item} />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

/* ==========================================================================
   CARD COMPONENT
   ========================================================================== */

const MilestoneCard = ({ item }) => {
  const { Icon } = item;

  const countRef = useRef(null);

  const isInView = useInView(countRef, {
    once: true,
    margin: "-50px",
  });

  const motionCount = useMotionValue(0);

  const roundedCount = useTransform(motionCount, (latest) =>
    Math.floor(latest)
  );

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionCount, item.number, {
        duration: 2,
        ease: "easeOut",
      });

      return controls.stop;
    }
  }, [isInView, item.number, motionCount]);

  useEffect(() => {
    return roundedCount.onChange((latest) => {
      if (countRef.current) {
        countRef.current.textContent = latest;
      }
    });
  }, [roundedCount]);

  return (
    <motion.div
      variants={cardVariants}
      className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-black/[0.06] bg-white px-5 py-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.04)] min-h-[180px]"
      style={{
        borderColor: `${item.color}1C`,
      }}
    >
      {/* Glow Layer */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 100%, ${item.color}0B, transparent 75%)`,
        }}
      />

      {/* Icon */}
      <div
        className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-500 ease-out group-hover:scale-105 group-hover:rotate-[6deg]"
        style={{
          backgroundColor: `${item.color}0F`,
        }}
      >
        <Icon
          size={20}
          strokeWidth={2}
          style={{ color: item.color }}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col items-center text-center">
        
        <h3
          className="relative z-10 flex items-center justify-center text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#111111] leading-none"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <span ref={countRef}>0</span>

          <span
            style={{ color: item.color }}
            className="ml-0.5 select-none font-extrabold"
          >
            {item.suffix}
          </span>
        </h3>

        {/* Divider */}
        <div
          className="my-3 h-[2px] w-10 rounded-full transition-all duration-500 group-hover:w-16"
          style={{
            backgroundColor: `${item.color}35`,
          }}
        />

        <p
          className="relative z-10 max-w-[180px] text-[11px] sm:text-xs font-medium tracking-wide uppercase text-[#111111]/55 transition-colors duration-300 group-hover:text-[#111111]/80"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {item.label}
        </p>
      </div>
    </motion.div>
  );
};

export default ProudMilestones;