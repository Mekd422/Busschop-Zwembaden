import React from "react";

export default function Introduction() {
  return (
    <section className="py-20 md:py-32 bg-bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Typography Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-[10px] text-brand-accent tracking-[0.35em] uppercase font-bold mb-4 block">
              Architectural Concept
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif-editorial leading-tight text-brand-dark mb-8">
              Waar architectuur, techniek en vakmanschap samenkomen.
            </h2>
            
            <div className="space-y-6 text-brand-dark/80 font-light leading-relaxed text-sm md:text-base">
              <p>
                Een zwembad is niet zomaar een toevoeging aan uw tuin. Het is een verlengstuk van uw woning, een element dat in perfecte harmonie moet zijn met de omringende architectuur en natuur. Bij Busschop Zwembaden ontwerpen en realiseren we zwembaden die vanzelfsprekend deel worden van uw leefomgeving.
              </p>
              <p className="border-l-2 border-brand-accent pl-6 italic text-brand-dark font-normal">
                \"We vertrekken niet vanuit standaardoplossingen, maar vanuit de specifieke karakteristieken van uw terrein en uw persoonlijke wensen. Elk detail telt.\"
              </p>
              <p>
                Met onze jarenlange technische expertise in complexe bouwchemie en moderne filtratie, garanderen wij een zwembad dat niet alleen visueel imponeert, maar ook technisch feilloos en energiezuinig functioneert. Zo kunt u zorgeloos genieten van uw zwembaddroom.
              </p>
            </div>
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-brand-dark/5">
              <div>
                <div className="text-3xl md:text-4xl font-serif-editorial text-brand-accent">15+</div>
                <div className="text-[10px] text-brand-dark/50 tracking-wider uppercase mt-1">Jaar Ervaring</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif-editorial text-brand-accent">100%</div>
                <div className="text-[10px] text-brand-dark/50 tracking-wider uppercase mt-1">Maatwerk</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif-editorial text-brand-accent">A+</div>
                <div className="text-[10px] text-brand-dark/50 tracking-wider uppercase mt-1">Energieklasse</div>
              </div>
            </div>
          </div>
          
          {/* Right Column: Premium Imagery Frame (inspired by Pinterest visual layouts) */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Decorative architectural border frame */}
            <div className="absolute -top-4 -left-4 w-2/3 h-2/3 border-t border-l border-brand-accent/20 pointer-events-none hidden sm:block" />
            <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border-b border-r border-brand-accent/20 pointer-events-none hidden sm:block" />
            
            {/* Main Image */}
            <div className="relative overflow-hidden group shadow-2xl bg-brand-dark aspect-[4/5] sm:aspect-square md:aspect-[4/5]">
              <img
                src="/images/pool_detail.jpg"
                alt="Luxury swimming pool detail"
                className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
              />
              {/* Glass subtle tag */}
              <div className="absolute bottom-6 left-6 right-6 glass-header p-4 flex items-center justify-between text-xs tracking-wider uppercase text-brand-dark">
                <span>Details en Materialen</span>
                <span className="text-brand-accent">01 // 05</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
