// File: DigitalMarketingEssentials.jsx

import React from "react";
import {
  Bot,
  Search,
  Share2,
  FileText,
  BadgeDollarSign,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "AI SEO (ChatGPT)",
    description:
      "AI SEO is the process of optimizing brands to rank higher in AI-driven search engines like ChatGPT and Google AI. Better visibility increases organic reach, traffic, and conversions.",
    icon: Bot,
  },
  {
    title: "Search Engine Optimization",
    description:
      "SEO improves website visibility across search engines like Google. Strong optimization strategies help businesses attract high-intent traffic and generate sustainable growth.",
    icon: Search,
  },
  {
    title: "Social Media Marketing",
    description:
      "Platforms like Instagram, LinkedIn, Facebook, and X help brands engage audiences, build trust, and create meaningful customer relationships through strategic campaigns.",
    icon: Share2,
  },
  {
    title: "Content Marketing",
    description:
      "Creating valuable blogs, videos, guides, and digital content helps brands educate audiences, build authority, and nurture long-term customer engagement.",
    icon: FileText,
  },
  {
    title: "Pay-Per-Click Advertising",
    description:
      "PPC advertising enables brands to target high-intent audiences instantly through platforms like Google Ads while maximizing ROI with performance-driven campaigns.",
    icon: BadgeDollarSign,
  },
  {
    title: "Email Marketing",
    description:
      "Personalized email campaigns help businesses nurture leads, strengthen customer relationships, and consistently drive one of the highest marketing ROIs.",
    icon: Mail,
  },
];

const tags = [
  { label: "SEO", className: "top-[10%] left-[8%]" },
  { label: "Video Marketing", className: "top-[10%] right-[0%]" },
  {
    label: "Affiliate Marketing",
    className: "top-1/2 right-[-4%] -translate-y-1/2",
  },
  { label: "Email Marketing", className: "bottom-[10%] right-[6%]" },
  {
    label: "Social Media Marketing",
    className: "bottom-[12%] left-[-2%]",
  },
  {
    label: "Content Marketing",
    className: "top-1/2 left-[-8%] -translate-y-1/2",
  },
];

