"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const projects = [
  {
    id: 1,
    title: "Minimalistische Overloopvilla",
    category: "nieuwbouw",
    location: "Aalter",
    image: "/images/hero_pool.jpg",
    size: "12m x 4m",
    colSpan: "lg:col-span-8",
  },
  {
    id: 2,
    title: "Natuursteen Skimmerzwembad",
    category: "nieuwbouw",
    location: "Gent",
    image: "/images/new_pool.jpg",
    size: "10m x 3.5m",
    colSpan: "lg:col-span-4",
  },
  {
    id: 3,
    title: "Renovatie naar Energiezuinige Tech",
    category: "renovatie",
    location: "Knokke",
    image: "/images/renovated_pool.jpg",
    size: "9m x 4m",
    colSpan: "lg:col-span-4",
  },
  {
    id: 4,
    title: "Detail Overloopkanaal in Graniet",
    category: "details",
    location: "Brugge",
    image: "/images/pool_tech.jpg",
    size: "Detail",
    colSpan: "lg:col-span-4",
  },
  {
    id: 5,
    title: "Zandkleurige Custom Liner & Caustics",
    category: "details",
    location: "Kortrijk",
    image: "/images/pool_detail.jpg",
    size: "Detail",
    colSpan: "lg:col-span-4",
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );
  const safeIndex = Math.min(activeIndex, filteredProjects.length - 1);
  const currentProject = filteredProjects[safeIndex];
  const previousProject = filteredProjects[(safeIndex - 1 + filteredProjects.length) % filteredProjects.length];
  const nextProject = filteredProjects[(safeIndex + 1) % filteredProjects.length];

  const changeFilter = (category: string) => {
    setFilter(category);
    setActiveIndex(0);
  };

  const showPrevious = () => {
    setActiveIndex((currentIndex) => (currentIndex - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const showNext = () => {
    setActiveIndex((currentIndex) => (currentIndex + 1) % filteredProjects.length);
  };

  const projectCard = (project: (typeof projects)[number], featured = false) => (
    <div className={`group relative overflow-hidden bg-brand-dark ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[1400ms] group-hover:scale-105"
        style={{ backgroundImage: `url('${project.image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent" />
      <div className="absolute right-6 top-6 text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
        <ArrowUpRight size={20} />
      </div>
      <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8 md:right-8">
        <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.25em] text-brand-accent">
          {project.category} / {project.location}
        </span>
        <h3 className={`${featured ? "text-2xl md:text-4xl" : "text-lg"} max-w-lg font-serif-editorial leading-tight`}>
          {project.title}
        </h3>
        <span className="mt-3 block text-[10px] uppercase tracking-[0.2em] text-white/55">{project.size}</span>
      </div>
    </div>
  );

  return (
    <section id="projecten" className="relative overflow-hidden bg-bg-cream py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <span className="mb-5 block text-[10px] font-bold uppercase tracking-[0.35em] text-brand-accent">
              Inspiratie & realisaties
            </span>
            <h2 className="font-serif-editorial text-5xl leading-[0.9] text-brand-teal sm:text-6xl md:text-8xl">
              Gemaakt voor
              <br />
              <span className="ml-[16%] italic text-brand-accent">het buitenleven.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-brand-dark/10 pb-2 md:mb-2 md:border-none">
            {["all", "nieuwbouw", "renovatie", "details"].map((category) => (
              <button
                key={category}
                onClick={() => changeFilter(category)}
                className={`px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                  filter === category ? "text-brand-teal" : "text-brand-dark/40 hover:text-brand-accent"
                }`}
              >
                {category === "all" ? "Alle Projecten" : category}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14 md:mt-20" delay={180}>
          <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,3.6fr)_minmax(0,1fr)] md:gap-6">
            <div className="hidden translate-x-[-42%] opacity-45 md:block">{projectCard(previousProject)}</div>
            <div>{projectCard(currentProject, true)}</div>
            <div className="hidden translate-x-[42%] opacity-45 md:block">{projectCard(nextProject)}</div>
          </div>

          <div className="mt-7 flex items-center justify-between md:mt-9">
            <button onClick={showPrevious} aria-label="Vorig project" className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-teal/30 text-brand-teal transition-colors hover:border-brand-accent hover:text-brand-accent">
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center gap-2" aria-label="Project voortgang">
              {filteredProjects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Bekijk project ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${safeIndex === index ? "w-7 bg-brand-teal" : "w-1.5 bg-brand-teal/20"}`}
                />
              ))}
            </div>
            <button onClick={showNext} aria-label="Volgend project" className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-teal/30 text-brand-teal transition-colors hover:border-brand-accent hover:text-brand-accent">
              <ArrowRight size={16} />
            </button>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
