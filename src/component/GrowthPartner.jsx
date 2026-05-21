// File: GrowthPartner.jsx

import React from "react";
import krishnaimage from "../assets/krishna.png";

import { ArrowUpRight } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

const GrowthPartner = () => {
  return (
    <section className="relative overflow-hidden bg-white py-[60px] md:py-[80px] lg:h-screen lg:min-h-[700px] lg:py-0 lg:flex lg:items-center">

      {/* PREMIUM BACKGROUND GLOW */}
      <div className="absolute left-[-120px] top-[60px] h-[300px] w-[300px] rounded-full bg-[#BB2026]/5 blur-[110px]" />

      <div className="absolute right-[-120px] bottom-[-60px] h-[280px] w-[280px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[20px] md:px-[28px] lg:px-[40px]">

        {/* TOP CONTENT */}
        <div className="flex flex-col items-center text-center">

          {/* LABEL */}
          <span
            className="mb-[10px] text-[15px] font-[600] tracking-[0.2px] text-[#BB2026] md:text-[18px]"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Trusted Digital Growth Expert
          </span>

          {/* HEADING */}
          <h2
            className="max-w-[850px] text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[42px] md:text-[48px] lg:text-[50px]"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Meet Your Growth Partner
          </h2>

          {/* SUBTITLE */}
          <p
            className="mt-[12px] max-w-[760px] text-[16px] font-[400] leading-[26px] text-[#111111]/60 md:text-[18px] lg:mt-[14px]"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Helping brands scale through strategy, visibility, authority, and long-term digital growth.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div
          className="
            mt-[40px]
            flex
            flex-col-reverse
            items-center
            gap-[32px]
            lg:mt-[45px]
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:gap-[60px]
          "
        >

          {/* LEFT CONTENT */}
          <div className="w-full lg:max-w-[640px]">

            {/* TOP SMALL HEADING */}
            <h3
              className="text-center text-[22px] font-[700] leading-[1.3] tracking-[-0.03em] text-[#111111] lg:text-left lg:text-[26px]"
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Digital Marketing Expert Consultant & AI SEO Specialist in Noida
            </h3>

            {/* PARAGRAPHS */}
            <div className="mt-[20px] flex flex-col gap-[16px]">

              <p
                className="text-[16px] font-[400] leading-[28px] text-[#111111]/65 md:text-[17px] lg:text-[18px]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                I’m{" "}
                <span className="font-[700] italic text-[#111111]">
                  Krishna Mishra
                </span>{" "}
                — a Digital Marketing Expert Consultant & SEO Specialist in Noida, India helping startups and companies leverage powerful digital marketing strategies to multiply their revenue growth. With over 10+ years of industry experience and a deep passion for organic marketing & SEO, I have successfully worked with 2000+ delighted clients.
              </p>

              <p
                className="text-[16px] font-[400] leading-[28px] text-[#111111]/65 md:text-[17px] lg:text-[18px]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                I am the{" "}
                <span className="font-[700] italic text-[#111111]">
                  Founder/CEO & Director of Ksquare99 Web Services Pvt. Ltd. & Digiwise Technologies
                </span>{" "}
                — a Google & Meta Partner digital marketing agency focused on helping brands build scalable digital strategies, improve online visibility, and achieve long-term business goals.
              </p>
            </div>

            {/* SOCIAL ICONS & CTA WRAPPER */}
            <div className="mt-[28px] flex flex-col items-center gap-[24px] lg:flex-row lg:justify-between lg:gap-[20px]">
              
              {/* CTA BUTTON */}
              <button
                className="
                  group
                  flex
                  h-[54px]
                  w-full
                  items-center
                  justify-center
                  gap-[10px]
                  rounded-full
                  bg-[#BB2026]
                  px-[24px]
                  text-white
                  shadow-[0px_12px_35px_rgba(187,32,38,0.18)]
                  transition-all
                  duration-300
                  hover:-translate-y-[3px]
                  hover:bg-[#A81C21]
                  hover:shadow-[0px_20px_50px_rgba(187,32,38,0.28)]
                  sm:w-[260px]
                  lg:shrink-0
                "
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span className="text-[14px] font-[600] tracking-[0.2px]">
                  Book Premium Consultation
                </span>

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </button>

              {/* SOCIAL ICONS */}
              <div className="flex items-center justify-center gap-[14px]">

                {/* FACEBOOK */}
                <a
                  href="#"
                  className="
                    group
                    flex
                    h-[42px]
                    w-[42px]
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#EAEAEA]
                    bg-white
                    text-[#111111]
                    transition-all
                    duration-300
                    hover:-translate-y-[3px]
                    hover:border-[#BB2026]
                    hover:bg-[#BB2026]
                    hover:text-white
                    hover:shadow-[0px_12px_30px_rgba(187,32,38,0.16)]
                  "
                >
                  <FaFacebookF size={15} />
                </a>

                {/* LINKEDIN */}
                <a
                  href="#"
                  className="
                    group
                    flex
                    h-[42px]
                    w-[42px]
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#EAEAEA]
                    bg-white
                    text-[#111111]
                    transition-all
                    duration-300
                    hover:-translate-y-[3px]
                    hover:border-[#BB2026]
                    hover:bg-[#BB2026]
                    hover:text-white
                    hover:shadow-[0px_12px_30px_rgba(187,32,38,0.16)]
                  "
                >
                  <FaLinkedinIn size={15} />
                </a>

                {/* INSTAGRAM */}
                <a
                  href="#"
                  className="
                    group
                    flex
                    h-[42px]
                    w-[42px]
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#EAEAEA]
                    bg-white
                    text-[#111111]
                    transition-all
                    duration-300
                    hover:-translate-y-[3px]
                    hover:border-[#BB2026]
                    hover:bg-[#BB2026]
                    hover:text-white
                    hover:shadow-[0px_12px_30px_rgba(187,32,38,0.16)]
                  "
                >
                  <FaInstagram size={15} />
                </a>

                {/* X */}
                <a
                  href="#"
                  className="
                    group
                    flex
                    h-[42px]
                    w-[42px]
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#EAEAEA]
                    bg-white
                    text-[#111111]
                    transition-all
                    duration-300
                    hover:-translate-y-[3px]
                    hover:border-[#BB2026]
                    hover:bg-[#BB2026]
                    hover:text-white
                    hover:shadow-[0px_12px_30px_rgba(187,32,38,0.16)]
                  "
                >
                  <FaXTwitter size={14} />
                </a>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className="
              group
              relative
              w-full
              max-w-[380px]
              overflow-hidden
              rounded-[28px]
              sm:h-[400px]
              lg:h-[460px]
              lg:w-[420px]
              shrink-0
            "
          >

            {/* IMAGE GLOW */}
            <div className="absolute inset-0 z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.12),transparent_40%)] opacity-80" />

            <img
              src={krishnaimage}
              alt="Growth Partner"
              className="
                h-full
                w-full
                rounded-[28px]
                object-cover
                transition-all
                duration-700
                group-hover:scale-[1.05]
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowthPartner;