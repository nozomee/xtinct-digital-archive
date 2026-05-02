import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";

const QUESTIONS = [
  {
    id: "q1",
    question: "How did you first learn to navigate the web?",
    options: [
      { label: "GeoCities pages, HTML books, pure trial and error", era: "1998" },
      { label: "Forum threads, Stack Overflow, and long Google searches", era: "2010" },
      { label: "YouTube tutorials and GitHub repos", era: "2015" },
      { label: "Discord servers and short-form video", era: "2020" },
    ],
  },
  {
    id: "q2",
    question: "When you hit a bug, you...",
    options: [
      { label: "Searched AltaVista and hoped someone had the same problem", era: "1998" },
      { label: "Posted on a forum and waited, sometimes days", era: "2010" },
      { label: "Googled it, adapted a blog post from 2012", era: "2015" },
      { label: "Opened an AI chatbot and described the issue", era: "2020" },
    ],
  },
  {
    id: "q3",
    question: "What did online music mean to you?",
    options: [
      { label: "Winamp skins and MP3s from Napster", era: "1998" },
      { label: "Last.fm scrobbling and forum recommendations", era: "2010" },
      { label: "SoundCloud discoveries and YouTube rabbit holes", era: "2015" },
      { label: "Algorithm-fed playlists that knew your mood", era: "2020" },
    ],
  },
  {
    id: "q4",
    question: "Where did you express yourself creatively?",
    options: [
      { label: "GeoCities, DeviantArt, hand-coded HTML pages", era: "1998" },
      { label: "Tumblr, Reddit, deviantArt communities", era: "2010" },
      { label: "Twitter threads, GitHub, Medium longform", era: "2015" },
      { label: "Short video, Notion portfolios, Figma files", era: "2020" },
    ],
  },
];

const RESULTS: Record<string, { title: string; platforms: string[]; summary: string }> = {
  "1998": {
    title: "The Discovery Era",
    platforms: ["GeoCities", "Napster", "AltaVista", "Winamp", "IRC"],
    summary:
      "You were shaped by the wild west of the internet. Dial-up modems, blinking cursors, pages that took minutes to load. You learned patience and resourcefulness before they were considered virtues.",
  },
  "2010": {
    title: "The Forum Era",
    platforms: ["Stack Overflow", "Reddit", "Wikipedia", "Last.fm", "Tumblr"],
    summary:
      "You were shaped by communities. Reputation systems taught you that trust is earned. You still remember the satisfaction of a green checkmark and the right answer found after three hours of searching.",
  },
  "2015": {
    title: "The Creator Era",
    platforms: ["YouTube", "GitHub", "Twitter", "SoundCloud", "Medium"],
    summary:
      "You came of age when anyone could publish, ship, and reach an audience. You built in public before it was a brand strategy. The internet felt like the most level playing field in human history.",
  },
  "2020": {
    title: "The Modern Human Web",
    platforms: ["Discord", "TikTok", "Notion", "Spotify", "Figma"],
    summary:
      "You grew up with tools that just worked. Beautiful interfaces, instant answers, algorithmic discovery. You're fluent in the modern web — and you're watching AI reshape everything you know.",
  },
};

function majority(answers: string[]): string {
  const count: Record<string, number> = {};
  for (const a of answers) count[a] = (count[a] || 0) + 1;
  return Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
}

export default function QuizSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const pick = (era: string) => {
    const next = [...answers, era];
    if (step < QUESTIONS.length - 1) {
      setAnswers(next);
      setStep((s) => s + 1);
    } else {
      setAnswers(next);
      setResult(majority(next));
    }
  };

  const reset = () => { setStep(0); setAnswers([]); setResult(null); setCopied(false); };

  const copyResult = () => {
    if (!result) return;
    const res = RESULTS[result];
    const text = `I was forged by ${res.title} — ${res.platforms.join(", ")}.\n\nDiscover your internet era at Before AI.`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const res = result ? RESULTS[result] : null;

  return (
    <section
      id="quiz"
      data-testid="quiz-section"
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
        <p className="label mb-4">Chapter 05</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight">
          Which era built you?
        </h2>
        <p className="text-sm text-muted-foreground mt-4 max-w-lg">
          Four questions. No algorithm. Just memory.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key={`q-${step}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Progress */}
            <div className="flex items-center gap-3 mb-8">
              {QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className={`h-px flex-1 transition-all duration-300 ${
                    i <= step ? "bg-foreground/60" : "bg-border"
                  }`}
                />
              ))}
              <span className="font-mono text-xs text-muted-foreground shrink-0">
                {step + 1} / {QUESTIONS.length}
              </span>
            </div>

            <p className="text-lg md:text-xl font-light text-foreground mb-8 leading-relaxed">
              {QUESTIONS[step].question}
            </p>

            <div className="space-y-2">
              {QUESTIONS[step].options.map((opt, i) => (
                <button
                  key={opt.label}
                  data-testid={`quiz-option-${step}-${i}`}
                  onClick={() => pick(opt.era)}
                  className="w-full text-left px-4 py-3.5 rounded border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
                >
                  <span className="font-mono text-xs text-muted-foreground/40 mr-3">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            data-testid="quiz-result"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border border-border rounded p-8"
          >
            <p className="label mb-4">Your internet identity</p>
            <h3 className="text-2xl font-light text-foreground mb-4">{res!.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-lg">
              {res!.summary}
            </p>

            <div className="mb-8">
              <p className="label mb-3">Forged by</p>
              <div className="flex flex-wrap gap-2">
                {res!.platforms.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1 rounded font-mono text-xs border border-border text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <button
                data-testid="btn-copy-result"
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-green-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    Copy result
                  </>
                )}
              </button>

              <button
                data-testid="btn-retake-quiz"
                onClick={reset}
                className="text-xs font-mono text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
              >
                Retake quiz
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
