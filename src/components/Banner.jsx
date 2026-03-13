import React from "react";
import { HiArrowDown } from "react-icons/hi";
import banner from "../assets/banner.jpeg";

const Banner = () => {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-slate-900"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Overlay - professional gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/75 to-slate-900/95" />
      {/* Subtle grid pattern for depth */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-16 text-center">
        <p className="text-[#4ade80]/90 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-6">
          Campus Navigation Made Simple
        </p>
        <h1 className="font-hegarty font-medium uppercase tracking-[0.15em] text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight drop-shadow-2xl">
          Blossom
        </h1>
        <p className="mt-4 font-roboto text-white/95 text-lg sm:text-xl md:text-2xl tracking-wide font-medium">
          Arts and Science College
        </p>
        <p className="mt-6 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Find classrooms, exam halls, and event venues in seconds. ClassFinder helps students and faculty navigate campus with confidence.
        </p>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center">
          <div className="flex flex-col items-center gap-2 text-slate-400 animate-bounce">
            <span className="text-[10px] uppercase tracking-widest font-medium">Explore</span>
            <HiArrowDown className="text-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
