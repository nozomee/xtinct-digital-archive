import { motion } from "framer-motion";

export default function FooterSection() {
  return (
    <footer
      data-testid="footer-section"
      className="py-28 px-6 md:px-16 max-w-4xl mx-auto"
    >
      <div className="divider mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-3xl md:text-5xl font-light tracking-tight text-foreground leading-[1.15] mb-10 max-w-2xl">
          "The internet was once explored,
          not generated."
        </p>

        <p className="text-sm text-muted-foreground max-w-md leading-relaxed mb-16">
          This archive exists to remember what searching felt like — the hunt,
          the community, the serendipity. The beautiful inefficiency of human
          curiosity.
        </p>

        <nav className="flex flex-wrap gap-6 mb-16">
          {[
            { label: "Hero", href: "#hero" },
            { label: "Timeline", href: "#timeline" },
            { label: "Hall of Fame", href: "#hall-of-fame" },
            { label: "Comparison", href: "#comparison" },
            { label: "Quiz", href: "#quiz" },
            { label: "Archive", href: "#community" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              data-testid={`footer-link-${label.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="divider mb-8" />

        <div className="flex items-center justify-between flex-wrap gap-4">
          <span className="text-xs font-mono text-muted-foreground/40">Before AI · Digital Archive</span>
          <span className="text-xs font-mono text-muted-foreground/40">
            {new Date().getFullYear()}
          </span>
        </div>
      </motion.div>
    </footer>
  );
}
