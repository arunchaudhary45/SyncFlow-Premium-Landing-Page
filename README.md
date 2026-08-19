<div align="center">

# ⚡ SyncFlow

### Kill the 30-minute standup. Keep the alignment.

[![Live on Vercel](https://img.shields.io/badge/%E2%96%B2_LIVE_DEMO-sync--flow--premium--landing--page.vercel.app-000?style=for-the-badge&logo=vercel&logoColor=white)](https://sync-flow-premium-landing-page.vercel.app/)

<br />

<a href="https://sync-flow-premium-landing-page.vercel.app/">
  <img src="https://img.shields.io/badge/Next.js-16.3-000?logo=next.js&logoColor=white" alt="Next.js" />
</a>
<a href="https://tailwindcss.com/">
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind" />
</a>
<a href="https://www.typescriptlang.org/">
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
</a>
<a href="https://www.framer.com/motion/">
  <img src="https://img.shields.io/badge/Framer_Motion-11.x-E841A0?logo=framer&logoColor=white" alt="Framer Motion" />
</a>

<br /><br />

> **Acdyon Technologies · Frontend Challenge · Part 2**
> <br/>*"Build It Like You Mean It"*

</div>

---

## What is this?

A production-grade landing page for **SyncFlow** — a fictional B2B SaaS that replaces daily standup *meetings* with async daily standup *updates*. Built as a submission for the Acdyon Technologies engineering challenge (Part 2: The Premium Home Page).

**The constraint that matters:** no fake testimonials, no inflated user counts, no fabricated logos. Every word of copy is honest. Every pixel is intentional.

---

## Submission Deliverables

| Deliverable | Link |
| :--- | :--- |
| 🌐 **Live Production URL** | **[sync-flow-premium-landing-page.vercel.app](https://sync-flow-premium-landing-page.vercel.app/)** |
| 💻 **GitHub Repository** | [github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page](https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page) |
| 📄 **DECISIONS.md** | [View design rationale →](./DECISIONS.md) |

---

## What the challenge asked for — and where to find it

| Requirement | Where to look | How it's built |
| :--- | :--- | :--- |
| **Hero + clear CTA** | First viewport | Headline with blue accent text, "v1.0 is now live" badge, solid primary button + ghost secondary button |
| **Show the product** | Scroll to "See it in action" | CSS-only mock dashboard — macOS window chrome, standup entry card with avatar, status badge, and animated progress bar. Zero images. |
| **Motion that earns its keep** | Load the page, then scroll | Two animations total: hero fade-in on load + dashboard card scroll-reveal. Both `<600ms`, both `easeOut`. |
| **390px → 1440px, no h-scroll** | Resize the browser | `overflow-x: hidden` on `<html>` + `<body>`. Flex layouts collapse to single-column. Touch targets ≥ 44px. |
| **Dark mode (all or nothing)** | Click the moon icon ☽ | Class-based toggle (`@variant dark`) with `localStorage` persistence + OS preference fallback. Every background, text, border, and shadow has a `dark:` variant. |
| **No fake anything** | Read the social proof section | *"We don't have 10,000 enterprise clients. Yet. But the 42 teams using SyncFlow right now save an average of 2.5 hours per week."* |
| **Easter egg** *(bonus)* | `↑ ↑ ↓ ↓ ← → ← → B A` | Primary CTA button flashes hacker green (`#00ff00`). Check the DevTools console. |

---

## Tech decisions at a glance

```
Framework    → Next.js 16 (App Router, React 19 Server Components)
Styling      → Tailwind CSS v4 (CSS-native @theme tokens, @variant dark)
Motion       → Framer Motion (whileInView, animate on mount)
Icons        → Lucide React (tree-shakeable, consistent 24px grid)
Type safety  → TypeScript strict mode, zero `any`
Deployment   → Vercel Edge Network (auto CI/CD on push)
```

**Why these choices?** See [`DECISIONS.md`](./DECISIONS.md) for the full reasoning — including what I rejected and why.

---

## Project structure

```
├── app/
│   ├── globals.css            → Theme tokens, dark mode variant, scroll styling
│   ├── layout.tsx             → Root layout: Inter font, SEO meta, overflow guards
│   └── page.tsx               → Composes all sections in semantic order
│
├── components/
│   ├── Navbar.tsx             → Sticky glassmorphic nav + dark mode toggle
│   ├── Hero.tsx               → Headline, badge, two interactive CTAs
│   ├── ProductShowcase.tsx    → Pure CSS mock dashboard (the "show, don't tell")
│   ├── SocialProof.tsx        → Honest metrics copy, no fabrication
│   ├── Footer.tsx             → Semantic footer with interactive links
│   ├── KonamiEasterEgg.tsx    → Silent Konami Code keydown listener
│   └── Toast.tsx              → Animated notification for CTA feedback
│
├── DECISIONS.md               → Required 1-page design rationale
└── README.md                  → You are here
```

Every component is a self-contained client or server component. No shared state, no prop drilling, no unnecessary abstractions.

---

## Run it locally

```bash
# 1. Clone
git clone https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page.git
cd SyncFlow-Premium-Landing-Page

# 2. Install
npm install

# 3. Dev server (http://localhost:3000)
npm run dev

# 4. Production build (optional)
npm run build && npm start
```

**Requirements:** Node.js ≥ 18, npm ≥ 9.

---

## The easter egg

Type the Konami Code anywhere on the page:

**↑ ↑ ↓ ↓ ← → ← → B A**

The "Start free 14-day trial" button turns neon green. Open DevTools console for the confirmation message.

Uses `event.code` (not `event.key`) so it works on any keyboard layout.

---

## Author

**Arun Chaudhary** · [@arunchaudhary45](https://github.com/arunchaudhary45)

Built for the Acdyon Technologies Frontend Engineering Challenge (Part 2 — The Premium Home Page).
