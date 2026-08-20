"use client";

import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import { Phone, ArrowRight, Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-header py-3 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 group">
            <Logo className="transition-transform duration-500 group-hover:scale-[1.02]" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            <a
              href="#diensten"
              className="text-xs uppercase tracking-widest text-brand-dark/70 hover:text-brand-dark transition-colors duration-300 font-medium"
            >
              Expertise
            </a>
            <a
              href="#vakmanschap"
              className="text-xs uppercase tracking-widest text-brand-dark/70 hover:text-brand-dark transition-colors duration-300 font-medium"
            >
              Vakmanschap
            </a>
            <a
              href="#projecten"
              className="text-xs uppercase tracking-widest text-brand-dark/70 hover:text-brand-dark transition-colors duration-300 font-medium"
            >
              Inspiratie
            </a>
            <a
              href="#contact"
              className="text-xs uppercase tracking-widest text-brand-dark/70 hover:text-brand-dark transition-colors duration-300 font-medium"
            >
              Contact
            </a>
          </nav>

          {/* Right Action Menu */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Language Switcher Placeholder */}
            <div className="flex items-center gap-2 border-r border-brand-dark/10 pr-6 mr-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-dark cursor-pointer">NL</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand-dark/30 hover:text-brand-dark/60 cursor-pointer transition-colors duration-300">EN</span>
            </div>

            {/* Phone Icon Link */}
            <a
              href="tel:+3293438457"
              className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-dark hover:text-brand-accent transition-colors duration-300"
            >
              <Phone size={14} className="text-brand-accent" />
              <span>09 343 84 57</span>
            </a>

            {/* CTA Button */}
            <a
              href="#contact"
              className="relative overflow-hidden group bg-brand-teal text-white text-[10px] uppercase tracking-[0.2em] font-semibold px-6 py-3.5 border border-brand-teal hover:border-brand-accent transition-colors duration-500"
            >
              <span className="relative z-10 flex items-center gap-2">
                Gratis Offerte
                <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-brand-accent origin-bottom transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 z-0" />
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-brand-dark focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-dark transition-all duration-500 flex flex-col justify-between p-8 pt-28 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6 text-center mt-8">
          <a
            href="#diensten"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg font-serif-editorial text-white/70 hover:text-white transition-colors duration-300"
          >
            Onze Expertise
          </a>
          <a
            href="#vakmanschap"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg font-serif-editorial text-white/70 hover:text-white transition-colors duration-300"
          >
            Vakmanschap
          </a>
          <a
            href="#projecten"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg font-serif-editorial text-white/70 hover:text-white transition-colors duration-300"
          >
            Projecten
          </a>
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg font-serif-editorial text-white/70 hover:text-white transition-colors duration-300"
          >
            Contacteer Ons
          </a>
        </div>

        <div className="flex flex-col items-center gap-6 mb-8">
          {/* Mobile Phone CTA */}
          <a
            href="tel:+3293438457"
            className="flex items-center gap-3 text-white hover:text-brand-accent transition-colors duration-300"
          >
            <Phone size={18} className="text-brand-accent" />
            <span className="text-sm font-semibold tracking-wider">09 343 84 57</span>
          </a>

          {/* Mobile Offer CTA */}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center bg-brand-accent text-white text-xs uppercase tracking-widest font-semibold py-4 hover:bg-brand-accent/90 transition-colors duration-300"
          >
            Vraag een offerte aan
          </a>
        </div>
      </div>
    </>
  );
}
