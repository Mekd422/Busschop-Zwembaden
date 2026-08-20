import React from "react";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "", light = false }: LogoProps) {
  const colorClass = light ? "text-white" : "text-brand-dark";
  const accentColorClass = light ? "text-brand-accent" : "text-brand-accent";

  return (
    <div className={`flex flex-col items-center select-none font-sans ${className}`}>
      {/* Brand Name with Wave Symbol */}
      <div className={`flex items-center gap-1.5 font-light tracking-[0.2em] text-lg sm:text-xl md:text-2xl ${colorClass}`}>
        <span>B</span>
        <span>U</span>
        <span>S</span>
        <span>S</span>
        <span>C</span>
        <span>H</span>
        {/* Wave Symbol representing the letter O */}
        <span className="inline-flex items-center justify-center -mx-0.5 md:-mx-1">
          <svg
            viewBox="0 0 100 50"
            className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 fill-current"
          >
            {/* The bowl curve with a slight wave crest on top-right */}
            <path d="M 5,15 C 8,30 25,48 50,48 C 75,48 92,30 95,15 C 80,21 70,23 60,20 C 50,17 40,14 25,18 C 15,20 10,18 5,15 Z" />
          </svg>
        </span>
        <span>P</span>
      </div>
      
      {/* Sub-label ZWEMBADEN */}
      <div className={`text-[0.55rem] sm:text-[0.62rem] md:text-[0.68rem] font-medium tracking-[0.6em] -mr-[0.6em] mt-1 sm:mt-1.5 uppercase ${accentColorClass}`}>
        Zwembaden
      </div>
    </div>
  );
}
