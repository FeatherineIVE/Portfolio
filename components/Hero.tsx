"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { TECH_ICONS } from "./TechIcons";

function splitToChars(el: HTMLElement) {
  const text = el.textContent || "";
  el.innerHTML = "";
  [...text].forEach((ch) => {
    const span = document.createElement("span");
    span.textContent = ch === " " ? "\u00A0" : ch;
    span.style.display = "inline-block";
    span.style.transform = "translateY(110%)";
    el.appendChild(span);
  });
}

export default function Hero() {
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (line1Ref.current) splitToChars(line1Ref.current);
    if (line2Ref.current) splitToChars(line2Ref.current);

    const tl = gsap.timeline({ delay: 0.2, defaults: { ease: "power4.out" } });
    tl.to(line1Ref.current?.children ?? [], { y: 0, duration: 1, stagger: 0.02 })
      .to(line2Ref.current?.children ?? [], { y: 0, duration: 1, stagger: 0.02 }, "-=0.85")
      .fromTo(subRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
      .fromTo(actionsRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
      .fromTo(
        orbitRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" },
        "-=0.9"
      );

    // Continuous orbit rotation, independent of the entrance timeline above
    gsap.to(".orbit-group", {
      rotate: 360,
      duration: 48,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });
    gsap.utils.toArray<HTMLElement>(".orbit-icon-face").forEach((el) => {
      gsap.to(el, {
        rotate: -360,
        duration: 48,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    });
  }, []);

  return (
    <section
      id="hero"
      data-theme="light"
      className="relative pt-48 pb-24 md:pt-56 md:pb-32 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 grid md:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div>
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-clay flex items-center gap-2.5 mb-6">
            <span className="w-5 h-px bg-clay inline-block" />
            Batam, Indonesia
          </div>
          <h1 className="font-display font-medium leading-[0.98] text-[clamp(42px,7vw,88px)]">
            <span className="block overflow-hidden pb-1">
              <span ref={line1Ref}>Code</span>
            </span>
            <span className="block overflow-hidden pb-1 italic text-moss">
              <span ref={line2Ref}>&amp; Craft.</span>
            </span>
          </h1>
          <p ref={subRef} className="mt-7 max-w-md text-ink/70 text-[16px] leading-relaxed opacity-0">
            Informatics Engineering student building full-stack web and
            mobile products — Laravel on the backend, Flutter and React up
            front, shipped one PBL semester at a time.
          </p>
          <div ref={actionsRef} className="flex flex-wrap gap-4 mt-9 opacity-0">
            <a
              href="#work"
              className="magnetic cursor-hover font-mono text-[12px] tracking-[0.08em] uppercase bg-ink text-paper px-7 py-4 rounded inline-flex items-center gap-2"
            >
              See the work
            </a>
            <a
              href="#contact"
              className="magnetic cursor-hover font-mono text-[12px] tracking-[0.08em] uppercase border border-ink/25 px-7 py-4 rounded hover:border-clay hover:text-clay transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Orbit motif — continuously rotating ring of this project's own tech
            stack icons. The whole ring spins while each icon counter-rotates
            in place so the logos stay upright. */}
        <div ref={orbitRef} className="relative aspect-square hidden md:flex items-center justify-center opacity-0">
          <div className="absolute inset-0 rounded-full border border-dashed border-ink/15" />
          <div className="absolute inset-[16%] rounded-full border border-dashed border-ink/10" />

          <div className="orbit-group absolute inset-0">
            {TECH_ICONS.map((Icon, i) => {
              const angle = (i / TECH_ICONS.length) * 2 * Math.PI;
              const radius = 46;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              return (
                <div
                  key={i}
                  className="absolute w-11 h-11 md:w-14 md:h-14"
                  style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}
                >
                  <div className="orbit-icon-face w-full h-full bg-paper border border-ink/10 rounded-full p-2.5 shadow-sm">
                    <Icon className="w-full h-full" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative flex flex-col items-center justify-center w-[46%] aspect-square rounded-full bg-ink text-paper text-center px-4">
            <span className="font-display text-3xl leading-none">4</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-sage/70 mt-2">
              Semesters
              <br />
              shipped
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
