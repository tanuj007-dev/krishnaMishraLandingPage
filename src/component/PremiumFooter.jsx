// PremiumFooter.jsx

import React from "react";
import { ArrowRight } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import logo from "../assets/krishnalogo.png";

const footerData = {
  popular: ["Home", "About", "Our Clients", "Contact Us", "Blog"],

  consultancy: [
    "Digital Marketing Consultant In India",
    "Consultant in Gurgaon",
    "Digital Marketing Consultant Delhi/NCR",
    "Best Digital Marketing Consultant Noida",
    "SEO Experts in Delhi",
    "Digital Marketing Consultant Delhi",
  ],

  services: [
    "Digital Marketing Strategy Services",
    "Website Audit Services",
    "Digital Footprint Research Services",
    "SEO & Local SEO Services",
    "Social Media Marketing Services",
    "Content Marketing Services",
    "Online Reputation Management",
    "Paid Services Google",
  ],
};

const FooterLink = ({ children }) => (
  <a
    href="/"
    className="
      text-[14px]
      leading-[24px]
      font-normal
      text-black/80
      transition-all
      duration-300
      hover:text-[#BB2026]
      w-fit
    "
  >
    {children}
  </a>
);

const PremiumFooter = () => {
  return (
    <footer className="w-full bg-white relative pt-12 pb-8 overflow-hidden font-sans">
      <div className="max-w-[1340px] mx-auto px-6 md:px-10 flex flex-col gap-10">
        
        {/* TOP GRID */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-[1.2fr_0.8fr_1.5fr_1.5fr_1.5fr]
            gap-8
            md:gap-10
            items-start
          "
        >
          {/* LOGO */}
          <div className="animate-[fadeUp_.8s_ease]">
            <a
              href="/krishnalogo.png"
              className="
                block
                w-[265px]
                transition-transform
                duration-300
                hover:scale-[1.01]
              "
            >
              <img
                src={logo}
                alt="Krishna Mishra"
                className="w-full h-auto object-contain"
              />
            </a>
          </div>

          {/* POPULAR */}
          <div className="animate-[fadeUp_.9s_ease]">
            <h4
              className="
                text-[16px]
                leading-[20px]
                font-bold
                text-black
                mb-[14px]
              "
            >
              Popular use cases
            </h4>

            <div className="flex flex-col gap-1.5">
              {footerData.popular.map((item, index) => (
                <FooterLink key={index}>{item}</FooterLink>
              ))}
            </div>
          </div>

          {/* CONSULTANCY */}
          <div className="animate-[fadeUp_1s_ease]">
            <h4
              className="
                text-[16px]
                leading-[20px]
                font-bold
                text-black
                mb-[14px]
              "
            >
              Consultancy
            </h4>

            <div className="flex flex-col gap-1.5">
              {footerData.consultancy.map((item, index) => (
                <FooterLink key={index}>{item}</FooterLink>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div className="animate-[fadeUp_1.1s_ease]">
            <h4
              className="
                text-[16px]
                leading-[20px]
                font-bold
                text-black
                mb-[14px]
              "
            >
              Our Services
            </h4>

            <div className="flex flex-col gap-1.5">
              {footerData.services.map((item, index) => (
                <FooterLink key={index}>{item}</FooterLink>
              ))}
            </div>
          </div>

          {/* NEWSLETTER */}
          <div
            className="
              animate-[fadeUp_1.2s_ease]
              sm:col-span-2
              lg:col-span-1
              flex
              flex-col
              gap-3
            "
          >
            <div>
              <h4 className="text-[16px] font-bold text-black leading-[20px]">
                Join our newsletter
              </h4>
              <p className="text-[14px] text-black/80 mt-1">
                Stay up to date on releases.
              </p>
            </div>

            {/* FORM */}
            <div className="flex items-center gap-3 mt-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  h-11
                  rounded-full
                  border
                  border-[#BB2026]/60
                  bg-transparent
                  px-5
                  text-[14px]
                  outline-none
                  placeholder:text-black/50
                  transition-all
                  duration-300
                  focus:border-[#BB2026]
                  focus:shadow-[0_0_0_3px_rgba(187,32,38,0.05)]
                "
              />

              <button
                className="
                  w-[64px]
                  h-11
                  shrink-0
                  rounded-full
                  bg-[#BB2026]
                  flex
                  items-center
                  justify-center
                  cursor-pointer
                  transition-all
                  duration-300
                  hover:bg-[#9E1B20]
                  active:scale-95
                "
              >
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>

            <p className="text-[13px] leading-[18px] text-black/80 mt-1">
              We care about your data in our privacy policy.
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full h-[1px] bg-[#BB2026]/50 mt-4 mb-2" />

        {/* BOTTOM FOOTER */}
        <div
          className="
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-6
            text-center
            md:text-left
          "
        >
          {/* COPYRIGHT */}
          <p
            className="
              max-w-[780px]
              text-[14px]
              leading-[22px]
              font-normal
              text-black/80
            "
          >
            Copyright © 2012-24. All Rights Reserved. | Proudly Managed &
            Developed By{" "}
            <span className="font-bold text-black">
              Krishna Mishra- Digital Marketing Consultant & SEO Expert In
              Noida, India
            </span>
          </p>

          {/* SOCIALS */}
          <div className="flex items-center gap-6">
            {[
              <FaFacebookF className="w-6 h-6" />,
              <FaLinkedinIn className="w-6 h-6" />,
              <FaInstagram className="w-6 h-6" />,
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6"
              >
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.639 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932Zm-1.291 19.493h2.039L6.486 3.24H4.298L17.61 20.646Z" />
              </svg>,
            ].map((icon, index) => (
              <a
                key={index}
                href="/"
                className="
                  text-black
                  transition-all
                  duration-300
                  hover:text-[#BB2026]
                  hover:-translate-y-0.5
                "
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* GLOBAL ANIMATION */}
      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }
      `}</style>
    </footer>
  );
};

export default PremiumFooter;