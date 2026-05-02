import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { PLATFORMS, CATEGORIES, type Status } from "@/data/platforms";

const STATUS_COLOR: Record<Status, string> = {
  Alive: "status-alive",
  Archived: "status-archived",
  Dead: "status-dead",
};

export default function HallOfFame() {
  const [filter, setFilter] = useState("All");

  const visible = (filter === "All" ? PLATFORMS : PLATFORMS.filter((p) => p.category === filter))
    .slice(0, 8);

  return (
    <section
      id="hall-of-fame"
      data-testid="hall-of-fame-section"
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
        <p className="label mb-4">Chapter 03</p>

        {/* Title row with big redirect icon */}
        <div className="flex items-start justify-between gap-6 mb-4">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight">
            Hall of Fame
          </h2>

          <a
            href="/hall-of-fame"
            data-testid="btn-open-hall-of-fame"
            className="group flex items-center justify-center w-12 h-12 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-all shrink-0 mt-1"
            title="Open full Hall of Fame"
          >
            <ArrowUpRight
              size={22}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <p className="text-sm text-muted-foreground max-w-lg">
          Legendary platforms that shaped digital civilization. Their influence
          outlasts their traffic.{" "}
          <a
            href="/hall-of-fame"
            data-testid="link-view-all"
            className="accent underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            View all {PLATFORMS.length} platforms
          </a>
        </p>
      </motion.div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            data-testid={`filter-${c.toLowerCase()}`}
            onClick={() => setFilter(c)}
            className={`px-3 py-1 rounded text-xs font-mono border transition-all ${
              filter === c
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          className="divide-y divide-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {visible.map((p, i) => (
            <motion.div
              key={p.name}
              data-testid={`hall-card-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="py-5 grid grid-cols-[1fr_auto] gap-6 items-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <div>
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <span className="text-sm font-medium text-foreground">{p.name}</span>
                  <span className="font-mono text-xs text-muted-foreground/40">{p.launched}</span>
                  <span className={`text-xs font-mono ${STATUS_COLOR[p.status]}`}>
                    {p.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-1.5 max-w-lg">
                  {p.legacy}
                </p>
                <p className="text-xs text-muted-foreground/40 font-mono">
                  Replaced by: {p.replacedBy}
                </p>
              </div>

              {/* Visit link */}
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`visit-link-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all shrink-0"
                >
                  Visit
                  <ExternalLink size={11} />
                </a>
              ) : (
                <span className="px-3 py-1.5 rounded border border-border/30 text-xs font-mono text-muted-foreground/25 shrink-0 cursor-not-allowed">
                  Offline
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* See all */}
      <motion.div
        className="mt-8 pt-8 border-t border-border"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <a
          href="/hall-of-fame"
          data-testid="btn-see-all-platforms"
          className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors group"
        >
          See all {PLATFORMS.length} platforms
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </motion.div>
    </section>
  );
}
