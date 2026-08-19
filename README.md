# ⚡ SyncFlow — Premium Landing Page

> **Acdyon Technologies Engineering Frontend Challenge — Part 2 Submission**

SyncFlow is an asynchronous daily standup platform designed to replace chaotic 30-minute video meetings with simple, flow-friendly daily updates.

---

## 🚀 Live Demo & Repo

- **Live Deployment:** [Deploy to Vercel/Netlify]
- **GitHub Repository:** [https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page](https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page)
- **Decision Log:** See [`DECISIONS.md`](./DECISIONS.md) for architectural trade-offs, ingestion strategies, and AI tool usage breakdown.

---

## 🛠️ Tech Stack & Dependencies

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS (v4 with CSS-based `@variant dark` class strategy)
- **Icons:** Lucide React (`lucide-react`)
- **Motion:** Framer Motion (`framer-motion`)

---

## ✨ Features & Challenge Requirements

- ** Hero Section:** Headline with accent highlighting, value proposition, version pill badge, and interactive primary/secondary CTAs.
- ** Show, Don't Tell Product Showcase:** Pure CSS/Tailwind mock dashboard card featuring a macOS-style window chrome, standup updates, and team completion progress bar.
- ** Honest Social Proof:** Strict compliance with the "no fake testimonials, no inflated counts, no fake logos" constraint — using transparent, compelling copy (*"42 teams... 2.5 hours saved per week"*).
- ** All-or-Nothing Dark Mode:** Class-based dark mode toggle persisted to `localStorage` with OS preference fallback. Every background, border, text, and shadow color adapts smoothly.
- ** Responsive Engineering:** Zero horizontal scroll guaranteed across all viewports (`390px` mobile to `1440px+` desktop) via root `overflow-x-hidden`. Touch targets exceed 44px min height.
- ** Restrained Motion:** Exactly two meaningful animations (Hero load entrance + Showcase scroll reveal).
- ** 🎮 Bonus Easter Egg:** Silent Konami Code listener (`↑ ↑ ↓ ↓ ← → ← → B A`). Transforms the primary CTA into retro hacker neon green (`#00ff00`) and logs a styled DevTools console message.

---

## 🚦 Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page.git
   cd syncflow-homepage
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000).
