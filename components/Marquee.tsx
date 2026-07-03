type MarqueeProps = {
  items: string[];
  speed?: number; // seconds for one loop
  theme?: "dark" | "light";
};

export default function Marquee({ items, speed = 40, theme = "dark" }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div
      className={`w-full overflow-hidden border-b ${
        theme === "dark"
          ? "bg-ink border-ink-2 text-sage"
          : "bg-paper border-paper-dim text-ink"
      }`}
    >
      <div
        className="marquee-track"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[11px] tracking-[0.14em] uppercase px-8 py-2.5 whitespace-nowrap border-r border-white/10 flex-shrink-0"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
