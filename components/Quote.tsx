const PARTNERS = [
  "Politeknik Negeri Batam",
  "Infinite Learning Indonesia",
];

export default function Quote() {
  return (
    <section className="dark-section py-28 md:py-36" data-theme="dark">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[1.4fr_0.6fr] gap-10 items-start">
          <p className="reveal-up font-display italic text-[clamp(24px,3.6vw,42px)] leading-[1.25] text-sage">
            Real projects get me hired — but process, curiosity, and finishing
            what I start are what keep me shipping.
          </p>
          <div className="reveal-up flex justify-start md:justify-end">
            <div className="stamp-rotate relative w-36 h-36 md:w-44 md:h-44 flex-shrink-0">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <path
                    id="stampCircle"
                    d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                  />
                </defs>
                <circle cx="100" cy="100" r="98" fill="none" stroke="#AEC1AC" strokeWidth="1" />
                <text fill="#AEC1AC" fontSize="10.5" letterSpacing="2" fontFamily="var(--font-mono)">
                  <textPath href="#stampCircle" startOffset="0%">
                    SEMESTER 4 · POLITEKNIK NEGERI BATAM · SEMESTER 4 · POLITEKNIK NEGERI BATAM ·
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl text-paper">3.75</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-sage/70 mt-1">
                  GPA
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <p className="reveal-up font-display text-2xl text-sage mb-8">
            Education &amp; programs <span className="text-sage/50 text-base font-body">so far</span>
          </p>
          <div className="reveal-up flex flex-wrap gap-x-12 gap-y-4">
            {PARTNERS.map((p) => (
              <span key={p} className="font-display text-xl md:text-2xl text-sage/60">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
