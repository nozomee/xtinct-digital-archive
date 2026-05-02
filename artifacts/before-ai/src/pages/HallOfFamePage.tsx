import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Search, X, Shuffle, Archive } from "lucide-react";
import { PLATFORMS, CATEGORIES, type Status } from "@/data/platforms";

const STATUS_COLOR: Record<Status, string> = {
  Alive: "status-alive",
  Archived: "status-archived",
  Dead: "status-dead",
};

export default function HallOfFamePage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [randomHighlight, setRandomHighlight] = useState<string | null>(null);

  const visible = useMemo(() => {
    return PLATFORMS.filter((p) => {
      const matchCat = filter === "All" || p.category === filter;
      const q = query.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.legacy.toLowerCase().includes(q) ||
        p.replacedBy.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [query, filter]);

  const handleRandom = () => {
    const pool = filter === "All" ? PLATFORMS : PLATFORMS.filter((p) => p.category === filter);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setRandomHighlight(pick.name);
    setQuery("");
    // Scroll to it after a brief moment
    setTimeout(() => {
      const el = document.querySelector(`[data-platform="${pick.name}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
    setTimeout(() => setRandomHighlight(null), 3000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 md:px-16 py-4 flex items-center gap-6">
          <a
            href="/"
            data-testid="btn-back-home"
            className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            Back
          </a>
          <div className="h-4 w-px bg-border" />
          <span className="text-xs font-mono text-muted-foreground">Hall of Fame</span>
          <div className="ml-auto">
            <a
              href="/glossary"
              className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              Glossary →
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 md:px-16 py-16">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="label mb-4">Digital Archive</p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-4">
            Hall of Fame
          </h1>
          <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
            Every platform that shaped how billions of people discovered, created,
            and connected — before AI changed the equation.
          </p>
        </motion.div>

        {/* Search + filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-10 space-y-4"
        >
          {/* Search + random row */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <input
                data-testid="search-input"
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setRandomHighlight(null); }}
                placeholder="Search platforms, legacies, categories..."
                className="w-full bg-transparent border border-border rounded px-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
              />
              {query && (
                <button
                  data-testid="btn-clear-search"
                  onClick={() => setQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Random relic button */}
            <button
              data-testid="btn-random-relic"
              onClick={handleRandom}
              className="flex items-center gap-2 px-4 py-2.5 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all shrink-0"
              title="Surprise me"
            >
              <Shuffle size={13} />
              Random
            </button>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                data-testid={`filter-${c.toLowerCase()}`}
                onClick={() => setFilter(c)}
                className={`px-3 py-1 rounded text-xs font-mono border transition-all ${
                  filter === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="text-xs font-mono text-muted-foreground/50">
            {visible.length} platform{visible.length !== 1 ? "s" : ""}
            {query ? ` matching "${query}"` : ""}
            {filter !== "All" ? ` in ${filter}` : ""}
          </p>
        </motion.div>

        {/* Platform list */}
        <div className="divide-y divide-border">
          {visible.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center"
            >
              <p className="text-sm text-muted-foreground">No platforms found.</p>
              <button
                onClick={() => { setQuery(""); setFilter("All"); }}
                className="mt-3 text-xs font-mono text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
              >
                Clear filters
              </button>
            </motion.div>
          ) : (
            visible.map((p, i) => (
              <motion.div
                key={p.name}
                data-platform={p.name}
                data-testid={`platform-row-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                className={`py-6 grid grid-cols-[1fr_auto] gap-6 items-start transition-colors duration-700 ${
                  randomHighlight === p.name ? "bg-foreground/5 -mx-4 px-4 rounded" : ""
                }`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.025, duration: 0.3 }}
              >
                <div>
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <span className="text-sm font-medium text-foreground">{p.name}</span>
                    <span className="font-mono text-xs text-muted-foreground/40">{p.launched}</span>
                    <span className={`text-xs font-mono ${STATUS_COLOR[p.status]}`}>
                      {p.status}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground/30 border border-border rounded px-1.5 py-0.5">
                      {p.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2 max-w-xl">
                    {p.legacy}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="text-xs font-mono text-muted-foreground/40">
                      Peak: {p.peak}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground/40">
                      Replaced by: {p.replacedBy}
                    </span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-2 pt-0.5 shrink-0">
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`visit-link-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
                    >
                      Visit
                      <ExternalLink size={11} />
                    </a>
                  ) : (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-border/40 text-xs font-mono text-muted-foreground/30 cursor-not-allowed">
                      Offline
                    </span>
                  )}

                  {/* Wayback Machine link for dead/archived */}
                  {p.archiveUrl && (
                    <a
                      href={p.archiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`archive-link-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-border/50 text-xs font-mono text-muted-foreground/50 hover:text-muted-foreground hover:border-border transition-all"
                      title="View on Wayback Machine"
                    >
                      <Archive size={11} />
                      Archive
                    </a>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-5xl mx-auto px-6 md:px-16 py-8 flex items-center justify-between">
          <span className="text-xs font-mono text-muted-foreground/40">Before AI · Hall of Fame</span>
          <a
            href="/"
            className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            Back to archive
          </a>
        </div>
      </footer>
    </div>
  );
}
