// File: GrowSmarterDigitalMarketing.jsx

import React from "react";
import {
  ArrowUpRight,
  LineChart,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Target specific audiences",
    description:
      "Connect with prospects searching specifically for your products or services using demographic and intent filters.",
  },
  {
    number: "02",
    title: "Track and measure performance",
    description:
      "Track every rupee spent with detailed reports on engagement, conversion rates, and exact ROI mapping.",
  },
  {
    number: "03",
    title: "Engage with customers directly",
    description:
      "Build trust through consistent messaging, high-quality content, and dominant search engine visibility.",
  },
  {
    number: "04",
    title: "Increase brand awareness",
    description:
      "Traditional ads are expensive and broad; digital ads are precise, scalable, and tailored to any budget.",
  },
  {
    number: "05",
    title: "Boost sales and conversions",
    description:
      "Your business stays active and accessible across time zones, ensuring growth never stops while you sleep.",
  },
];

const metrics = [
  {
    label: "Engagement Rate",
    value: "+84%",
    width: "84%",
  },
  {
    label: "Brand Awareness",
    value: "+62%",
    width: "62%",
  },
  {
    label: "Lead Conversion",
    value: "+38%",
    width: "38%",
  },
];

const stats = [
  {
    value: "12x",
    label: "AVG ROI",
  },
  {
    value: "4.2M",
    label: "REACH",
  },
  {
    value: "98%",
    label: "RETENTION",
  },
];

const GrowSmarterDigitalMarketing = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-6 md:py-8 lg:py-10">

      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center">

        {/* Heading */}
        <h2
          className="
            text-center
            font-semibold
            text-black
            leading-[1.1]
            text-[22px]
            md:text-[34px]
            lg:text-[50px]
          "
          style={{
            fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
          }}
        >
          Grow Smarter with Digital Marketing
        </h2>

        {/* Subtitle */}
        <p
          className="
            mt-2
            mb-5
            text-center
            font-medium
            leading-[1.35]
            text-black/50
            text-[13px]
            md:text-[15px]
            lg:text-[18px]
            md:mb-8
            lg:mb-10
          "
          style={{
            fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
          }}
        >
          Use data-driven strategies to attract, engage,
          and convert customers
        </p>

        {/* Main Grid */}
        <div
          className="
            grid
            w-full
            grid-cols-1
            gap-5
            lg:grid-cols-2
            items-start
          "
        >

          {/* Left Side */}
          <div className="flex w-full flex-col gap-3">

            {features.map((item) => (
              <div
                key={item.number}
                className="
                  flex
                  items-start
                  gap-3
                  rounded-[18px]
                  border
                  border-black/10
                  bg-white
                  p-3.5
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_8px_20px_rgba(0,0,0,0.04)]
                "
              >

                {/* Number Circle */}
                <div
                  className="
                    flex
                    h-10
                    min-h-[40px]
                    w-10
                    min-w-[40px]
                    items-center
                    justify-center
                    rounded-full
                    bg-[#BB2026]/10
                  "
                >
                  <span
                    className="
                      text-[16px]
                      font-semibold
                      leading-none
                      text-[#BB2026]
                    "
                    style={{
                      fontFamily:
                        '"Neue Haas Grotesk Display Pro", sans-serif',
                    }}
                  >
                    {item.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1">

                  <h3
                    className="
                      text-[16px]
                      font-semibold
                      leading-[1.25]
                      text-[#141313]
                      md:text-[18px]
                    "
                    style={{
                      fontFamily:
                        '"Neue Haas Grotesk Display Pro", sans-serif',
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      text-[12px]
                      font-medium
                      leading-relaxed
                      text-[#5F5E5E]
                      md:text-[18px]
                    "
                    style={{
                      fontFamily:
                        '"Neue Haas Grotesk Display Pro", sans-serif',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex w-full flex-col items-center lg:items-end">

            {/* Metrics Card */}
            <div
              className="
                relative
                flex
                w-full
                flex-col
                gap-4
                overflow-hidden
                rounded-[20px]
                bg-[#BB2026]
                p-4
                md:p-5
              "
            >

              {/* Decorative Icon */}
              <TrendingUp
                className="
                  absolute
                  right-4
                  top-4
                  h-[52px]
                  w-[52px]
                  text-white/10
                "
                strokeWidth={1.5}
              />

              {/* Header */}
              <div className="flex items-center gap-2 pr-8">

                <LineChart
                  size={18}
                  color="#FFFFFF"
                  strokeWidth={2}
                  className="shrink-0"
                />

                <h3
                  className="
                    text-[17px]
                    font-semibold
                    leading-[1.3]
                    text-white
                    md:text-[20px]
                  "
                  style={{
                    fontFamily:
                      '"Neue Haas Grotesk Display Pro", sans-serif',
                  }}
                >
                  Examining Digital Metrics
                </h3>
              </div>

              {/* Metrics */}
              <div className="flex flex-col gap-3">

                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col gap-1.5"
                  >

                    <div className="flex items-center justify-between">

                      <span
                        className="
                          text-[12px]
                          md:text-[14px]
                          font-medium
                          text-white
                        "
                        style={{
                          fontFamily:
                            '"Neue Haas Grotesk Display Pro", sans-serif',
                        }}
                      >
                        {metric.label}
                      </span>

                      <span
                        className="
                          text-[12px]
                          md:text-[14px]
                          font-semibold
                          text-white
                        "
                        style={{
                          fontFamily:
                            '"Neue Haas Grotesk Display Pro", sans-serif',
                        }}
                      >
                        {metric.value}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#E4E2E2]/20">

                      <div
                        className="h-full rounded-full bg-white"
                        style={{
                          width: metric.width,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-4">

                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="
                      flex
                      flex-col
                      items-center
                      justify-center
                      gap-1
                      rounded-lg
                      border
                      border-white/20
                      bg-black
                      p-2.5
                    "
                  >

                    <span
                      className="
                        text-center
                        text-[18px]
                        md:text-[24px]
                        font-semibold
                        leading-none
                        text-white
                      "
                      style={{
                        fontFamily:
                          '"Neue Haas Grotesk Display Pro", sans-serif',
                      }}
                    >
                      {stat.value}
                    </span>

                    <span
                      className="
                        text-center
                        text-[8px]
                        md:text-[10px]
                        font-medium
                        uppercase
                        tracking-[1px]
                        text-white/60
                      "
                      style={{
                        fontFamily:
                          '"Neue Haas Grotesk Display Pro", sans-serif',
                      }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <p
              className="
                mt-5
                w-full
                max-w-[580px]
                text-center
                lg:text-left
                text-[13px]
                font-normal
                leading-[1.5]
                text-black
                md:text-[15px]
                lg:text-[18px]
              "
              style={{
                fontFamily: '"Neue Haas Grotesk Display Pro", sans-serif',
              }}
            >
              A digital marketing strategy relies on data analysis.
              The following are examples of metrics that reveal how
              customers connect with brands and products.
            </p>

            {/* CTA */}
            <button
              className="
                mt-5
                inline-flex
                h-11
                w-fit
                items-center
                gap-2
                rounded-full
                bg-[#BB2026]
                px-5
                self-center
                lg:self-start
                transition-all
                duration-300
                hover:-translate-y-[2px]
                hover:bg-[#991B1F]
              "
            >

              <span
                className="
                  text-[14px]
                  font-medium
                  text-white
                "
                style={{
                  fontFamily:
                    '"Neue Haas Grotesk Display Pro", sans-serif',
                }}
              >
                Start Growth Today
              </span>

              <ArrowUpRight
                size={15}
                color="#FFFFFF"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrowSmarterDigitalMarketing;