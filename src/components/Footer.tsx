"use client";

import React from "react";
import Logo from "./Logo";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark text-white/50 py-16 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-16">
          
          {/* Logo & Pitch column */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <Logo light={true} className="items-start" />
            <p className="text-xs text-white/40 max-w-sm font-light leading-relaxed mt-4">
              Exclusieve zwembaden en zwembadrenovaties ontworpen en gebouwd met oog voor detail, pure esthetiek en hoogwaardig vakmanschap.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] text-white tracking-[0.25em] uppercase font-bold mb-6">Expertise</h4>
            <ul className="space-y-3 text-xs font-light">
              <li>
                <a href="#diensten" className="hover:text-white transition-colors duration-300">
                  Nieuwbouw zwembaden
                </a>
              </li>
              <li>
                <a href="#diensten" className="hover:text-white transition-colors duration-300">
                  Zwembadrenovatie
                </a>
              </li>
              <li>
                <a href="#diensten" className="hover:text-white transition-colors duration-300">
                  Zwembadtechnieken
                </a>
              </li>
              <li>
                <a href="#diensten" className="hover:text-white transition-colors duration-300">
                  Zwembadfolies op maat
                </a>
              </li>
            </ul>
          </div>

          {/* Company Details Column */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div>
              <h4 className="text-[10px] text-white tracking-[0.25em] uppercase font-bold mb-6">Informatie</h4>
              <p className="text-xs font-light leading-relaxed mb-4">
                Busschop Zwembaden<br />
                Sint-Gerolflaan 14<br />
                9880 Aalter, België
              </p>
              <p className="text-xs font-light">
                BTW BE 0772.794.347
              </p>
            </div>

            {/* Social handles */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.facebook.com/Busschop-Zwembaden-281245242279147"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-white/10 hover:border-white text-white/60 hover:text-white transition-all duration-300"
                aria-label="Volg ons op Facebook"
              >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Base */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] tracking-wider uppercase font-mono text-white/30">
          <div>
            <span>© {new Date().getFullYear()} Busschop Zwembaden. Alle rechten voorbehouden.</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-white transition-colors duration-300">
              Privacybeleid
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Cookiebeleid
            </a>
            <span>•</span>
            <span className="text-white/40">
              Website door <a href="https://www.kiladera-productions.be/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Kiladera Productions</a>
            </span>
          </div>

          {/* Scroll back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300 focus:outline-none cursor-pointer"
            aria-label="Scroll naar boven"
          >
            <span>Top</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
