"use client";

import React, { useState } from "react";
import { ChevronDown, Sparkles, MessagesSquare, ShieldCheck, Award } from "lucide-react";

const valuePillars = [
  {
    id: "tech",
    title: "Innovatieve & Duurzame Technologie",
    shortTitle: "Technologie",
    description: "Wij maken gebruik van de allernieuwste, energiezuinige en milieuvriendelijke zwembadtechnieken. Van domotica-gestuurde filtersystemen die u eenvoudig via uw smartphone bedient, tot energiezuinige inverter-warmtepompen en automatische chloorvrije waterdesinfectie. Wij halen het maximale rendement uit uw zwembad.",
    icon: Sparkles,
  },
  {
    id: "comm",
    title: "Heldere & Transparante Communicatie",
    shortTitle: "Communicatie",
    description: "Een zwembad bouwen is een intensief traject. Daarom hechten wij enorm veel waarde aan duidelijke communicatie en heldere afspraken. Van de eerste offerte tot de uiteindelijke oplevering heeft u één vast aanspreekpunt. Geen verrassingen achteraf, maar een vlot en transparant bouwproces.",
    icon: MessagesSquare,
  },
  {
    id: "service",
    title: "Betrouwbare Service Na Verkoop",
    shortTitle: "Service na verkoop",
    description: "Onze service stopt niet bij de oplevering. Wij dragen zorg voor uw zwembad doorheen alle seizoenen. U kan op ons rekenen voor de zomeropstart, het winterklaar maken, tussentijdse technische controles en een snelle interventie bij storingen of defecten. Uw zorgeloze zwemplezier is onze prioriteit.",
    icon: ShieldCheck,
  },
  {
    id: "craft",
    title: "Erkend Belgisch Vakmanschap",
    shortTitle: "Vakmanschap",
    description: "Busschop Zwembaden is een erkend specialist met jarenlange ervaring in de sector. Wij werken uitsluitend met gecertificeerde materialen en bewezen bouwchemische producten om waterverlies te voorkomen. Wij bouwen zwembaden die generaties lang meegaan.",
    icon: Award,
  },
];

export default function WhyBusschop() {
  const [activeTab, setActiveTab] = useState("tech");

  return (
    <section id="vakmanschap" className="py-20 md:py-32 bg-bg-card relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Sticky Title & Text */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-[10px] text-brand-accent tracking-[0.35em] uppercase font-bold mb-4 block">
              Waarom Busschop
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-editorial leading-tight text-brand-dark mb-6">
              Zorgeloos genieten begint bij de juiste partner.
            </h2>
            <p className="text-brand-dark/70 font-light text-sm md:text-base leading-relaxed mb-8">
              Onze focus ligt op absolute perfectie in afwerking en een service die uw verwachtingen overtreft. Ontdek de pijlers van onze werking.
            </p>
            
            {/* Visual architectural outline detail */}
            <div className="border border-brand-dark/5 p-6 bg-white/40 hidden lg:block">
              <span className="text-[9px] font-mono text-brand-accent tracking-widest block mb-2">BUSSCHOP STANDARD</span>
              <p className="text-xs text-brand-dark/60 font-light leading-relaxed">
                Elk project voldoet aan de strengste Belgische kwaliteits- en veiligheidsnormen voor zwembadconstructies.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Accordion Lists */}
          <div className="lg:col-span-7 space-y-4">
            {valuePillars.map((pillar) => {
              const Icon = pillar.icon;
              const isOpen = activeTab === pillar.id;

              return (
                <div
                  key={pillar.id}
                  className={`bg-white border transition-all duration-500 rounded-none overflow-hidden ${
                    isOpen
                      ? "border-brand-accent/40 shadow-md"
                      : "border-brand-dark/5 hover:border-brand-dark/10"
                  }`}
                >
                  {/* Header Button */}
                  <button
                    onClick={() => setActiveTab(isOpen ? "" : pillar.id)}
                    className="w-full flex items-center justify-between p-6 sm:p-8 text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div
                        className={`p-3 rounded-none transition-colors duration-500 ${
                          isOpen
                            ? "bg-brand-teal text-white"
                            : "bg-bg-cream text-brand-dark/60"
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <h3
                        className={`text-base sm:text-lg md:text-xl font-serif-editorial transition-colors duration-300 ${
                          isOpen ? "text-brand-teal" : "text-brand-dark"
                        }`}
                      >
                        {pillar.title}
                      </h3>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-brand-dark/40 transition-transform duration-500 transform ${
                        isOpen ? "rotate-180 text-brand-accent" : ""
                      }`}
                    />
                  </button>

                  {/* Body Content with smooth height transition */}
                  <div
                    className={`transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "max-h-[300px] border-t border-brand-dark/5"
                        : "max-h-0 pointer-events-none"
                    }`}
                  >
                    <div className="p-6 sm:p-8 pt-6 sm:pt-8 text-sm text-brand-dark/70 font-light leading-relaxed space-y-4">
                      <p>{pillar.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
