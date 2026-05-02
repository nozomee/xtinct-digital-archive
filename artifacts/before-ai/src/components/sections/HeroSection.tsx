import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const WORDS = [
  "Stack Overflow",
  "Wikipedia",
  "Yahoo Answers",
  "DeviantArt",
  "Winamp",
  "Notepad++",
  "GeoCities",
  "Adobe Flash",
  "IRC Chat",
];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[wordIndex];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && displayed === word) {
      t = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % WORDS.length);
    } else if (deleting) {
      t = setTimeout(() => setDisplayed((d) => d.slice(0, -1)), 40);
    } else {
      t = setTimeout(() => setDisplayed((d) => word.slice(0, d.length + 1)), 75);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, wordIndex]);

  const fade = {
    hidden: { opacity: 0, y: 16 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" },
    }),
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-4xl mx-auto"
    >
      <motion.p
        className="label mb-10"
        custom={0}
        initial="hidden"
        animate="show"
        variants={fade}
      >
        Digital Archive — Est. 2024
      </motion.p>

      <motion.h1
        className="text-5xl md:text-7xl font-light leading-[1.08] tracking-tight text-foreground mb-8"
        custom={1}
        initial="hidden"
        animate="show"
        variants={fade}
      >
        Before AI,
        <br />
        <span className="text-foreground/50">we searched.</span>
      </motion.h1>

      <motion.p
        className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-6"
        custom={2}
        initial="hidden"
        animate="show"
        variants={fade}
      >
        A digital archive of the websites, forums, and tools that built the
        internet before prompts replaced curiosity.
      </motion.p>

      <motion.p
        className="font-mono text-sm text-muted-foreground/60 mb-14"
        custom={3}
        initial="hidden"
        animate="show"
        variants={fade}
      >
        Preserving{" "}
        <span className="accent tw-cursor">{displayed}</span>
      </motion.p>

      <motion.div
        className="flex flex-wrap gap-3"
        custom={4}
        initial="hidden"
        animate="show"
        variants={fade}
      >
        <a
          href="#timeline"
          data-testid="btn-explore-archive"
          className="px-5 py-2.5 rounded text-sm font-medium bg-foreground text-background hover:opacity-80 transition-opacity"
        >
          Explore the Archive
        </a>
        <a
          href="#quiz"
          data-testid="btn-discover-era"
          className="px-5 py-2.5 rounded text-sm font-medium border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          Discover Your Era
        </a>
      </motion.div>
    </section>
  );
}
