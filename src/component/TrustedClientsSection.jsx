// TrustedClientsSection.jsx

import React, { useState } from "react";

import {
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";

const clients = [
  {
    name: "BYJU'S",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients1.png",
  },

  {
    name: "Dawa Dost",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients2.png",
  },

  {
    name: "Times Prime",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients3.png",
  },

  {
    name: "Marvel Tea",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients4.png",
  },

  {
    name: "Extra Marks",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients5.png",
  },

  {
    name: "AEC",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients6.png",
  },

  {
    name: "KIIT",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients7.png",
  },

  {
    name: "Bajaj Finserv",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients8.png",
  },

  {
    name: "Vahdam",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients9.png",
  },

  {
    name: "Juvena",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients10.webp",
  },

  {
    name: "TFM",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients11.png",
  },

  {
    name: "ABCOM",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients12.png",
  },

  {
    name: "Client 13",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients13.png",
  },

  {
    name: "Client 14",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients14.jpg",
  },

  {
    name: "Client 15",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients15.png",
  },

  {
    name: "Client 16",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients16.png",
  },

  {
    name: "Client 17",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients17.webp",
  },

  {
    name: "Client 18",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients18.png",
  },

  {
    name: "Client 19",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients19.svg",
  },

  {
    name: "Client 20",
    logo:
      "https://krishnanmishra.com/images/clients/our-clients20.png",
  },
];

const TrustedClientsSection = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleClients = showAll
    ? clients
    : clients.slice(0, 12);

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-[72px]
        md:py-[90px]
      "
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute left-[-120px] top-[40px] h-[320px] w-[320px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      <div className="absolute right-[-120px] bottom-[-60px] h-[280px] w-[280px] rounded-full bg-[#BB2026]/5 blur-[120px]" />

      {/* DOT PATTERN */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.025]
          bg-[radial-gradient(#000_1px,transparent_1px)]
          [background-size:22px_22px]
        "
      />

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
          initial={{ opacity: 0, y: 35 }}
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
              gap-[8px]
              rounded-full
              border
              border-[#F3D8D9]
              bg-[#FFF6F6]
              px-[16px]
              py-[8px]
            "
          >
            <ShieldCheck
              size={16}
              className="text-[#BB2026]"
            />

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
              OUR PARTNERS
            </span>
          </div>

          {/* HEADING */}
          <h2
            className="
              mt-[22px]
              text-[34px]
              font-[600]
              leading-[1.05]
              tracking-[-0.04em]
              text-[#111111]
              sm:text-[42px]
              md:text-[48px]
              lg:text-[50px]
            "
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Clients Who Trust Us
          </h2>

          {/* SUBTITLE */}
          <p
            className="
              mx-auto
              mt-[22px]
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
            Businesses, startups, and enterprise brands trust
            our agency for SEO, branding, performance marketing,
            and scalable digital growth strategies that deliver
            measurable results.
          </p>
        </motion.div>

        {/* DIVIDER */}
        <div
          className="
            mx-auto
            mt-[52px]
            h-[1px]
            w-full
            bg-gradient-to-r
            from-transparent
            via-[#F1D2D3]
            to-transparent
          "
        />

        {/* CLIENT GRID */}
        <div
          className="
            mt-[52px]
            grid
            grid-cols-2
            gap-[18px]
            md:grid-cols-3
            xl:grid-cols-4
          "
        >
          {visibleClients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              className="
                group
                relative
                overflow-hidden
                rounded-[24px]
                border
                border-[#F1E5E5]
                bg-white
                h-[145px]
                flex
                items-center
                justify-center
                shadow-[0px_10px_30px_rgba(0,0,0,0.03)]
                transition-all
                duration-300
                hover:-translate-y-[4px]
                hover:border-[#E9C6C7]
                hover:shadow-[0px_18px_45px_rgba(187,32,38,0.08)]
              "
            >
              {/* HOVER BG */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  bg-gradient-to-br
                  from-[#FFF7F7]
                  via-white
                  to-[#FFF0F0]
                  transition-opacity
                  duration-300
                  group-hover:opacity-100
                "
              />

              {/* GLOW */}
              <div
                className="
                  absolute
                  -right-[60px]
                  -top-[60px]
                  h-[140px]
                  w-[140px]
                  rounded-full
                  bg-[#BB2026]/5
                  blur-[50px]
                  opacity-0
                  transition-opacity
                  duration-300
                  group-hover:opacity-100
                "
              />

              {/* LOGO */}
              <img
                src={client.logo}
                alt={client.name}
                className="
                  relative
                  z-10
                  h-[52px]
                  w-auto
                  object-contain
                  transition-all
                  duration-300
                  group-hover:scale-[1.06]
                  md:h-[60px]
                "
              />
            </motion.div>
          ))}
        </div>

        {/* SEE MORE BUTTON */}
        <div className="mt-[56px] flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="
              group
              flex
              h-[54px]
              items-center
              justify-center
              gap-[10px]
              rounded-full
              bg-[#BB2026]
              px-[28px]
              text-white
              shadow-[0px_15px_40px_rgba(187,32,38,0.16)]
              transition-all
              duration-300
              hover:-translate-y-[3px]
              hover:bg-[#A81C21]
              hover:shadow-[0px_20px_50px_rgba(187,32,38,0.24)]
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
              {showAll ? "Show Less" : "See More"}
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
    </section>
  );
};

export default TrustedClientsSection;