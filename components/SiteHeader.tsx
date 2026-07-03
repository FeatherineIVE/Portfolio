"use client";

import { useEffect, useState } from "react";
import Marquee from "./Marquee";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

const TICKER_ITEMS = [
  "Semester 4 · Politeknik Negeri Batam",
  "GPA 3.75",
  "4 shipped PBL projects",
  "Open for Semester 5 internship",
  "Laravel · Flutter · React",
  "Based in Batam, Indonesia",
];

export default function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY && y > 240);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onTheme = (e: Event) => {
      const detail = (e as CustomEvent).detail as { theme: "light" | "dark" };
      if (detail?.theme) setTheme(detail.theme);
    };
    window.addEventListener("themechange", onTheme as EventListener);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("themechange", onTheme as EventListener);
    };
  }, []);

  const dark = theme === "dark";

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[500] flex flex-col transition-transform duration-500 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <Marquee items={TICKER_ITEMS} theme="dark" speed={38} />

      <header
        className={`transition-[background-color,border-color] duration-500 ${
          scrolled
            ? dark
              ? "bg-ink/75 backdrop-blur-md border-b border-sage/15"
              : "bg-paper/80 backdrop-blur-md border-b border-paper-dim/60"
            : "border-b border-transparent"
        } ${dark ? "text-sage" : "text-ink"}`}
      >
        <nav className="max-w-[1240px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between gap-6">
          <a
            href="#hero"
            className="font-display text-[15px] md:text-lg tracking-tight whitespace-nowrap"
          >
            Muhammad Naufal Hakim
          </a>
          <ul className="hidden md:flex gap-9 font-body text-sm flex-shrink-0">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`cursor-hover transition-colors ${
                    dark ? "hover:text-zest" : "hover:text-clay"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="mailto:naufallhakim08@gmail.com"
            className={`magnetic cursor-hover font-mono text-[11px] tracking-[0.1em] uppercase border px-5 py-2.5 rounded transition-colors flex-shrink-0 ${
              dark
                ? "border-sage/30 hover:border-zest hover:text-zest"
                : "border-ink/25 hover:border-clay hover:text-clay"
            }`}
          >
            Let&apos;s talk
          </a>
        </nav>
      </header>
    </div>
  );
}
