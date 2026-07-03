export default function Footer() {
  return (
    <footer className="dark-section bg-ink pt-20 pb-8">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-16">
          <div>
            <a
              href="mailto:naufallhakim08@gmail.com"
              className="cursor-hover font-body text-lg text-paper hover:text-zest transition-colors"
            >
              naufallhakim08@gmail.com
            </a>
            <div className="flex gap-6 mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-sage/60">
              <a href="https://github.com/FeatherineIVE" className="cursor-hover hover:text-zest">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/mnaufalhakim08/" className="cursor-hover hover:text-zest">
                LinkedIn
              </a>
              <a href="https://www.instagram.com/naufallhakim_/" className="cursor-hover hover:text-zest">
                Instagram
              </a>
            </div>
          </div>
          <div className="font-display text-3xl md:text-4xl text-sage/80 text-right leading-tight">
            Muhammad
            <br />
            Naufal <span className="text-zest">Hakim</span>
          </div>
        </div>
        <div className="border-t border-sage/10 pt-6 flex flex-col md:flex-row justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.06em] text-sage/40">
          <span>© 2026 Muhammad Naufal Hakim. Batam, Indonesia.</span>
          <span>Built with Next.js, Tailwind &amp; GSAP.</span>
        </div>
      </div>
    </footer>
  );
}
