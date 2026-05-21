import React from "react";

const ClientsBanner = () => {
  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#EEE1CF]/90 backdrop-blur-[2px]" />

      {/* Soft Gradient Glow */}
      <div className="absolute top-[-80px] left-[-80px] h-52 w-52 rounded-full bg-white/30 blur-3xl" />
      <div className="absolute bottom-[-90px] right-[-90px] h-56 w-56 rounded-full bg-[#f7d7d9]/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center px-6 text-center">
        
        {/* Heading */}
        <h1 className="text-4xl font-black tracking-[-1px] text-black md:text-5xl">
          OUR CLIENTS
        </h1>

        {/* Breadcrumb */}
        <div className="mt-5 flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-black/50 md:text-base">
          <span className="cursor-pointer transition-all duration-300 hover:text-[#BB2026]">
            Home
          </span>

          <span className="text-[#BB2026]">/</span>

          <span className="text-[#BB2026]">
            Our Clients
          </span>
        </div>
      </div>
    </section>
  );
};

export default ClientsBanner;