import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BROWSERS = [
  {
    id: "mosaic",
    name: "Mosaic",
    years: "1993 – 1997",
    tagline: "The browser that invented browsing.",
    description:
      "NCSA Mosaic was the first browser to display images inline with text. Before it, the web was text-only. After it, the internet had a face. Created by Marc Andreessen at 22.",
    share: "First",
    color: "#888",
    fact: "Mosaic introduced the concept of clicking an image as a link.",
  },
  {
    id: "netscape",
    name: "Netscape Navigator",
    years: "1994 – 2008",
    tagline: "The browser that launched an industry.",
    description:
      "Netscape dominated the early web with 90% market share. It pioneered JavaScript, SSL, and cookies. Its IPO in 1995 started the dot-com boom. Microsoft's response changed everything.",
    share: "90% (1995)",
    color: "#4a9b3f",
    fact: "Netscape's IPO in August 1995 is widely credited with starting the dot-com era.",
  },
  {
    id: "ie",
    name: "Internet Explorer",
    years: "1995 – 2022",
    tagline: "The browser that won the war and lost the peace.",
    description:
      "Microsoft bundled IE with Windows and crushed Netscape in the first browser war. By 2002 it had 96% of the market. Then it stagnated. A generation of web developers never forgave it for IE6.",
    share: "96% (2002)",
    color: "#0078d4",
    fact: "IE6 was so dominant and so broken that 'Make it work in IE6' became its own job description.",
  },
  {
    id: "firefox",
    name: "Firefox",
    years: "2004 – present",
    tagline: "The browser that reminded everyone why competition matters.",
    description:
      "Firefox was born from the ruins of Netscape. It brought tabbed browsing to the masses, introduced browser extensions, and broke IE's monopoly. It showed that open source could win.",
    share: "32% (2010)",
    color: "#ff9500",
    fact: "Firefox's launch was funded by a community campaign — 10,000 people paid for a two-page New York Times ad.",
  },
  {
    id: "chrome",
    name: "Google Chrome",
    years: "2008 – present",
    tagline: "The browser that became the operating system.",
    description:
      "Chrome launched with a comic book explaining its architecture. It was fast, minimal, and had V8 — a JavaScript engine that rewrote what web apps could do. It now runs over 65% of all web traffic.",
    share: "65%+ (today)",
    color: "#4285f4",
    fact: "Chrome's V8 JavaScript engine made Node.js possible, changing server-side development forever.",
  },
];

export default function BrowserTimelineSection() {
  const [active, setActive] = useState("firefox");
  const browser = BROWSERS.find((b) => b.id === active)!;

  return (
    <section
      id="browser-history"
      data-testid="browser-history-section"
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
        <p className="label mb-4">Chapter 07</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4">
          The Browser Wars
        </h2>
        <p className="text-sm text-muted-foreground max-w-lg">
          Five browsers. Thirty years. The window through which humanity accessed everything.
        </p>
      </motion.div>

      {/* Browser selector */}
      <div className="flex flex-wrap gap-2 mb-12">
        {BROWSERS.map((b) => (
          <button
            key={b.id}
            data-testid={`browser-tab-${b.id}`}
            onClick={() => setActive(b.id)}
            className={`px-3 py-1.5 rounded text-xs font-mono border transition-all ${
              active === b.id
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {b.name}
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
          className="grid md:grid-cols-2 gap-10"
        >
          <div>
            <div className="flex items-baseline gap-3 mb-2">
              <h3 className="text-xl font-medium">{browser.name}</h3>
              <span className="font-mono text-xs text-muted-foreground">{browser.years}</span>
            </div>
            <p className="text-sm italic text-muted-foreground mb-4">
              "{browser.tagline}"
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {browser.description}
            </p>
            <div className="border-l border-border pl-4">
              <p className="text-xs font-mono text-muted-foreground/60 italic">
                {browser.fact}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="border border-border rounded p-5">
              <p className="label mb-2">Peak Market Share</p>
              <p
                className="text-3xl font-light"
                style={{ color: browser.color }}
              >
                {browser.share}
              </p>
            </div>

            {/* Visual timeline bar */}
            <div className="border border-border rounded p-5">
              <p className="label mb-4">Browser eras</p>
              <div className="space-y-2">
                {BROWSERS.map((b) => (
                  <div key={b.id} className="flex items-center gap-3">
                    <span
                      className="font-mono text-xs w-24 shrink-0"
                      style={{ color: active === b.id ? b.color : undefined }}
                    >
                      {b.name.split(" ")[0]}
                    </span>
                    <div className="flex-1 h-px bg-border relative">
                      <div
                        className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full"
                        style={{
                          background: b.color,
                          opacity: active === b.id ? 1 : 0.25,
                          left: `${Math.max(0, (parseInt(b.years) - 1993) * 3.3)}%`,
                          width: `${(parseInt(b.years.split("–")[1] || "2024") - parseInt(b.years)) * 3.3}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-mono text-xs text-muted-foreground/40">1993</span>
                <span className="font-mono text-xs text-muted-foreground/40">Today</span>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
