import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, X, ArrowLeft } from "lucide-react";

interface Term {
  word: string;
  era: string;
  definition: string;
  example?: string;
  status: "extinct" | "evolved" | "alive";
}

const TERMS: Term[] = [
  { word: "Surfing the web", era: "1994–2005", definition: "Browsing the internet in a casual, exploratory way — following links without a clear destination. The word 'surfing' implied speed, spontaneity, and riding something bigger than yourself.", example: "\"I was just surfing the web and found this amazing page about origami.\"", status: "extinct" },
  { word: "Netizen", era: "1995–2008", definition: "A citizen of the internet. Someone who participated in online communities and took the culture of the web seriously. Implied both membership and responsibility.", status: "extinct" },
  { word: "Webmaster", era: "1994–2012", definition: "The person responsible for maintaining a website. In the early web, one person built, designed, wrote, and managed everything. The webmaster was architect, writer, and janitor.", example: "\"Contact the webmaster if you have questions.\"", status: "extinct" },
  { word: "Ping me", era: "1998–2015", definition: "Originally from network diagnostics — to 'ping' was to send a test packet and wait for a response. Used colloquially to mean 'send me a message on AIM/MSN/ICQ when you're online.'", example: "\"Ping me on AIM when you get home.\"", status: "evolved" },
  { word: "You've got mail", era: "1996–2005", definition: "The AOL audio notification that announced a new email. Heard billions of times through dial-up static. Became a cultural touchstone — enough to name a 1998 film.", status: "extinct" },
  { word: "Away message", era: "1997–2012", definition: "A short status update left on AIM, MSN, or Yahoo Messenger when you stepped away from your computer. People crafted these carefully — song lyrics, inside jokes, emotional subtext. The first form of personal broadcasting.", example: "**away:** @ the library. back l8r. don't wait up.", status: "extinct" },
  { word: "Flame war", era: "1995–2015", definition: "A heated online argument that escalates beyond the original topic. Flame wars were the native language of Usenet, forums, and comment sections. Preceded the term 'ratio'.", status: "evolved" },
  { word: "Lurker", era: "1994–present", definition: "Someone who reads a forum or community without ever posting. Lurking was considered respectful — you learned the culture before speaking. Still used today.", status: "alive" },
  { word: "Troll", era: "1992–present", definition: "Originally someone who posted deliberately provocative messages to disrupt a conversation — like fishing with a troll line, slowly dragging bait. Over time the definition shifted to anyone being offensive online.", status: "alive" },
  { word: "BRB", era: "1996–2015", definition: "Be Right Back. The polite way to step away from an IM conversation. Required because being offline was a state you announced — not a default.", example: "\"brb, mom's calling for dinner\"", status: "extinct" },
  { word: "ASL", era: "1996–2008", definition: "Age / Sex / Location. The universal opening line of stranger chat rooms. A shorthand ritual of self-disclosure in a world before profiles.", example: "\"ASL?\" — every chat room, 1999", status: "extinct" },
  { word: "Dial up", era: "1993–2006", definition: "Connecting to the internet via a telephone line and modem. The modem produced a distinctive screech of handshake tones. You could not use the phone and the internet simultaneously.", status: "extinct" },
  { word: "Bandwidth", era: "1995–present", definition: "The capacity of a network connection, measured in bits per second. In the dial-up era, 'bandwidth' was a precious, finite resource you rationed carefully. Still used technically, now also used metaphorically.", example: "\"I don't have the bandwidth for this.\"", status: "alive" },
  { word: "Hit counter", era: "1995–2005", definition: "A visible counter on a website showing how many times it had been viewed. Often a GIF. An early, honest, slightly obsessive form of analytics. No filters, no sessions — just a number going up.", status: "extinct" },
  { word: "Guestbook", era: "1995–2005", definition: "A form on a website where visitors could leave a message, their name, and their website URL. The comment section before comment sections. Mostly signed by strangers saying 'nice site!'", status: "extinct" },
  { word: "Under construction", era: "1994–2003", definition: "A GIF of a flashing hard hat, placed on a webpage to indicate it wasn't finished yet. Used everywhere, finished nowhere. The internet's most honest message.", status: "extinct" },
  { word: "Screensaver", era: "1988–2010", definition: "An animated program that ran when the computer was idle, to prevent screen burn-in. Flying toasters, mazes, star fields. Later became purely decorative. Smartphones eliminated the need entirely.", status: "extinct" },
  { word: "E-mail", era: "1990–present", definition: "Originally written with a hyphen to clarify the 'electronic' prefix. The hyphen was quietly dropped sometime in the 2000s. Email remains, but the hyphen died with the early internet era.", status: "evolved" },
  { word: "Download speeds", era: "1994–present", definition: "Before streaming, you downloaded first and consumed later. 'Download speeds' was how you measured patience. Every kilobyte was accounted for, estimated, and waited upon.", status: "alive" },
  { word: "Handle", era: "1994–present", definition: "A username or online alias. Chosen carefully in the early internet — your handle was your identity, your brand, and your reputation in a world where no one used their real name.", example: "\"What's your handle on IRC?\"", status: "alive" },
  { word: "Newbie / n00b", era: "1995–2015", definition: "Someone new to an online community. 'Newbie' was neutral; 'n00b' was leet speak and implied someone acting naively despite having been around. Communities had elaborate initiation rituals.", status: "evolved" },
  { word: "Leet speak (1337)", era: "1997–2010", definition: "A system of substituting letters with numbers or symbols: 'elite' became '3l1t3'. Born in early hacker and gamer culture, it spread to general internet slang before becoming a self-parody.", example: "\"1 4m s0 1337\" (I am so leet)", status: "extinct" },
  { word: "Warez", era: "1993–2005", definition: "Pirated software, games, or media distributed on early internet forums, FTP servers, and IRC channels. A whole underground economy with its own etiquette, ranks, and release groups.", status: "extinct" },
  { word: "Portal", era: "1996–2008", definition: "A website designed to be your starting point for everything — Yahoo!, AOL, MSN. The portal tried to be the internet's front door. Google made the concept obsolete by making search the front door.", status: "extinct" },
  { word: "Bookmark", era: "1993–present", definition: "Saving a website URL so you could return to it. In the early web, bookmarks were treasured — you might never find that page again. Now barely used. The internet became searchable enough to stop saving.", status: "alive" },
];

