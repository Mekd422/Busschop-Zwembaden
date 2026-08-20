import React from "react";
import { ArrowUpRight, Zap, Shield, Waves, Hammer } from "lucide-react";

const services = [
  {
    id: "nieuwbouw",
    title: "Nieuwbouw Zwembaden",
    dutchTitle: "Nieuwbouw",
    description: "Een zorgeloos stappenplan van ontwerp tot oplevering. Wij bouwen exclusieve bouwkundige zwembaden volledig afgestemd op uw tuin en levensstijl.",
    image: "/images/new_pool.jpg",
    icon: Waves,
  },
  {
    id: "renovatie",
    title: "Zwembadrenovatie",
    dutchTitle: "Renovatie",
    description: "Geef uw bestaande zwembad een tweede leven. Wij renoveren met de nieuwste energiezuinige technieken, nieuwe liners en moderne randafwerking.",
    image: "/images/renovated_pool.jpg",
    icon: Hammer,
  },
  {
    id: "technieken",
    title: "Zwembadtechnieken",
    dutchTitle: "Technieken",
    description: "Domotica-gestuurde filtersystemen, automatische waterbehandeling en energiezuinige warmtepompen. Optimaal comfort en glashelder water.",
    image: "/images/pool_tech.jpg",
    icon: Zap,
  },
  {
    id: "folie",
    title: "Zwembadfolie & Chemie",
    dutchTitle: "Folies & Chemie",
    description: "Professioneel geplaatste, gewapende zwembadfolies op maat. Waterdichte bouwchemische oplossingen die de levensduur met 25 jaar verlengen.",
    image: "/images/pool_detail.jpg",
    icon: Shield,
  },
];

export default function Services() {
  return (
    <section id="diensten" className="py-20 md:py-32 bg-white relative">
      {/* Background visual detail */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#f5f1ea]/30 rounded-bl-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-[10px] text-brand-accent tracking-[0.35em] uppercase font-bold mb-4 block">
            Onze Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-editorial leading-tight text-brand-dark mb-6">
            Zwembadoplossingen van het hoogste niveau.
          </h2>
          <p className="text-brand-dark/70 font-light max-w-xl text-sm md:text-base leading-relaxed">
            Of u nu kiest voor een gloednieuw ontwerp of uw huidige installatie wilt moderniseren; wij leveren duurzame kwaliteit met een verfijnde afwerking.
          </p>
        </div>

        {/* Grid Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between overflow-hidden bg-bg-cream aspect-[3/4] p-8 border border-brand-dark/5 hover:border-brand-accent/30 transition-all duration-700 hover:shadow-xl"
              >
                {/* Background Image on Hover */}
                <div
                  className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000 transform scale-100 group-hover:scale-105 opacity-0 group-hover:opacity-100"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                
                {/* Visual overlay gradient for hover text contrast */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-dark/95 via-brand-dark/70 to-brand-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Card Icon & Corner Arrow */}
                <div className="relative z-20 flex justify-between items-start">
                  <div className="p-3 bg-white text-brand-teal group-hover:bg-brand-accent group-hover:text-white transition-colors duration-500 rounded-none shadow-sm">
                    <IconComponent size={20} />
                  </div>
                  <div className="text-brand-dark/30 group-hover:text-white transition-colors duration-500">
                    <ArrowUpRight size={22} className="transform transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>

                {/* Card Details */}
                <div className="relative z-20 mt-20">
                  <span className="text-[10px] text-brand-accent tracking-[0.2em] uppercase font-bold mb-2 block">
                    {`0${index + 1} / ${service.dutchTitle}`}
                  </span>
                  
                  <h3 className="text-xl sm:text-2xl font-serif-editorial text-brand-dark group-hover:text-white transition-colors duration-500 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-brand-dark/70 group-hover:text-white/80 transition-colors duration-500 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
