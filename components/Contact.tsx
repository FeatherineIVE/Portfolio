export default function Contact() {
  return (
    <section id="contact" className="py-28 md:py-36 text-center" data-theme="light">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="reveal-up font-mono text-[11px] tracking-[0.2em] uppercase text-clay flex items-center justify-center gap-2.5 mb-6">
          <span className="w-5 h-px bg-clay inline-block" />
          Next port of call
        </div>
        <h2 className="reveal-up font-display text-[clamp(30px,5vw,54px)] leading-tight mb-8">
          Preparing for Semester 5
          <br />
          internship season.
        </h2>
        <a
          href="mailto:naufallhakim08@gmail.com"
          className="magnetic cursor-hover inline-block font-display text-[clamp(28px,7vw,72px)] border-b border-ink/25 hover:border-clay hover:text-clay transition-colors"
        >
          naufallhakim08@gmail.com
        </a>
        <div className="reveal-up flex flex-wrap gap-8 justify-center mt-12 font-mono text-xs uppercase tracking-[0.08em] text-ink/60">
          <a
            href="https://github.com/FeatherineIVE"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-hover hover:text-clay"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mnaufalhakim08/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-hover hover:text-clay"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/naufallhakim_/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-hover hover:text-clay"
          >
            Instagram
          </a>
          <a href="tel:+6208116685445" className="cursor-hover hover:text-clay">
            +62 811-6685-445
          </a>
        </div>
      </div>
    </section>
  );
}
