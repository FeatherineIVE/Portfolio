"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ITEMS = [
  {
    date: "Aug 2021 — Mar 2024",
    title: "SMA Negeri 20 Batam",
    desc: "Science Major — foundation in analytical and mathematical reasoning ahead of the informatics track.",
  },
  {
    date: "Aug 2024 — Present",
    title: "Politeknik Negeri Batam",
    desc: "Diploma III (D3), Informatics Engineering. Familiar with web and mobile application development using Laravel, Flutter, and MySQL, including database integration and application workflow — GPA 3.75.",
  },
  {
    date: "Feb 2026 — Present",
    title: "Infinite Learning, Batam",
    desc: "Mobile Development & UI/UX Design (Basic) — official collaboration program with Politeknik Negeri Batam, Semester 4. Handling mobile development and UI/UX design tracks on Tanjung Pinang Guide.",
  },
];

export default function Timeline() {
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { clipPath: "inset(0 0 100% 0)", scale: 1.06 },
        {
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          duration: 1.3,
          ease: "power3.inOut",
          scrollTrigger: { trigger: photoRef.current, start: "top 80%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="dark-section py-28 md:py-36" data-theme="dark">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-16 mb-24 items-start">
          <div>
            <div className="reveal-up font-mono text-[11px] tracking-[0.2em] uppercase text-zest flex items-center gap-2.5 mb-6">
              <span className="w-5 h-px bg-zest inline-block" />
              About
            </div>
            <h2 className="reveal-up font-display text-[clamp(26px,3.6vw,42px)] leading-tight text-paper mb-6">
              Route taken, so far.
            </h2>
            <p className="reveal-up text-sage/70 text-[15px] leading-relaxed max-w-lg">
              Informatics Engineering (D3) student at Politeknik Negeri Batam
              with hands-on experience shipping web and mobile applications
              through Project-Based Learning. Comfortable across{" "}
              <span className="text-sage">Laravel, Flutter, and MySQL</span>,
              including database integration and end-to-end application
              workflows.
            </p>
            <p className="reveal-up text-sage/70 text-[15px] leading-relaxed max-w-lg mt-4">
              I work well in teams, communicate clearly, and adapt fast to new
              tools and dynamic project briefs — and I&apos;m currently
              preparing for my Semester 5 internship search, looking for a
              team that ships as often as I do.
            </p>
          </div>

          <div className="reveal-up flex justify-center md:justify-end">
            <div className="relative w-56 md:w-64">
              <div
                ref={photoRef}
                className="relative aspect-[4/5] rounded overflow-hidden border border-sage/15"
              >
                <Image
                  src="/images/profile.jpg"
                  alt="Muhammad Naufal Hakim"
                  fill
                  sizes="260px"
                  className="object-cover grayscale-[20%] contrast-[1.05]"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-ink border border-sage/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-sage/80 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zest" />
                Open to internship
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-sage/20" />
          {ITEMS.map((it) => (
            <div key={it.title} className="reveal-up relative pl-11 pb-14 last:pb-0">
              <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-ink border-2 border-zest" />
              <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-zest">
                {it.date}
              </div>
              <h3 className="font-display text-xl md:text-2xl text-paper mt-2">{it.title}</h3>
              <p className="text-sage/60 text-sm leading-relaxed mt-2 max-w-md">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