const STATUS_LABEL: Record<Term["status"], string> = {
  extinct: "Extinct",
  evolved: "Evolved",
  alive: "Still used",
};
const STATUS_COLOR: Record<Term["status"], string> = {
  extinct: "status-dead",
  evolved: "status-archived",
  alive: "status-alive",
};

const STATUS_FILTERS = ["All", "Extinct", "Evolved", "Still used"];

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const visible = useMemo(() => {
    const q = query.toLowerCase();
    return TERMS.filter((t) => {
      const matchStatus =
        statusFilter === "All" ||
        STATUS_LABEL[t.status] === statusFilter;
      const matchQ =
        !q ||
        t.word.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.era.toLowerCase().includes(q);
      return matchStatus && matchQ;
    }).sort((a, b) => a.word.localeCompare(b.word));
  }, [query, statusFilter]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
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
          <span className="text-xs font-mono text-muted-foreground">Glossary</span>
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
            Glossary of Lost Terms
          </h1>
          <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
            Words, phrases, and rituals that defined life online — before they became
            extinct, evolved, or quietly faded into the background.
          </p>
        </motion.div>

        {/* Search + filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-10 space-y-4"
        >
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <input
              data-testid="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms, definitions, eras..."
              className="w-full bg-transparent border border-border rounded px-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
            />
            {query && (
              <button
                data-testid="btn-clear-glossary-search"
                onClick={() => setQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                data-testid={`glossary-filter-${f.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setStatusFilter(f)}
                className={`px-3 py-1 rounded text-xs font-mono border transition-all ${
                  statusFilter === f
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <p className="text-xs font-mono text-muted-foreground/50">
            {visible.length} term{visible.length !== 1 ? "s" : ""}
            {query ? ` matching "${query}"` : ""}
          </p>
        </motion.div>

        {/* Term list */}
        <div className="divide-y divide-border">
          {visible.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm text-muted-foreground">No terms found.</p>
              <button
                onClick={() => { setQuery(""); setStatusFilter("All"); }}
                className="mt-3 text-xs font-mono text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
              >
                Clear filters
              </button>
            </div>
          ) : (
            visible.map((t, i) => (
              <motion.div
                key={t.word}
                data-testid={`term-${t.word.toLowerCase().replace(/\s+/g, "-")}`}
                className="py-6"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.025, duration: 0.3 }}
              >
                <div className="flex items-start justify-between gap-4 mb-2 flex-wrap">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="text-sm font-medium text-foreground">{t.word}</span>
                    <span className="font-mono text-xs text-muted-foreground/40">{t.era}</span>
                  </div>
                  <span className={`text-xs font-mono shrink-0 ${STATUS_COLOR[t.status]}`}>
                    {STATUS_LABEL[t.status]}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3 max-w-2xl">
                  {t.definition}
                </p>
                {t.example && (
                  <p className="text-xs font-mono text-muted-foreground/40 italic border-l border-border pl-3">
                    {t.example}
                  </p>
                )}
              </motion.div>
            ))
          )}
        </div>
      </main>

      <footer className="border-t border-border mt-16">
        <div className="max-w-5xl mx-auto px-6 md:px-16 py-8 flex items-center justify-between">
          <span className="text-xs font-mono text-muted-foreground/40">Before AI · Glossary</span>
          <a href="/" className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
            Back to archive
          </a>
        </div>
      </footer>
    </div>
  );
}