const DigitalMarketingEssentials = () => {
  return (
    <section className="relative bg-white py-[70px] md:py-[90px] lg:pb-[110px]">
      
      {/* Tailwind Custom Animations Style Tag */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes spin-clockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spin-anticlockwise {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        .animate-spin-clockwise {
          animation: spin-clockwise 25s linear infinite;
        }

        .animate-spin-anticlockwise {
          animation: spin-anticlockwise 20s linear infinite;
        }
      `,
        }}
      />

      {/* PREMIUM GLOW */}
      <div className="absolute left-[-120px] top-[80px] h-[320px] w-[320px] rounded-full bg-[#BB2026]/5 blur-[120px]" />
      <div className="absolute right-[-120px] bottom-[-80px] h-[300px] w-[300px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[20px] md:px-[28px] lg:px-[40px]">
        
        {/* TOP CONTENT */}
        <div className="flex flex-col items-center text-center">
          
          {/* LABEL */}
          <span
            className="mb-[14px] text-[15px] font-[600] tracking-[0.2px] text-[#BB2026] md:text-[16px]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Digital Marketing Expertise
          </span>

          {/* HEADING */}
          <h2
            className="max-w-[900px] text-[34px] font-[700] leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[42px] md:text-[52px] lg:text-[50px]"
            style={{
              fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
            }}
          >
            Digital Marketing Essentials
          </h2>

          {/* SUBTITLE */}
          <p
            className="mt-[18px] max-w-[760px] text-[16px] font-[400] leading-[30px] text-[#111111]/60 md:text-[18px]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Core strategies that build visibility, engagement, authority,
            and long-term business growth.
          </p>
        </div>

        {/* MAIN GRID */}
        <div
          className="
            relative
            mt-[55px]
            grid
            w-full
            grid-cols-1
            items-start
            gap-[48px]
            lg:mt-[70px]
            lg:grid-cols-[1.15fr_0.85fr]
            lg:gap-[70px]
          "
        >
          {/* LEFT CARDS */}
          <div
            className="
              grid
              grid-cols-1
              gap-[20px]
              sm:grid-cols-2
            "
          >
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-[24px]
                    border
                    border-[#ECECEC]
                    bg-white
                    p-[32px]
                    transition-all
                    duration-500
                    ease-out
                    hover:-translate-y-[6px]
                    hover:border-[#BB2026]/30
                    hover:shadow-[0px_20px_50px_rgba(187,32,38,0.05)]
                    md:min-h-[310px]
                  "
                >
                  {/* MODERN PREMIUM HOVER GLOW */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#BB2026]/[0.02] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* ICON */}
                  <div className="relative z-10 mb-[24px] flex h-[56px] w-[56px] items-center justify-center rounded-2xl bg-[#BB2026]/[0.06] transition-all duration-500 group-hover:scale-105 group-hover:bg-[#BB2026]">
                    <Icon
                      size={24}
                      className="text-[#BB2026] transition-colors duration-500 group-hover:text-white"
                    />
                  </div>

                  {/* TITLE */}
                  <h3
                    className="relative z-10 mb-[14px] text-[22px] font-[700] leading-[1.3] tracking-[-0.02em] text-[#111111] transition-colors duration-300 group-hover:text-[#BB2026]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className="relative z-10 text-[15px] font-[400] leading-[26px] text-[#111111]/65 md:text-[15px]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* RIGHT VISUAL - STICKY */}
          <div
            className="
              hidden
              lg:flex
              lg:sticky
              lg:top-[100px]
              h-fit
              self-start
              flex-col
              items-center
              justify-start
              w-full
            "
          >
            {/* VISUAL WRAPPER */}
            <div
              className="
                relative
                flex
                h-[300px]
                w-[300px]
                origin-center
                scale-[0.82]
                items-center
                justify-center
                sm:scale-95
                md:h-[360px]
                md:w-[360px]
                md:scale-100
                lg:h-[430px]
                lg:w-[430px]
              "
            >
              {/* OUTER DOTTED CIRCLE */}
              <div className="absolute flex h-full w-full animate-spin-anticlockwise items-center justify-center rounded-full border-[2px] border-dashed border-[#BB2026]/20">
                <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#BB2026]/40" />
                <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#BB2026]/40" />
              </div>

              {/* MIDDLE CIRCLE */}
              <div className="absolute flex h-[180px] w-[180px] animate-spin-clockwise items-center justify-center rounded-full border-[1.5px] border-[#BB2026]/50 md:h-[230px] md:w-[230px] lg:h-[280px] lg:w-[280px]">
                <div className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-[#BB2026]" />
                <div className="absolute bottom-4 left-4 h-1.5 w-1.5 rounded-full bg-[#BB2026]" />
              </div>

              {/* CENTER CORE */}
              <div className="relative z-10 flex h-[95px] w-[95px] items-center justify-center rounded-full bg-[#BB2026] shadow-[0_25px_50px_rgba(187,32,38,0.24)] transition-transform duration-500 hover:scale-105 md:h-[120px] md:w-[120px] lg:h-[130px] lg:w-[130px]">
                
                {/* INNER GLOW */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_60%)]" />

                <p
                  className="relative z-10 text-center text-[14px] font-[700] leading-[18px] tracking-[0.02em] text-white md:text-[16px] md:leading-[22px] lg:text-[18px] lg:leading-[24px]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  DIGITAL
                  <br />
                  GROWTH
                  <br />
                  ENGINE
                </p>
              </div>

              {/* FLOATING TAGS */}
              {tags.map((tag, index) => (
                <div
                  key={index}
                  className={`
                    absolute
                    z-20
                    whitespace-nowrap
                    rounded-full
                    border
                    border-[#BB2026]/20
                    bg-white
                    px-[16px]
                    py-[10px]
                    text-[12px]
                    font-[600]
                    text-[#111111]
                    shadow-[0_10px_30px_rgba(0,0,0,0.05)]
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:-translate-y-[3px]
                    hover:border-[#BB2026]/50
                    md:px-[18px]
                    md:text-[13px]
                    lg:px-[22px]
                    lg:py-[11px]
                    lg:text-[14px]
                    ${tag.className}
                  `}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {tag.label}
                </div>
              ))}
            </div>

            {/* CTA BUTTON */}
            <button
              className="
                group
                mt-[48px]
                inline-flex
                h-[58px]
                items-center
                gap-[10px]
                rounded-full
                bg-[#BB2026]
                px-[28px]
                text-white
                shadow-[0px_12px_35px_rgba(187,32,38,0.18)]
                transition-all
                duration-300
                hover:-translate-y-[3px]
                hover:bg-[#A81C21]
                hover:shadow-[0px_20px_50px_rgba(187,32,38,0.28)]
              "
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span className="text-[15px] font-[600] tracking-[0.2px]">
                Explore Services
              </span>

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalMarketingEssentials;