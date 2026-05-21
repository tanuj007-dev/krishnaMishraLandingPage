// File: MediaMentions.jsx

import React from "react";
import logo1 from "../assets/1i.png";
import logo2 from "../assets/2i.png";
import logo3 from "../assets/3i.png";
import logo4 from "../assets/4i.png";
import logo5 from "../assets/5i.png";
import logo6 from "../assets/6i.png";
import logo7 from "../assets/7i.png";
import logo8 from "../assets/8i.png";

const logos = [
  {
    name: "Corporate Connect",
    image: logo1,
  },
  {
    name: "INC91",
    image: logo2,
  },
  {
    name: "Hello Entrepreneurs",
    image: logo3,
  },
  {
    name: "Satta Express",
    image: logo4,
  },
  {
    name: "Loktej",
    image: logo5,
  },
  {
    name: "up18 news",
    image: logo6,
  },
  {
    name: "WalkEducate",
    image: logo7,
  },
  {
    name: "Medium",
    image: logo8,
  },
];

const MediaMentions = () => {
  return (
    <section className="w-full overflow-hidden border border-[#E7E7E7] bg-white py-10 md:py-14">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-5">
        
        {/* Heading */}
        <h2
          className="
            text-center
            text-black
            font-semibold
            tracking-[0]
            leading-[1.2]
            text-[28px]
            sm:text-[34px]
            md:text-[44px]
            xl:text-[50px]
            mb-4
          "
          style={{
            fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
          }}
        >
          Media Mentions
        </h2>

        {/* Subtitle */}
        <p
          className="
            max-w-[920px]
            text-center
            text-black/50
            font-medium
            leading-[1.4]
            tracking-[0]
            text-[16px]
            sm:text-[18px]
            md:text-[20px]
            xl:text-[18px]
            mb-7
            md:mb-10
          "
          style={{
            fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
          }}
        >
          Showcasing recognition, features, and professional industry presence.
        </p>

        {/* Logos Grid */}
        <div
          className="
            grid
            w-full
            max-w-[1109px]
            grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-4
            sm:gap-5
          "
        >
          {logos.map((logo, index) => (
            <div
              key={index}
              className="
                group
                flex
                h-[84px]
                w-full
                cursor-pointer
                items-center
                justify-center
                rounded-[20px]
                border
                border-[#E7E7E7]
                bg-white
                p-4
                transition-all
                duration-300
                ease-in-out
                hover:-translate-y-1
                hover:border-[#D8D8D8]
                hover:shadow-[0px_10px_30px_rgba(0,0,0,0.08)]
                sm:h-[92px]
                lg:h-[108px]
              "
            >
              <img
                src={logo.image}
                alt={logo.name}
                className="
                  max-h-[36px]
                  sm:max-h-[42px]
                  max-w-[85%]
                  sm:max-w-[185px]
                  object-contain
                  transition-transform
                  duration-300
                  group-hover:scale-[1.03]
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaMentions;