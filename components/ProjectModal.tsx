"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import type { Project } from "./projectsData";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: "power2.out" }
    )
      .fromTo(
        panelRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" },
        "-=0.25"
      )
      .fromTo(
        ".modal-reveal",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" },
        "-=0.25"
      );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    gsap.to(panelRef.current, { opacity: 0, y: 24, scale: 0.97, duration: 0.3, ease: "power2.in" });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[1000] bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        ref={panelRef}
        className="relative max-w-3xl w-full bg-paper rounded overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="cursor-hover absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-ink text-paper flex items-center justify-center font-mono text-sm"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="relative w-full aspect-video bg-ink/5">
          <Image
            src={project.img}
            alt={project.title}
            fill
            sizes="800px"
            className="object-contain"
          />
        </div>

        <div className="p-7 md:p-10">
          <div className="modal-reveal flex items-center gap-3 mb-3 flex-wrap">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] border border-ink/20 rounded-full px-3 py-1">
              {project.tag}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-moss flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-moss" />
              {project.status}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/50">
              {project.period}
            </span>
          </div>

          <h3 className="modal-reveal font-display text-2xl md:text-3xl mb-2">
            {project.title}
          </h3>
          <p className="modal-reveal font-mono text-[11px] uppercase tracking-[0.06em] text-ink/50 mb-6">
            {project.stackLine}
          </p>

          <ul className="space-y-3">
            {project.bullets.map((b, i) => (
              <li key={i} className="modal-reveal flex gap-3 text-sm text-ink/75 leading-relaxed">
                <span className="mt-2 w-1 h-1 rounded-full bg-clay flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>

          <a
            href="mailto:naufallhakim08@gmail.com?subject=Ask%20about%20a%20project"
            className="modal-reveal cursor-hover inline-flex items-center gap-2 mt-8 font-mono text-[11px] uppercase tracking-[0.08em] border border-ink/25 px-6 py-3 rounded hover:border-clay hover:text-clay transition-colors"
          >
            Ask about this project <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
