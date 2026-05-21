import React, { useState, useEffect } from "react";

import {
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import logo from "../assets/krishnalogo.png";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);

  const [isScrolled, setIsScrolled] =
    useState(false);

  /* SCROLL EFFECT */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  /* NAV ITEMS */
  const navItems = [
    {
      name: "About",
      path: "/about",
      dropdown: false,
    },

    {
      name: "Clients",
      path: "/clients",
      dropdown: false,
    },

    {
      name: "Services",
      path: "/services",
      dropdown: true,
    },

    {
      name: "Consultancy",
      path: "/consultancy",
      dropdown: true,
    },

    {
      name: "Company",
      path: "/company",
      dropdown: true,
    },

    {
      name: "Training",
      path: "/training",
      dropdown: true,
    },
  ];

  return (
    <header
      className={`
        sticky
        top-0
        z-[999]
        w-full
        bg-white/95
        backdrop-blur-md
        transition-all
        duration-300
        ease-in-out
        ${
          isScrolled
            ? "border-b border-gray-100/80 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
            : "border-b border-[#F1F1F1]"
        }
      `}
    >
      {/* MAIN NAV */}
      <div
        className="
          mx-auto
          flex
          h-[80px]
          max-w-[1440px]
          items-center
          justify-between
          px-6
          md:px-10
          lg:px-12
        "
      >
        {/* LOGO */}
        <a
          href="/"
          className="
            flex
            flex-shrink-0
            items-center
            transition-transform
            duration-300
            active:scale-95
          "
        >
          <img
            src={logo}
            alt="Krishna Mishra"
            className="
              h-[46px]
              w-auto
              cursor-pointer
              object-contain
            "
          />
        </a>

        {/* DESKTOP NAV */}
        <nav
          className="
            hidden
            items-center
            gap-8
            lg:flex
            xl:gap-10
          "
        >
          {navItems.map((item, index) => (
            <div
              key={index}
              className="
                group
                relative
                py-2
              "
            >
              {/* NAV LINK */}
              <a
                href={item.path}
                className="
                  relative
                  flex
                  items-center
                  text-[15px]
                  font-medium
                  tracking-wide
                  text-[#2D2D2D]
                  transition-all
                  duration-300
                  ease-out
                  hover:text-[#C91D25]

                  after:absolute
                  after:bottom-[-4px]
                  after:left-0
                  after:h-[2px]
                  after:w-0
                  after:bg-[#C91D25]
                  after:transition-all
                  after:duration-300

                  group-hover:after:w-full
                "
                style={{
                  fontFamily:
                    "'Neue Haas Grotesk Display Pro', sans-serif",
                }}
              >
                {item.name}

                {item.dropdown && (
                  <ChevronDown
                    size={14}
                    strokeWidth={2.5}
                    className="
                      ml-1
                      text-gray-400
                      transition-transform
                      duration-300
                      ease-out
                      group-hover:rotate-180
                      group-hover:text-[#C91D25]
                    "
                  />
                )}
              </a>

              {/* DROPDOWN */}
              {item.dropdown && (
                <div
                  className="
                    invisible
                    absolute
                    left-1/2
                    top-[100%]
                    z-50
                    min-w-[240px]
                    -translate-x-1/2
                    translate-y-2
                    pt-3
                    opacity-0
                    transition-all
                    duration-300
                    ease-out

                    group-hover:visible
                    group-hover:translate-y-0
                    group-hover:opacity-100
                  "
                >
                  <div
                    className="
                      overflow-hidden
                      rounded-2xl
                      border
                      border-black/[0.04]
                      bg-white/98
                      p-2
                      shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                      backdrop-blur-xl
                    "
                  >
                    <a
                      href="#"
                      className="
                        block
                        rounded-xl
                        px-4
                        py-3
                        text-[14.5px]
                        font-medium
                        text-[#2D2D2D]
                        transition-all
                        duration-200
                        hover:bg-[#F8F8F8]
                        hover:pl-5
                        hover:text-[#C91D25]
                      "
                    >
                      Strategy & Planning
                    </a>

                    <a
                      href="#"
                      className="
                        block
                        rounded-xl
                        px-4
                        py-3
                        text-[14.5px]
                        font-medium
                        text-[#2D2D2D]
                        transition-all
                        duration-200
                        hover:bg-[#F8F8F8]
                        hover:pl-5
                        hover:text-[#C91D25]
                      "
                    >
                      Digital Transformation
                    </a>

                    <a
                      href="#"
                      className="
                        block
                        rounded-xl
                        px-4
                        py-3
                        text-[14.5px]
                        font-medium
                        text-[#2D2D2D]
                        transition-all
                        duration-200
                        hover:bg-[#F8F8F8]
                        hover:pl-5
                        hover:text-[#C91D25]
                      "
                    >
                      SEO Auditing
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CONTACT BUTTON */}
        <div
          className="
            hidden
            items-center
            lg:flex
          "
        >
          <a
            href="/contact"
            className="
              rounded-full
              bg-gradient-to-r
              from-[#C91D25]
              to-[#E02830]
              px-7
              py-[11px]
              text-[14.5px]
              font-semibold
              text-white
              shadow-[0_4px_15px_rgba(201,29,37,0.15)]
              transition-all
              duration-300
              ease-out
              hover:-translate-y-[2px]
              hover:brightness-110
              hover:shadow-[0_10px_25px_rgba(201,29,37,0.3)]
              active:translate-y-0
            "
            style={{
              fontFamily:
                "'Neue Haas Grotesk Display Pro', sans-serif",
            }}
          >
            Contact
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() =>
            setIsMobileMenuOpen(
              !isMobileMenuOpen
            )
          }
          className="
            flex
            items-center
            justify-center
            rounded-xl
            p-2
            text-[#2D2D2D]
            transition-all
            duration-200
            hover:bg-gray-50
            active:scale-90
            lg:hidden
          "
        >
          {isMobileMenuOpen ? (
            <X
              size={26}
              strokeWidth={2.2}
            />
          ) : (
            <Menu
              size={26}
              strokeWidth={2.2}
            />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          absolute
          left-0
          w-full
          overflow-hidden
          border-b
          border-gray-100
          bg-white
          shadow-[0_15px_30px_rgba(0,0,0,0.05)]
          transition-all
          duration-300
          ease-in-out
          lg:hidden

          ${
            isMobileMenuOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div
          className="
            flex
            flex-col
            gap-1
            p-6
          "
        >
          {navItems.map((item, index) => (
            <div
              key={index}
              className="
                border-b
                border-gray-50
                pb-2
                last:border-none
              "
            >
              <a
                href={item.path}
                className="
                  flex
                  items-center
                  justify-between
                  py-2
                  text-[16px]
                  font-medium
                  text-[#2D2D2D]
                  transition-colors
                  hover:text-[#C91D25]
                "
                style={{
                  fontFamily:
                    "'Neue Haas Grotesk Display Pro', sans-serif",
                }}
              >
                <span>{item.name}</span>

                {item.dropdown && (
                  <ChevronDown
                    size={18}
                    className="text-gray-400"
                  />
                )}
              </a>
            </div>
          ))}

          {/* MOBILE CTA */}
          <a
            href="/contact"
            className="
              mt-4
              w-full
              rounded-full
              bg-gradient-to-r
              from-[#C91D25]
              to-[#E02830]
              py-3
              text-center
              text-[15px]
              font-semibold
              text-white
              shadow-md
              transition-transform
              active:scale-[0.98]
            "
            style={{
              fontFamily:
                "'Neue Haas Grotesk Display Pro', sans-serif",
            }}
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;