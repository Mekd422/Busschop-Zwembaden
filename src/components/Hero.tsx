"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-brand-dark">
      {/* Background Image with Parallax effect */}
      <div
        className="absolute inset-0 z-0 scale-105"
        style={{
          backgroundImage: "url('/images/hero_pool.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 45%",
          transform: `translateY(${scrollY * 0.15}px)`,
          transition: "transform 0.1s ease-out",
        }}
      />

      {/* Dark Overlay for Typography contrast */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-dark/90 via-brand-dark/45 to-brand-dark/30" />

      {/* Architectural grid overlay lines (subtle detail, inspired by pinterest references) */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden md:block">
        <div className="max-w-7xl mx-auto h-full w-full px-12 border-x border-white/5 flex justify-between">
          <div className="w-px h-full bg-white/5" />
          <div className="w-px h-full bg-white/5" />
          <div className="w-px h-full bg-white/5" />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 text-center text-white mt-12">
        <div className="inline-flex items-center gap-3 mb-6 animate-fade-in">
          <span className="h-px w-8 bg-brand-accent" />
          <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-brand-accent font-semibold">
            Busschop Zwembaden
          </span>
          <span className="h-px w-8 bg-brand-accent" />
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-serif-editorial tracking-tight leading-[1.05] mb-8 select-none">
          Thuis in <br className="sm:hidden" />
          <span className="italic font-normal text-brand-accent">exclusief</span> zwemplezier
        </h1>

        <p className="max-w-xl mx-auto text-sm md:text-base text-white/80 font-light tracking-wide leading-relaxed mb-10 md:mb-12">
          Wij ontwerpen, bouwen en renoveren zwembaden waarin architectuur, geavanceerde techniek en puur vakmanschap naadloos samenkomen.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#diensten"
            className="w-full sm:w-auto bg-brand-teal hover:bg-brand-teal-light text-white text-[11px] uppercase tracking-[0.2em] font-semibold px-8 py-4.5 border border-brand-teal transition-all duration-300 shadow-lg"
          >
            Ontdek onze services
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white text-[11px] uppercase tracking-[0.2em] font-semibold px-8 py-4.5 border border-white/20 hover:border-white transition-all duration-300"
          >
            Vrijblijvend gesprek
          </a>
        </div>
      </div>

      {/* Floating coordinates badge (architectural visual cue) */}
      <div className="absolute bottom-8 right-12 z-20 hidden xl:flex flex-col items-end text-white/40 text-[9px] font-mono tracking-widest">
        <span>PROJECT N° 2812</span>
        <span>LAT. 51.0967° N / LON. 3.4475° E</span>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/50 tracking-[0.25em] uppercase font-light">
          Scroll down
        </span>
        <div className="h-10 w-px bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-accent animate-[bounce_2s_infinite]" />
        </div>
      </div>
    </section>
  );
}
