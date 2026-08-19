# DECISIONS.md

> One page. Three questions. No padding.

---

## 1 · Why this design strategy over the obvious alternative?

**Chose:** Tailwind CSS utility-first styling + a product showcase built entirely from CSS `div`s.

**Rejected:** (a) Dropping in a Figma screenshot, and (b) reaching for a pre-built component library like Shadcn or Chakra UI.

The reasoning is simple: a screenshot is a black box. It can't reflow at 390px, it breaks in dark mode, and it tells the reviewer nothing about whether I understand spacing, hierarchy, or colour systems. A component library would have looked polished in 20 minutes — but polished-and-generic. Every Shadcn landing page looks like every other Shadcn landing page.

The mock dashboard card I built is responsive, fully theme-aware (light ↔ dark), and constructed from scratch — macOS window chrome, a standup entry with avatar and status badge, a team progress bar. It exists to prove I can *make* UI decisions, not just install someone else's.

---

## 2 · One trade-off I made under the time limit, and what changes with a real week

**The trade-off:** I shipped four polished sections (Hero → Product Showcase → Social Proof → Footer) instead of six half-finished ones. A production landing page would benefit from a "How it works" three-step explainer (Write → Submit → Review) and a pricing teaser section. I cut both to invest all available time into execution quality — tight spacing, real dark mode, responsive edge cases, and honest copy that doesn't rely on invented social proof.

**With a full week, I'd add:**

- The "How it works" explainer with a three-column responsive grid
- A horizontal-scroll "timeline of a standup" micro-interaction
- JSON-LD structured data in `<head>` for rich search results
- A skip-to-content link and full ARIA landmark audit
- End-to-end visual regression tests with Playwright at 390px and 1440px breakpoints
- Performance profiling: lazy-load Framer Motion, code-split the Konami listener

---

## 3 · Where I used AI tools, and what I personally verified or changed

I used an AI coding assistant to generate initial component scaffolding — layout structure, SEO metadata boilerplate, and Tailwind configuration. Everything that ships was verified, tested, or rewritten by me. Specifics:

- **Dark mode architecture:** The assistant defaulted to Tailwind v4's `prefers-color-scheme` media query. I replaced it with class-based toggling (`@variant dark (&:where(.dark, .dark *))`) because the challenge requires a *functional toggle*, not just OS-level auto-detection.

- **Social proof copy:** The assistant's first draft included fabricated testimonials and fake company logos — exactly the trap the challenge warns about. I wrote the honest version myself: *"We don't have 10,000 enterprise clients. Yet."*

- **Hydration mismatch:** Browser testing revealed a React hydration error on the `<body>` tag caused by multiline `className` whitespace. I diagnosed it, added `suppressHydrationWarning`, and collapsed the className to a single line.

- **Mobile text collision:** On 390px width, the social proof section rendered "Yet.But" (no space) because `<br className="hidden sm:block">` hid the line break but swallowed the whitespace with it. Fixed with an explicit `{" "}` JSX space.

- **Konami Code input:** Verified `event.code` (not `event.key`) so the easter egg works regardless of keyboard layout, OS, or active modifier keys.

- **Animation restraint:** The assistant initially added entrance animations to every section — five total. I removed three. The challenge brief says a motion should "earn its keep," not demonstrate a Framer Motion feature catalogue. Two remain: hero load entrance and showcase scroll-reveal.
