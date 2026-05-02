import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ERAS = [
  {
    id: "discovery",
    period: "1998 – 2005",
    name: "Discovery Era",
    description:
      "Dial-up modems, Angelfire pages, and the thrill of finding anything at all. The internet was a frontier — vast, unindexed, and genuinely surprising. You bookmarked obsessively because you might never find it again.",
    platforms: ["AltaVista", "Yahoo!", "GeoCities", "Napster", "Ask Jeeves", "ICQ", "Hotmail"],
    note: "When finding something felt like discovering it.",
  },
  {
    id: "forum",
    period: "2006 – 2012",
    name: "Forum & Community Era",
    description:
      "Stack Overflow launched and changed programming forever. Wikipedia proved collective knowledge works. Forums built real expertise — reputation earned through participation, not follower counts. The upvote was a form of peer review.",
    platforms: ["Stack Overflow", "Reddit", "Wikipedia", "Digg", "phpBB forums", "IRC", "Tumblr"],
    note: "When trust was earned, not bought.",
  },
  {
    id: "creator",
    period: "2013 – 2019",
    name: "Creator Internet Era",
    description:
      "YouTube became a career. GitHub became the portfolio. DeviantArt housed a generation of digital artists. The internet democratized publishing — and then monetized it. Anyone with a keyboard could reach a global audience.",
    platforms: ["YouTube", "GitHub", "Twitter", "Medium", "SoundCloud", "DeviantArt", "Twitch"],
    note: "When the internet became a stage for everyone.",
  },
  {
    id: "modern",
    period: "2020 – Pre-AI",
    name: "Modern Human Web",
    description:
      "Discord replaced forums. Notion replaced notebooks. The pandemic put everything online. The human internet was at its most connected, most creative, most chaotic — right before everything shifted.",
    platforms: ["Discord", "TikTok", "Notion", "Figma", "Substack", "Clubhouse", "Roam Research"],
    note: "Peak human internet. On the edge of change.",
  },
  {
    id: "prompt",
    period: "2022 – Present",
    name: "The Prompt Era",
    description:
      "ChatGPT arrived in November 2022. Forums quieted. Stack Overflow traffic dropped. Wikipedia referrals fell. The search ended. We stopped wandering the internet and started asking it questions.",
    platforms: ["ChatGPT", "Claude", "Copilot", "Perplexity", "Midjourney", "Cursor"],
    note: "The answer arrives instantly. The journey is gone.",
    faded: true,
  },
];

export default function TimelineSection() {
  const [active, setActive] = useState("forum");
  const era = ERAS.find((e) => e.id === active)!;

  return (
    <section
      id="timeline"
      data-testid="timeline-section"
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
        <p className="label mb-4">Chapter 02</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
          The Lost Internet Timeline
        </h2>
      </motion.div>

      {/* Era tabs */}
      <div className="flex flex-wrap gap-2 mb-12">
        {ERAS.map((e) => (
          <button
            key={e.id}
            data-testid={`era-tab-${e.id}`}
            onClick={() => setActive(e.id)}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-all border ${
              active === e.id
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
            } ${e.faded ? "opacity-50" : ""}`}
          >
            {e.period}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h3 className="text-xl font-medium text-foreground mb-3">{era.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {era.description}
              </p>
              <p className="text-xs font-mono text-muted-foreground/60 italic border-l border-border pl-4">
                {era.note}
              </p>
            </div>

            <div>
              <p className="label mb-4">Defining Platforms</p>
              <div className="flex flex-wrap gap-2">
                {era.platforms.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1.5 rounded text-xs font-mono border border-border text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
