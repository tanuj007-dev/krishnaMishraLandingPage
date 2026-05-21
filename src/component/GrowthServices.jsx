import React from "react";
import { motion } from "framer-motion";
import {
  UsersRound,
  SearchCheck,
  Globe,
  TrendingUp,
  BarChart3,
  MonitorSmartphone,
  Share2,
  Clipboard,
  MapPinned,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Digital Marketing Consultancy",
    description: "Helping businesses develop, implement, and optimize high-performing digital marketing strategies for scalable growth.",
    icon: UsersRound,
    bg: "bg-[#70E6ED]/10 backdrop-blur-md",
    iconColor: "#42C8D4",
  },
  {
    title: "SEO Strategy",
    description: "Advanced SEO strategies designed to improve search visibility, rankings, organic traffic, and long-term digital authority.",
    icon: SearchCheck,
    bg: "bg-[#BDE07A]/10 backdrop-blur-md",
    iconColor: "#7FAE2C",
  },
  {
    title: "Online Reputation Management",
    description: "Protecting and improving your brand reputation through strategic monitoring, trust-building, and visibility management.",
    icon: Globe,
    bg: "bg-[#FFACE0]/10 backdrop-blur-md",
    iconColor: "#E56CB8",
  },
  {
    title: "Search Engine Optimization",
    description: "Comprehensive SEO optimization focused on increasing rankings, improving traffic quality, and driving conversions.",
    icon: TrendingUp,
    bg: "bg-[#FF7676]/10 backdrop-blur-md",
    iconColor: "#D94141",
  },
  {
    title: "Digital Marketing",
    description: "Performance-focused digital campaigns crafted to engage audiences, increase visibility, and maximize ROI.",
    icon: BarChart3,
    bg: "bg-[#8DD5FF]/10 backdrop-blur-md",
    iconColor: "#38A9F1",
  },
  {
    title: "Website Development",
    description: "Modern, responsive websites built to create strong first impressions and deliver seamless user experiences.",
    icon: MonitorSmartphone,
    bg: "bg-[#FFD666]/10 backdrop-blur-md",
    iconColor: "#D9B11F",
  },
  {
    title: "Social Media Optimization",
    description: "Building stronger social media visibility, engagement, and audience trust through strategic optimization.",
    icon: Share2,
    bg: "bg-[#FF9F43]/10 backdrop-blur-md",
    iconColor: "#F07B12",
  },
  {
    title: "Content Marketing",
    description: "Creating valuable content that builds trust, improves authority, and converts audiences into loyal customers.",
    icon: Clipboard,
    bg: "bg-[#4CD964]/10 backdrop-blur-md",
    iconColor: "#20A73A",
  },
  {
    title: "Local Google Map SEO",
    description: "Helping businesses dominate local search visibility and improve rankings in Google Maps and local listings.",
    icon: MapPinned,
    bg: "bg-[#FFACE0]/10 backdrop-blur-md",
    iconColor: "#A56B83",
  },
];

// Single Viewport Stagger Animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05, // Fast premium stagger cascading
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.97 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 90, damping: 16 } 
  },
};

const GrowthServices = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] py-[50px] md:py-[70px] select-none">
      
      {/* PREMIUM VECTOR BACKGROUND */}
      <div className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none">
        <svg className="h-full w-full" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M-100 ${100 + i * 60} C 200 ${20 + i * 15}, 400 ${200 + i * 25}, 720 ${120 + i * 12} S 1200 ${200 + i * 18}, 1600 ${100 + i * 20}`} stroke="#BB2026" strokeWidth="1" />
          ))}
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-8">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-12">
          <motion.span
            initial={{ opacity: 0, y: -5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#BB2026]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Performance Driven Solutions
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl lg:text-[42px]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Growth-Focused Services
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-2 max-w-[600px] text-xs md:text-sm leading-relaxed text-[#111111]/60"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Marketing services designed to improve visibility, generate leads, and accelerate long-term digital growth.
          </motion.p>
        </div>

        {/* COMPACT 5-COLUMN HIGH-DENSITY GRID */}
        <motion.div 
          className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
          
          {/* CTA CARD INLINE */}
          <CtaCard />
        </motion.div>

      </div>
    </section>
  );
};

/* ==========================================================================
   SUBCOMPONENT: COMPACT HIGH-DENSITY SERVICE CARD
   ========================================================================== */
const ServiceCard = ({ service }) => {
  const Icon = service.icon;
  
  return (
    <motion.article
      variants={cardVariants}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#ECECEC] bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9D9D9] hover:shadow-[0_15px_35px_rgba(0,0,0,0.03)]"
    >
      <div 
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" 
        style={{ background: `radial-gradient(circle at 50% 0%, ${service.iconColor}0A, transparent 70%)` }}
      />
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* Shrunk Icon Box for space optimization */}
          <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg transition-all duration-500 ease-out group-hover:scale-105 group-hover:rotate-6 ${service.bg}`}>
            <Icon size={20} strokeWidth={2} style={{ color: service.iconColor }} />
          </div>

          <h3 
            className="mb-1.5 text-FB font-bold tracking-tight text-[#111111] transition-colors duration-200 group-hover:text-[#BB2026] text-[15px] sm:text-[16px] leading-snug"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {service.title}
          </h3>

          <p 
            className="text-[13px] font-normal leading-[1.5] text-[#111111]/65 line-clamp-4 group-hover:line-clamp-none transition-all duration-300"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {service.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
};

/* ==========================================================================
   SUBCOMPONENT: COMPACT CTA CARD
   ========================================================================== */
const CtaCard = () => {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-[#BB2026] p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(187,32,38,0.2)] cursor-pointer min-h-[180px] xl:min-h-full"
    >
      <div className="absolute right-[-20px] top-[-20px] h-24 w-24 rounded-full bg-white/10 blur-xl transition-transform duration-500 group-hover:scale-120 pointer-events-none" />

      <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-[#BB2026]">
        <ArrowUpRight size={16} strokeWidth={2.2} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>

      <div className="relative z-10 mt-auto pt-8">
        <h3 
          className="text-2xl font-bold leading-[1.1] tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          View Offerings
        </h3>
        <p 
          className="mt-2 text-[12px] font-medium text-white/80"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          2,000+ Clients Served
        </p>
      </div>
    </motion.div>
  );
};

export default GrowthServices;