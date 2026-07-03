"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS, type Project } from "./projectsData";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="py-28 md:py-36" data-theme="light">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="reveal-up font-mono text-[11px] tracking-[0.2em] uppercase text-clay flex items-center gap-2.5 mb-6">
          <span className="w-5 h-px bg-clay inline-block" />
          Shipping log
        </div>
        <h2 className="reveal-up font-display text-[clamp(28px,4.4vw,50px)] leading-tight max-w-2xl mb-14">
          Four builds, four semesters — real Project-Based Learning briefs,
          shipped.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p)}
              className="reveal-up cursor-hover group text-left"
            >
              <div className="relative aspect-video rounded overflow-hidden border border-ink/10 bg-ink/5">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between mt-4 gap-2">
                <h3 className="font-display text-lg leading-tight">{p.title}</h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] border border-ink/20 rounded-full px-3 py-1 flex-shrink-0">
                  {p.tag}
                </span>
              </div>
              <p className="text-ink/60 text-sm mt-2 leading-relaxed">{p.desc}</p>
              <div className="flex items-center justify-between mt-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-moss flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-moss" />
                  {p.status}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/40 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  Details →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
