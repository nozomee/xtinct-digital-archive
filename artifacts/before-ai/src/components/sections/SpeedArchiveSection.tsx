import { motion } from "framer-motion";

const SPEEDS = [
  {
    era: "1993 – 1999",
    name: "Dial-up (56k)",
    speed: "56 kbps",
    download: "7 KB/s",
    examples: [
      { thing: "A 3MB MP3 song", time: "7 minutes" },
      { thing: "A 1MB image", time: "2.5 minutes" },
      { thing: "Today's average webpage", time: "~3 hours" },
    ],
    feel: "Every download was a commitment. You planned around it.",
    color: "#888",
  },
  {
    era: "1999 – 2004",
    name: "DSL / ISDN",
    speed: "256–512 kbps",
    download: "32–64 KB/s",
    examples: [
      { thing: "A 3MB MP3 song", time: "50 seconds" },
      { thing: "A DVD movie", time: "16+ hours" },
      { thing: "A 10MB software file", time: "3 minutes" },
    ],
    feel: "Fast enough to feel like progress. Slow enough to stay humble.",
    color: "#fbb03b",
  },
  {
    era: "2004 – 2012",
    name: "Broadband",
    speed: "2–8 Mbps",
    download: "250 KB – 1 MB/s",
    examples: [
      { thing: "A 3MB MP3 song", time: "3–12 seconds" },
      { thing: "A DVD movie", time: "2–8 hours" },
      { thing: "A software update (500MB)", time: "8–30 minutes" },
    ],
    feel: "The internet felt instant for the first time. Streaming became real.",
    color: "#5eead4",
  },
  {
    era: "2012 – 2019",
    name: "Fast Broadband",
    speed: "25–100 Mbps",
    download: "3–12 MB/s",
    examples: [
      { thing: "A 3MB MP3 song", time: "Under 1 second" },
      { thing: "A 4K film (50GB)", time: "1–4 hours" },
      { thing: "A game (50GB)", time: "1–4 hours" },
    ],
    feel: "Speed stopped being a limitation. Content became the bottleneck.",
    color: "#a78bfa",
  },
  {
    era: "2019 – Present",
    name: "Gigabit / 5G",
    speed: "500 Mbps – 1 Gbps+",
    download: "60–125 MB/s",
    examples: [
      { thing: "A 3MB MP3 song", time: "Instant" },
      { thing: "A 4K film (50GB)", time: "7–14 minutes" },
      { thing: "A game (100GB)", time: "15–30 minutes" },
    ],
    feel: "Speed is invisible. We stopped thinking about it — and started expecting it.",
    color: "#4ade80",
  },
];

export default function SpeedArchiveSection() {
  return (
    <section
      id="speed-archive"
      data-testid="speed-archive-section"
      className="py-28 px-6 md:px-16 max-w-4xl mx-auto"
    >
      <div className="divider mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="label mb-4">Chapter 08</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
          The Speed Archive
        </h2>
        <p className="text-sm text-muted-foreground max-w-lg">
          What downloading used to feel like. Speed shaped behavior — patience, planning, and the art of waiting.
        </p>
      </motion.div>

      <div className="space-y-0 divide-y divide-border">
        {SPEEDS.map((s, i) => (
          <motion.div
            key={s.name}
            data-testid={`speed-era-${i}`}
            className="py-8 grid md:grid-cols-[200px_1fr] gap-8"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
          >
            {/* Left */}
            <div>
              <p className="font-mono text-xs text-muted-foreground/50 mb-1">{s.era}</p>
              <p className="text-sm font-medium text-foreground mb-1">{s.name}</p>
              <p className="font-mono text-lg font-medium" style={{ color: s.color }}>
                {s.speed}
              </p>
              <p className="font-mono text-xs text-muted-foreground/40 mt-0.5">
                ≈ {s.download}
              </p>
            </div>

            {/* Right */}
            <div>
              <div className="space-y-2 mb-4">
                {s.examples.map((ex) => (
                  <div key={ex.thing} className="flex items-baseline justify-between gap-4 text-xs">
                    <span className="text-muted-foreground">{ex.thing}</span>
                    <span className="font-mono text-muted-foreground/60 shrink-0">{ex.time}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs italic text-muted-foreground/50 border-l border-border pl-3">
                {s.feel}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
