import React from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const HeroConsultationSection = () => {
  return (
    <section className="relative overflow-hidden bg-white py-[70px] md:py-[90px]">
      
      {/* PREMIUM BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(187,32,38,0.04),transparent_40%)]" />

      {/* GLOW EFFECTS */}
      <div className="absolute right-[-120px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#BB2026]/10 blur-[120px]" />

      <div className="absolute bottom-[-100px] left-[-100px] h-[320px] w-[320px] rounded-full bg-[#BB2026]/5 blur-[100px]" />

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-[50px] px-[20px] md:px-[28px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-[72px] lg:px-[40px]">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center text-center lg:text-left">

          {/* TOP LABEL */}
          <span
            className="mb-[18px] w-fit self-center text-[15px] font-[600] tracking-[0.2px] text-[#BB2026] md:text-[18px] lg:self-start"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Top Digital Marketing Consultant in India
          </span>

          {/* HERO HEADING */}
          <h1
            className="mb-[26px] max-w-[650px] self-center text-[36px] font-[700] leading-[0.98] tracking-[-0.04em] text-[#1B1B1B] sm:text-[46px] md:text-[62px] lg:self-start lg:text-[56px]"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Hello, I&apos;m Krishna Mishra.
            <br />

            <span className="text-[#BB2026]">
              Digital Marketing Expert
            </span>
          </h1>

          {/* SUBTEXT */}
          <p
            className="mb-[38px] max-w-[570px] self-center text-[16px] font-[400] leading-[30px] text-[#1B1B1B]/60 md:text-[18px] lg:self-start"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Generate the{" "}
            <span className="italic text-[#BB2026]">
              10X
            </span>{" "}
            growth and help companies maximize profitability by leveraging the best digital marketing & SEO strategies.
          </p>

          {/* CTA BUTTON */}
          <button
            className="group flex h-[58px] w-fit items-center gap-[10px] self-center rounded-full bg-[#BB2026] px-[28px] text-white shadow-[0px_12px_35px_rgba(187,32,38,0.18)] transition-all duration-300 hover:-translate-y-[3px] hover:bg-[#A81C21] hover:shadow-[0px_20px_50px_rgba(187,32,38,0.28)] lg:self-start"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <span className="text-[15px] font-[600] tracking-[0.2px]">
              Book Premium Consultancy
            </span>

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
            />
          </button>
        </div>

        {/* RIGHT FORM CARD */}
        <div className="relative mx-auto w-full max-w-[450px] overflow-hidden rounded-[32px] bg-[#BB2026] p-[24px] backdrop-blur-xl sm:p-[30px] md:p-[38px]">

          {/* PREMIUM GLOWS */}
          <div className="absolute right-[-100px] top-[-100px] h-[240px] w-[240px] rounded-full bg-white/10 blur-[110px]" />

          <div className="absolute bottom-[-120px] left-[-80px] h-[240px] w-[240px] rounded-full bg-white/5 blur-[120px]" />

          <div className="relative z-10 flex flex-col gap-[22px]">

            {/* FORM TITLE */}
            <h2
              className="mb-[4px] text-center text-[24px] font-[700] leading-[1] tracking-[-0.03em] text-white md:text-[32px]"
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Request a Consultation
            </h2>

            {/* FULL NAME */}
            <div className="flex flex-col gap-[10px]">

              <label
                className="text-[15px] font-[500] text-white md:text-[16px]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Full Name
              </label>

              <input
                type="text"
                placeholder="Tell us your name"
                className="h-[58px] rounded-full border border-white/20 bg-white/[0.03] px-[24px] text-[15px] text-white outline-none backdrop-blur-md transition-all duration-300 placeholder:text-white/55 focus:border-white focus:bg-white/[0.06]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              />
            </div>

            {/* MOBILE NUMBER */}
            <div className="flex flex-col gap-[10px]">

              <label
                className="text-[15px] font-[500] text-white md:text-[16px]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Mobile Number
              </label>

              <div className="flex overflow-hidden rounded-full border border-white/20 bg-white/[0.03] backdrop-blur-md transition-all duration-300 focus-within:border-white max-[420px]:flex-col max-[420px]:rounded-[26px]">

                {/* COUNTRY SELECT */}
                <div className="relative min-w-[95px] border-r border-white/10 max-[420px]:border-b max-[420px]:border-r-0">

                  <select
                    className="h-[58px] w-full cursor-pointer appearance-none bg-transparent px-[18px] text-[15px] text-white outline-none"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    <option className="text-black">
                      IND
                    </option>

                    <option className="text-black">
                      USA
                    </option>

                    <option className="text-black">
                      UAE
                    </option>
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 text-white"
                  />
                </div>

                {/* PHONE INPUT */}
                <input
                  type="tel"
                  placeholder="Number goes here"
                  className="h-[58px] flex-1 bg-transparent px-[24px] text-[15px] text-white outline-none placeholder:text-white/55"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-[10px]">

              <label
                className="text-[15px] font-[500] text-white md:text-[16px]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Email
              </label>

              <input
                type="email"
                placeholder="Tell us your email"
                className="h-[58px] rounded-full border border-white/20 bg-white/[0.03] px-[24px] text-[15px] text-white outline-none backdrop-blur-md transition-all duration-300 placeholder:text-white/55 focus:border-white focus:bg-white/[0.06]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              />
            </div>

            {/* CHECKBOX */}
            <label className="mt-[2px] flex cursor-pointer items-start gap-[12px] select-none sm:items-center">

              <div className="relative mt-[2px] flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-white sm:mt-0">

                <input
                  type="checkbox"
                  defaultChecked
                  className="peer absolute h-full w-full cursor-pointer opacity-0"
                />

                <svg
                  className="hidden h-[12px] w-[12px] text-[#BB2026] peer-checked:block"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={4}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <p
                className="text-[13px] font-[500] leading-[1.5] text-white/90 md:text-[14px]"
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                I agree to be contacted via call or WhatsApp.
              </p>
            </label>

            {/* SUBMIT BUTTON */}
            <button
              className="group mt-[6px] flex h-[58px] w-full items-center justify-center gap-[12px] self-center rounded-full bg-white px-[24px] transition-all duration-300 hover:-translate-y-[2px] hover:bg-[#F5F5F5] hover:shadow-[0px_12px_30px_rgba(0,0,0,0.14)]"
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <span className="text-[15px] font-[700] tracking-[0.2px] text-[#1B1B1B]">
                Click to Begin
              </span>

              <ArrowUpRight
                size={18}
                className="text-[#1B1B1B] transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroConsultationSection;