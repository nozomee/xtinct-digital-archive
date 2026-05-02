import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp } from "lucide-react";

interface Memory {
  id: number;
  platform: string;
  year: string;
  username: string;
  memory: string;
  votes: number;
}

const SEED: Memory[] = [
  { id: 1, platform: "Stack Overflow", year: "2011", username: "devghost_88", memory: "I was 16 and stayed up until 3am trying to center a div. Posted my first question, woke up to three answers. One had a JSFiddle that actually worked. That was the moment I thought — this is something special. People helping strangers in the middle of the night just because.", votes: 341 },
  { id: 2, platform: "Winamp", year: "2002", username: "skinmaster_k", memory: "I spent an entire weekend making a custom Winamp skin in Photoshop. Spaceship theme, transparent corners. I felt like a god. My homepage said 'I made this.' The internet was small enough that you could be known for something.", votes: 218 },
  { id: 3, platform: "Wikipedia", year: "2007", username: "rabbit_hole_r", memory: "I went to look up the Battle of Thermopylae at 7pm. By midnight I'd read about Herodotus, ancient Persian currency, and somehow ended on the Strait of Gibraltar. I never closed the tab. I still think about that night.", votes: 512 },
  { id: 4, platform: "DeviantArt", year: "2004", username: "inkstainedsky", memory: "I posted my first digital painting and got 11 comments from strangers who said it was beautiful. I was 14. Nobody in my town knew I drew. The internet gave me a gallery before galleries existed.", votes: 387 },
  { id: 5, platform: "IRC", year: "1999", username: "mIRCman_prime", memory: "There was a channel called #linux-help. You'd type your problem and within minutes someone named 'h4x0r' would paste a command that fixed everything. No points. No reputation system. Just humans being helpful at 2am.", votes: 279 },
  { id: 6, platform: "Yahoo Answers", year: "2009", username: "question_kid", memory: "I asked 'what is existentialism' because I was too embarrassed to ask my teacher. Got three answers. One was from someone who'd thought about it for years and wrote three paragraphs that changed how I saw the world. I still don't know who they were.", votes: 445 },
  { id: 7, platform: "Notepad++", year: "2008", username: "notepad_loyalist", memory: "My first real coding job, I used Notepad++ for everything. No autocomplete. Just syntax highlighting and the knowledge that you had to understand what you were writing. It taught me more than any IDE ever did.", votes: 193 },
  { id: 8, platform: "Adobe Flash", year: "2003", username: "flashgames4life", memory: "There was a Flash game called 'Fancy Pants Adventure' I played every day one summer. Made by one person. No studio. No marketing. Pure creativity wrapped in a .swf on Newgrounds. That's the internet I miss.", votes: 623 },
];

export default function CommunityArchive() {
  const [memories, setMemories] = useState<Memory[]>(SEED);
  const [voted, setVoted] = useState<Set<number>>(new Set());
  const [form, setForm] = useState({ platform: "", year: "", memory: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sort, setSort] = useState<"votes" | "recent">("votes");

  const handleVote = (id: number) => {
    if (voted.has(id)) return;
    setMemories((m) => m.map((x) => x.id === id ? { ...x, votes: x.votes + 1 } : x));
    setVoted((v) => new Set([...v, id]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.platform || !form.memory) return;
    setSubmitted(true);
    setTimeout(() => { setForm({ platform: "", year: "", memory: "" }); setSubmitted(false); }, 3000);
  };

  const sorted = [...memories].sort((a, b) => sort === "votes" ? b.votes - a.votes : b.id - a.id);

  return (
    <section
      id="community"
      data-testid="community-section"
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
        <p className="label mb-4">Chapter 06</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight">
          Community Archive
        </h2>
        <p className="text-sm text-muted-foreground mt-4 max-w-lg">
          Preservation is a collective act. These are the memories that built us.
        </p>
      </motion.div>

      {/* Sort */}
      <div className="flex gap-2 mb-8">
        {(["votes", "recent"] as const).map((s) => (
          <button
            key={s}
            data-testid={`sort-${s}`}
            onClick={() => setSort(s)}
            className={`px-3 py-1 rounded text-xs font-mono border transition-all ${
              sort === s
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {s === "votes" ? "Most loved" : "Most recent"}
          </button>
        ))}
      </div>

      {/* Memory list */}
      <div className="divide-y divide-border mb-20">
        {sorted.map((m, i) => (
          <motion.div
            key={m.id}
            data-testid={`memory-card-${m.id}`}
            className="py-6 flex gap-6 items-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-xs font-mono text-foreground">{m.platform}</span>
                <span className="text-xs text-muted-foreground/40 font-mono">{m.year}</span>
                <span className="text-xs text-muted-foreground/40">@{m.username}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.memory}</p>
            </div>
            <button
              data-testid={`vote-btn-${m.id}`}
              onClick={() => handleVote(m.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-mono transition-all shrink-0 ${
                voted.has(m.id)
                  ? "border-foreground/30 text-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              }`}
            >
              <ThumbsUp size={11} />
              {m.votes}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Submit form */}
      <div className="border border-border rounded p-8">
        <p className="text-sm font-medium text-foreground mb-1">Preserve a memory</p>
        <p className="text-xs text-muted-foreground mb-6">
          What website or community shaped how you think about the internet?
        </p>

        {submitted ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm accent font-mono"
          >
            Memory preserved. Thank you.
          </motion.p>
        ) : (
          <form onSubmit={handleSubmit} data-testid="memory-form" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label block mb-1.5">Platform</label>
                <input
                  data-testid="input-platform"
                  type="text"
                  value={form.platform}
                  onChange={(e) => setForm((f) => ({ ...f, platform: e.target.value }))}
                  placeholder="e.g. Stack Overflow"
                  className="w-full bg-transparent border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-foreground/30 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="label block mb-1.5">Year</label>
                <input
                  data-testid="input-year"
                  type="text"
                  value={form.year}
                  onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                  placeholder="e.g. 2008"
                  className="w-full bg-transparent border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-foreground/30 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="label block mb-1.5">Your memory</label>
              <textarea
                data-testid="input-memory"
                value={form.memory}
                onChange={(e) => setForm((f) => ({ ...f, memory: e.target.value }))}
                placeholder="Tell us about a moment, a discovery, or a community that changed how you saw the web..."
                rows={4}
                className="w-full bg-transparent border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-foreground/30 transition-colors resize-none"
                required
              />
            </div>
            <button
              data-testid="btn-submit-memory"
              type="submit"
              className="px-5 py-2 rounded bg-foreground text-background text-sm font-medium hover:opacity-80 transition-opacity"
            >
              Add to the archive
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
