import { motion } from "framer-motion";

const PAIRS = [
  {
    before: { label: "Stack Overflow", text: "You typed a desperate question into Google. You followed six blue links. Found a thread from 2011. Someone named 'jezreel_dev' had solved your exact problem. 247 upvotes. You bookmarked it." },
    after: { label: "ChatGPT", text: "You describe the problem in natural language. A response appears in two seconds, perfectly formatted. It works. It doesn't have a soul." },
  },
  {
    before: { label: "Wikipedia rabbit holes", text: "You looked up one thing at 7pm. By midnight you'd learned about the Byzantine Empire, the origin of 'serendipity', and a satellite that crashed into the moon in 1959. None of it was planned." },
    after: { label: "AI summaries", text: "You ask. A paragraph appears. Correct. Contained. The links are gone. The footnotes are gone. The tangents are gone. You got the answer. Nothing more." },
  },
  {
    before: { label: "Forum research", text: "Before you could post, you searched. Someone had asked something similar in 2014. Twenty people argued about it. One wrote a 4,000 word answer. You read every word." },
    after: { label: "Prompting", text: "\"Explain nginx WebSocket proxying with SSL for a beginner.\" The answer arrives before you finish reading back the question." },
  },
  {
    before: { label: "Manual coding research", text: "Six tabs. Three Stack Overflow threads. Official docs. A YouTube tutorial from 2016. A blog post from someone in Brazil who taught you something new by accident." },
    after: { label: "AI generation", text: "You describe what you want. The code appears. It works. You don't fully know how. You tell yourself you'll look it up later." },
  },
];

export default function ComparisonSection() {
  return (
    <section
      id="comparison"
      data-testid="comparison-section"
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
        <p className="label mb-4">Chapter 04</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight">
          Human Web / AI Era
        </h2>
        <p className="text-sm text-muted-foreground mt-4 max-w-lg">
          Not a judgment. An honest look at what changed — and what we traded for speed.
        </p>
      </motion.div>

      {/* Column headers */}
      <div className="grid grid-cols-2 gap-8 mb-2">
        <p className="label">Before AI</p>
        <p className="label">After AI</p>
      </div>
      <div className="divider mb-8" />

      <div className="space-y-0 divide-y divide-border">
        {PAIRS.map((pair, i) => (
          <motion.div
            key={i}
            data-testid={`comparison-${i}`}
            className="grid grid-cols-2 gap-8 py-8"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
          >
            <div>
              <p className="text-xs font-mono text-muted-foreground/60 mb-2">{pair.before.label}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{pair.before.text}</p>
            </div>
            <div>
              <p className="text-xs font-mono text-muted-foreground/40 mb-2">{pair.after.label}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{pair.after.text}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-14 border-l-2 border-border pl-5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm text-muted-foreground italic leading-relaxed">
          "We didn't lose the internet. We traded the journey for the destination.
          The answer was never really the point."
        </p>
      </motion.div>
    </section>
  );
}
