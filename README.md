# ⚡ SyncFlow — Premium Async Standup Landing Page

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel%20Production-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://sync-flow-premium-landing-page.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

<br />

**Acdyon Technologies Engineering Frontend Challenge — Part 2 Submission**  
*Built with speed, craft, and zero fake metrics.*

[**Explore Live Demo ↗**](https://sync-flow-premium-landing-page.vercel.app/) · [**Read Decisions Log (DECISIONS.md) ↗**](./DECISIONS.md)

</div>

---

## 📌 Executive Summary

**SyncFlow** is a B2B SaaS platform designed to eliminate chaotic 30-minute daily standup video calls and replace them with seamless, asynchronous updates.

Engineered specifically for the **Acdyon Technologies "Build It Like You Mean It" Challenge**, this production landing page reflects high UI craft, strict honesty in copy, zero layout overflow, full all-or-nothing dark mode, and restrained micro-animations.

---

## 🔗 Submission Deliverables

| Item | Link / Location |
| :--- | :--- |
| **🌐 Production Deployment** | [https://sync-flow-premium-landing-page.vercel.app/](https://sync-flow-premium-landing-page.vercel.app/) |
| **💻 Source Code Repository** | [https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page](https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page) |
| **📄 Written Explanation** | [`DECISIONS.md`](./DECISIONS.md) *(Design rationale, time trade-offs, and AI tool verification)* |

---

## 🎯 Challenge Requirements & Compliance Matrix

| Requirement | Specification | Implementation in SyncFlow | Status |
| :--- | :--- | :--- | :---: |
| **Hero Section** | Clear value proposition + prominent CTA | High-contrast headline with accent highlight, "v1.0 is now live" pill badge, primary trial button, and secondary preview button. | ✅ **PASS** |
| **Show, Don't Tell** | Product representation without static image blobs | Handcrafted CSS/Tailwind macOS-style dashboard window with real standup updates, status icons, and dynamic team progress indicator. | ✅ **PASS** |
| **Motion Restraint** | Exactly one or two animations that "earn their keep" | Single fade-and-glide entrance on initial load + subtle scroll-reveal on the dashboard showcase card. | ✅ **PASS** |
| **Responsive Design** | 390px mobile to 1440px+ desktop with no horizontal scroll | Global `overflow-x-hidden` on `<html>` and `<body>`. Touch target heights $\ge 44\text{px}$ across mobile viewports. | ✅ **PASS** |
| **All-or-Nothing Dark Mode** | Complete dark mode with zero half-dark states | Class-based `@variant dark` architecture with `localStorage` persistence and OS fallback. Backgrounds, text, borders, and shadows transition smoothly. | ✅ **PASS** |
| **Honesty Constraint** | No fake testimonials, inflated counts, or fake logos | Transparent, compelling copy: *"We don't have 10,000 enterprise clients. Yet. But the 42 teams using SyncFlow right now save an average of 2.5 hours per week on meetings."* | ✅ **PASS** |
| **Bonus Easter Egg** | Secret hidden interaction | Interactive Konami Code listener (`↑ ↑ ↓ ↓ ← → ← → B A`) turning CTA button into retro hacker green (`#00ff00`) with console confirmation. | ✅ **PASS** |

---

## 🛠️ Tech Stack & Architecture

- **Core Framework:** [Next.js 16](https://nextjs.org/) (App Router, Server Components & React 19)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode, explicit interfaces)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (CSS `@theme` tokens and `@variant dark` strategy)
- **Icons:** [Lucide React](https://lucide.dev/) (Feather-derived lightweight SVG iconography)
- **Animation:** [Framer Motion](https://www.framer.com/motion/) (Restrained transitions and scroll-based viewport triggers)
- **Deployment:** [Vercel Edge Network](https://vercel.com/) (Automated CI/CD with fast global CDN delivery)

---

## 📂 Modular Component Structure

```text
syncflow-homepage/
├── app/
│   ├── globals.css          # Tailwind v4 theme tokens, dark mode variant, scroll styling
│   ├── layout.tsx           # Root server layout, Inter font, SEO meta, overflow guards
│   └── page.tsx             # Master page composing sections in clean semantic hierarchy
├── components/
│   ├── Navbar.tsx           # Sticky glassmorphic navbar + theme toggle with localStorage
│   ├── Hero.tsx             # Value proposition hero + interactive CTAs
│   ├── ProductShowcase.tsx  # Pure CSS/Tailwind mock dashboard card (Show, Don't Tell)
│   ├── SocialProof.tsx      # Transparent honest proof section with metric accent
│   ├── Footer.tsx           # Semantic footer with interactive links
│   ├── KonamiEasterEgg.tsx  # Silent client-side Konami Code keyboard listener
│   └── Toast.tsx            # Animated UI toast notification for simulated flows
├── DECISIONS.md             # Required 1-page engineering decision document
├── README.md                # Project documentation & challenge overview
└── package.json             # Minimal dependencies & scripts
```

---

## 🎮 Bonus Feature: Konami Code Easter Egg

Try typing the legendary gaming sequence on your keyboard anywhere on the page:

$$\uparrow \ \uparrow \ \downarrow \ \downarrow \ \leftarrow \ \rightarrow \ \leftarrow \ \rightarrow \ \text{B} \ \text{A}$$

- **Visual Effect:** The primary CTA button (*"Start free 14-day trial"*) dynamically flashes into retro hacker green (`#00ff00`) with an ambient neon glow.
- **Console Log:** Inspect the browser DevTools console to see the secret confirmation message.

---

## 🚦 Local Development Setup

Follow these steps to run SyncFlow locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/arunchaudhary45/SyncFlow-Premium-Landing-Page.git
   cd SyncFlow-Premium-Landing-Page
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **View locally:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Run production build:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🧑‍💻 Author & Submission

- **Candidate:** Arun Chaudhary
- **GitHub:** [@arunchaudhary45](https://github.com/arunchaudhary45)
- **Challenge:** Acdyon Technologies Engineering Challenge (Part 2 — The Premium Home Page)
- **Evaluation Form:** Submitted via Acdyon Technologies Submission Portal
