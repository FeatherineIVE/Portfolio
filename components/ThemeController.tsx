"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

const THEME_COLORS = {
  light: { bg: "#F3EEE2", fg: "#12140F" },
  dark: { bg: "#12140F", fg: "#AEC1AC" },
} as const;

export default function ThemeController() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
    if (!sections.length) return;

    const applyTheme = (theme: "light" | "dark") => {
      const colors = THEME_COLORS[theme];
      gsap.to(document.body, {
        backgroundColor: colors.bg,
        color: colors.fg,
        duration: 0.9,
        ease: "power2.out",
        overwrite: "auto",
      });
      document.documentElement.dataset.theme = theme;
      window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute("data-theme") as
              | "light"
              | "dark"
              | null;
            if (theme) applyTheme(theme);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return null;
}
