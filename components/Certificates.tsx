"use client";

import { useState } from "react";
import Image from "next/image";

const CERTS = [
  {
    n: "01",
    title: "Hotel Reservation — PBL",
    desc: "Certificate of Completion, Project Based Learning TA 2024/2025 Ganjil. Signed by Ir. Ahmad Riyad Firdaus, Ph.D.",
    date: "23 MAY 2026",
    img: "/certificates/hotel-cert.jpg",
  },
  {
    n: "02",
    title: "Restaurant Reservation — PBL",
    desc: "Certificate of Completion, Project Based Learning TA 2024/2025 Genap. Signed by Ir. Ahmad Riyad Firdaus, Ph.D.",
    date: "23 MAY 2026",
    img: "/certificates/restaurant-cert.jpg",
  },
  {
    n: "03",
    title: "I-TransEC — PBL",
    desc: "Certificate of Completion, Project Based Learning TA 2025/2026 Ganjil. Signed by Ir. Ahmad Riyad Firdaus, Ph.D.",
    date: "23 MAY 2026",
    img: "/certificates/itransec-cert.jpg",
  },
];

export default function Certificates() {
  const [active, setActive] = useState<(typeof CERTS)[number] | null>(null);

  return (
    <section id="certificates" className="py-28 md:py-36" data-theme="light">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="reveal-up font-mono text-[11px] tracking-[0.2em] uppercase text-clay flex items-center gap-2.5 mb-6">
          <span className="w-5 h-px bg-clay inline-block" />
          Verified
        </div>
        <h2 className="reveal-up font-display text-[clamp(28px,4.4vw,50px)] leading-tight max-w-2xl mb-14">
          Certificates
        </h2>

        <div className="grid md:grid-cols-3 border-t border-l border-ink/10">
          {CERTS.map((c) => (
            <button
              key={c.n}
              onClick={() => setActive(c)}
              className="reveal-up cursor-hover text-left border-r border-b border-ink/10 p-8 hover:bg-ink/[0.03] transition-colors"
            >
              <div className="w-9 h-9 rounded-full border border-ink/20 flex items-center justify-center font-mono text-xs mb-6">
                {c.n}
              </div>
              <h3 className="font-display text-lg mb-2">{c.title}</h3>
              <p className="text-ink/60 text-sm leading-relaxed">{c.desc}</p>
              <div className="flex justify-between border-t border-ink/10 mt-6 pt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/50">
                <span>Issued {c.date}</span>
                <span className="text-moss underline">View certificate</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[1000] bg-ink/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-paper rounded overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActive(null)}
              className="cursor-hover absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-ink text-paper flex items-center justify-center font-mono text-sm"
              aria-label="Close"
            >
              ✕
            </button>
            <div className="relative w-full aspect-[1650/1275]">
              <Image
                src={active.img}
                alt={active.title}
                fill
                sizes="800px"
                className="object-contain"
              />
            </div>
            <div className="p-6 border-t border-ink/10">
              <h3 className="font-display text-xl">{active.title}</h3>
              <p className="text-ink/60 text-sm mt-1">{active.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
