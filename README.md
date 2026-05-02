# Xtinct — Digital Archive

> *A digital archive of the websites, forums, and tools that built the internet before prompts replaced curiosity.*

![Xtinct — Before AI](screenshots/homepage.jpg)

---

## About

**Xtinct** is a minimalist dark-mode archive preserving the memory of the pre-AI internet. It documents the legendary platforms, lost terms, browser wars, and dial-up speeds that shaped how a generation discovered, created, and connected online.

Built as a love letter to the internet before it became a prompt box.

---

## Pages

| Route | Description |
|---|---|
| `/` | Main archive — scrollable one-page experience |
| `/hall-of-fame` | All 20 legendary platforms with search, filters, Wayback links |
| `/glossary` | 25 lost internet terms — searchable, filterable by status |

---

## Sections

- **Hero** — The archive's opening statement
- **Timeline** — Key moments in internet history
- **Hall of Fame** — 20 legendary platforms (Stack Overflow, GeoCities, Flash, AltaVista, and more)
- **Before vs After AI** — Side-by-side comparison of how things changed
- **Which Era Built You?** — A 4-question identity quiz
- **Community Archive** — Preserved memories from the early web
- **Browser Wars** — Mosaic → Netscape → IE → Firefox → Chrome
- **Speed Archive** — What downloading used to feel like (56k to gigabit)

---

## Stack

- **React + Vite** — Frontend framework
- **TypeScript** — Type safety
- **Tailwind CSS v4** — Styling
- **Framer Motion** — Animations
- **Wouter** — Client-side routing
- **pnpm workspaces** — Monorepo structure

---

## Features

- Minimalist dark-mode design (`#0a0a0a` background, single teal accent `#5eead4`)
- Sticky navigation bar with scroll-activated reveal
- Reading progress indicator
- Platform search & category filters
- Wayback Machine links for dead/archived platforms
- Random Relic button — surfaces a random platform from the archive
- Quiz with copy-to-clipboard result sharing
- Glossary with Extinct / Evolved / Still used status badges

---

## Getting Started

```bash
pnpm install
pnpm --filter @workspace/before-ai run dev
```

---

*Made by [nozomee](https://github.com/nozomee)*
