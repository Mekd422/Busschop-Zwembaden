"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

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

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="projecten" className="py-20 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <span className="text-[10px] text-brand-accent tracking-[0.35em] uppercase font-bold mb-4 block">
              Inspiratie & Realisaties
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-editorial leading-tight text-brand-dark max-w-xl">
              Onze ontwerpen in hun natuurlijke omgeving.
            </h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 md:gap-4 border-b border-brand-dark/5 pb-2 lg:pb-0 lg:border-none">
            {["all", "nieuwbouw", "renovatie", "details"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] md:text-xs uppercase tracking-widest font-semibold px-4 py-2 transition-all duration-300 ${
                  filter === cat
                    ? "bg-brand-teal text-white"
                    : "text-brand-dark/50 hover:text-brand-dark bg-transparent"
                }`}
              >
                {cat === "all" ? "Alle Projecten" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 transition-all duration-500">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden bg-brand-dark aspect-[4/3] ${project.colSpan} border border-brand-dark/5`}
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-100 group-hover:scale-105"
                style={{ backgroundImage: `url('${project.image}')` }}
              />
              
              {/* Fade Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Top Details (Location) */}
              <div className="absolute top-6 left-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[10px] text-white/60 tracking-widest uppercase font-mono">
                  {project.location} • {project.size}
                </span>
              </div>

              {/* Corner Icon */}
              <div className="absolute top-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 text-white">
                <ArrowUpRight size={18} />
              </div>

              {/* Bottom details (Title & Category) */}
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <span className="text-[9px] text-brand-accent tracking-widest uppercase font-bold mb-1 block">
                  {project.category}
                </span>
                <h3 className="text-lg md:text-xl font-serif-editorial text-white leading-tight">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
