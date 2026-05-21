// File: QuickAnswers.jsx

import React, { useState } from "react";
import {
  Plus,
  Minus,
  MessageCircleMore,
  ArrowUpRight,
} from "lucide-react";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "I provide digital marketing consultancy, SEO strategy, online reputation management, content guidance, and marketing mentorship.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Most businesses begin noticing measurable improvements within a few months depending on the competition and strategy.",
  },
  {
    question: "Do you provide one-to-one mentoring?",
    answer:
      "Yes, I offer personalized mentoring sessions focused on SEO, branding, and digital growth strategies.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Absolutely. I work with startups, personal brands, and growing businesses looking to scale online.",
  },
  {
    question: "What is your pricing model?",
    answer:
      "Pricing depends on project scope. Both project-based and monthly retainer options are available.",
  },
];

const QuickAnswers = () => {
  const [activeIndex, setActiveIndex] = useState(null);

 const toggleFAQ = (index) => {
  setActiveIndex((prev) =>
    prev === index ? null : index
  );
};

  return (
    <section className="relative w-full overflow-hidden bg-[#F9F9F9] py-10 md:py-12">

      {/* Left Fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-[80px] bg-gradient-to-r from-white via-white/80 to-transparent" />

      {/* Right Fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-[80px] bg-gradient-to-l from-white via-white/80 to-transparent" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="flex flex-col items-center justify-center mb-8 text-center">

          <h2 className="text-[26px] md:text-[40px] font-bold tracking-tight text-black mb-2 leading-[1.1]">
            Quick Answers
          </h2>

          <p className="text-[14px] md:text-[16px] text-black/45 font-medium leading-relaxed">
            Helpful answers to common marketing and SEO questions.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5 items-start">

          {/* FAQ */}
          <div className="space-y-3">

            {faqs.map((faq, index) => {
              const isActive =
                activeIndex === index;

              return (
                <div
                  key={index}
                  className={`group bg-white rounded-[20px] border transition-all duration-300 ${
                    isActive
                      ? "border-black/5 shadow-sm"
                      : "border-black/5 hover:border-black/15"
                  }`}
                >

                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left p-5 md:p-6 outline-none"
                  >

                    <div className="flex items-center justify-between gap-4">

                      <h3
                        className={`text-[17px] md:text-[20px] font-semibold leading-[1.3] transition-colors duration-300 ${
                          isActive
                            ? "text-black"
                            : "text-black/80"
                        }`}
                      >
                        {faq.question}
                      </h3>

                      <div className="bg-[#F3F3F3] rounded-full p-1 group-hover:bg-black/5 transition-colors shrink-0">

                        {isActive ? (
                          <Minus
                            size={20}
                            strokeWidth={1.8}
                          />
                        ) : (
                          <Plus
                            size={20}
                            strokeWidth={1.8}
                          />
                        )}
                      </div>
                    </div>

                    {/* Answer */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100 pt-4"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >

                      <div className="overflow-hidden">

                        <p className="text-[13px] md:text-[15px] text-black/65 leading-relaxed max-w-[92%]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="bg-[#BB2026] rounded-[26px] p-6 flex flex-col items-center text-center text-white min-h-[380px] relative overflow-hidden group">

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none" />

            {/* Icon */}
            <div className="relative z-10 w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-7 border border-white/10">

              <MessageCircleMore
                size={34}
                strokeWidth={1.5}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 flex-1">

              <h3 className="text-[22px] font-semibold mb-4 leading-tight">
                Do you have more questions?
              </h3>

              <div className="space-y-3 text-white/90 text-[15px] leading-relaxed font-light">

                <p>
                  Need help with SEO or digital
                  marketing strategy?
                </p>

                <p>
                  Let's create a clear plan that
                  helps you attract better leads.
                </p>
              </div>
            </div>

            {/* Button */}
            <button className="relative z-10 w-full mt-6 bg-white text-black py-3.5 px-5 rounded-full font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-lg">

              Send a Direct Message

              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickAnswers;