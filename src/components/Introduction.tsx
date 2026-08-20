import React from "react";
import Reveal from "./Reveal";

export default function Introduction() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal className="reveal-from-left relative z-10 max-w-5xl">
          <span className="text-reveal mb-5 block text-[10px] font-bold uppercase tracking-[0.35em] text-brand-accent">
            Busschop Zwembaden
          </span>
          <h2 className="text-reveal text-reveal-delay-1 max-w-4xl font-serif-editorial text-5xl leading-[0.92] text-brand-teal sm:text-6xl md:text-8xl lg:text-[7.4rem]">
            Ruimte om
            <br />
            <span className="text-reveal text-reveal-delay-2 ml-[12%] italic text-brand-accent">te vertragen.</span>
          </h2>
        </Reveal>

        <div className="relative mt-14 min-h-0 md:mt-20 lg:min-h-[650px]">
          <Reveal className="reveal-from-right relative z-10 ml-auto w-full md:w-[82%]" delay={150}>
            <div className="group relative aspect-[16/10] overflow-hidden bg-brand-dark">
              <img
                src="/images/new_pool.jpg"
                alt="Modern maatwerkzwembad in een natuurlijke omgeving"
                className="h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/80 md:bottom-8 md:left-8">
                <span className="h-px w-8 bg-brand-accent" />
                Ontwerp in harmonie
              </div>
            </div>
          </Reveal>

          <Reveal className="reveal-from-right relative z-20 mt-5 w-full md:absolute md:bottom-0 md:left-[8%] md:mt-0 md:w-[34%]" delay={280}>
            <div className="group relative aspect-[4/5] overflow-hidden bg-brand-dark shadow-2xl">
              <img
                src="/images/pool_detail.jpg"
                alt="Licht dat beweegt over helder zwembadwater"
                className="h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-dark/80 to-transparent p-6 pt-20 text-white">
                <p className="font-serif-editorial text-2xl italic">Elk detail telt.</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/60">Materialen & licht</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="reveal-from-left mt-8 max-w-md md:absolute md:bottom-10 md:right-0 md:mt-0 md:max-w-[29%]" delay={400}>
            <p className="text-sm font-light leading-relaxed text-brand-dark/65">
              Een zwembad wordt pas bijzonder wanneer het vanzelfsprekend deel wordt van uw leefomgeving. Wij ontwerpen elk project vanuit uw architectuur, uw terrein en uw manier van leven.
            </p>
            <a href="#diensten" className="mt-7 inline-flex items-center gap-3 border-b border-brand-accent pb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-teal transition-colors hover:text-brand-accent">
              Ontdek onze aanpak
              <span aria-hidden="true">-&gt;</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
