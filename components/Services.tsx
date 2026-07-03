import TiltCard from "./TiltCard";

const STACKS = [
  "PHP", "Laravel", "Flutter / Dart", "HTML & CSS", "React", "Tailwind CSS",
  "SQL", "MySQL", "Git & GitHub", "VS Code", "Figma (UI/UX)",
  "Midtrans API", "GPS & Maps", "REST APIs",
];

export default function Services() {
  return (
    <section id="stack" className="dark-section py-28 md:py-36" data-theme="dark">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="reveal-up font-mono text-[11px] tracking-[0.2em] uppercase text-zest flex items-center gap-2.5 mb-6">
          <span className="w-5 h-px bg-zest inline-block" />
          Stacks I&apos;ve shipped with
        </div>
        <h2 className="reveal-up font-display text-[clamp(28px,4vw,46px)] leading-tight max-w-2xl mb-10">
          Every tool loaded into a build, from first commit to deployment.
        </h2>

        <div className="reveal-up flex flex-wrap gap-3 mb-24">
          {STACKS.map((s) => (
            <span
              key={s}
              className="cursor-hover font-body text-sm border border-sage/30 rounded-full px-5 py-2.5 hover:border-zest hover:text-zest transition-colors"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zest mb-8">
          What I build
        </div>
        <div className="grid md:grid-cols-2 gap-6 tilt-perspective">
          <TiltCard className="reveal-up group relative aspect-[4/3] rounded overflow-hidden bg-gradient-to-br from-moss/70 via-sage/40 to-paper/20 cursor-hover">
            <div className="absolute inset-0 opacity-40">
              <div className="absolute w-64 h-64 border border-paper/40 rounded-full -top-10 -left-10 transition-transform duration-700 group-hover:-translate-x-3 group-hover:-translate-y-3 group-hover:scale-105" />
              <div className="absolute w-24 h-24 border border-paper/40 rounded-full bottom-10 right-16 transition-transform duration-700 group-hover:translate-x-3 group-hover:translate-y-3" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-10">
              <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-ink/70">01</span>
              <div>
                <h3 className="font-display text-4xl md:text-5xl text-ink transition-transform duration-500 group-hover:-translate-y-1.5">
                  Web
                </h3>
                <p className="mt-3 max-w-xs text-ink/70 text-sm leading-relaxed">
                  Laravel-driven reservation and booking systems with clean
                  MVC structure, Eloquent ORM, and full CRUD workflows.
                </p>
                <a
                  href="#work"
                  className="cursor-hover inline-flex items-center gap-2 mt-4 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0"
                >
                  View projects <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </TiltCard>

          <TiltCard className="reveal-up group relative aspect-[4/3] rounded overflow-hidden bg-gradient-to-br from-ink-2 via-ink to-moss/30 border border-sage/10 cursor-hover">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute w-72 h-72 border border-zest/50 rounded-full -bottom-16 -right-10 transition-transform duration-700 group-hover:translate-x-3 group-hover:translate-y-3 group-hover:scale-105" />
              <div className="absolute w-16 h-16 border border-zest/40 rounded-full top-10 left-10 transition-transform duration-700 group-hover:-translate-x-2 group-hover:-translate-y-2" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-10">
              <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-sage/70">02</span>
              <div>
                <h3 className="font-display text-4xl md:text-5xl text-paper transition-transform duration-500 group-hover:-translate-y-1.5">
                  Mobile
                </h3>
                <p className="mt-3 max-w-xs text-sage/70 text-sm leading-relaxed">
                  Cross-platform Flutter apps with GPS tracking, payment
                  gateways, and real-time data synced to a Laravel API.
                </p>
                <a
                  href="#work"
                  className="cursor-hover inline-flex items-center gap-2 mt-4 font-mono text-[10.5px] uppercase tracking-[0.08em] text-zest opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0"
                >
                  View projects <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
