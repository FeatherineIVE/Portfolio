# Muhammad Naufal Hakim — Portfolio

Next.js 15 (App Router) + TypeScript + Tailwind CSS + GSAP.

Design direction: an editorial, cream-and-serif circular-hero layout inspired
by studio sites like Grain & Mortar, rebuilt with original copy, an original
"N&H" mark, an original color palette (paper / ink / sage / zest / clay), and
content pulled from Naufal's real CV, certificates, and project work — no
branding, logos, or copy from the reference site was copied.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Push to GitHub and import the repo on Vercel — zero config needed, this is a
standard Next.js App Router project.

## Structure

- `app/page.tsx` — assembles all sections
- `app/layout.tsx` — fonts (Fraunces / Inter / IBM Plex Mono) + metadata
- `components/` — Nav, Cursor, Marquee (ticker), Hero (orbit motif), Services,
  Projects, Quote, Certificates, Timeline, Contact, Footer, ScrollReveal
- `public/images/` — compressed project + profile photos

## Notes

- Custom cursor and GSAP ScrollTrigger reveals are wired in as client
  components; everything else can stay server-rendered if you extend the site.
- Replace the images in `public/images/` with higher-res originals if you
  want sharper hero/project visuals — they're currently compressed for fast
  loading.
- Swap the palette in `tailwind.config.ts` (`paper`, `ink`, `sage`, `zest`,
  `clay`) if you want to go back to the navy/brass "port manifest" direction
  from the first HTML version instead of this cream/serif direction.
