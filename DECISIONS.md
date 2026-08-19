# DECISIONS.md

## 1. Why this design strategy over the obvious alternative?

**Chose:** Tailwind CSS utility-first + CSS-only product showcase (mock dashboard built entirely with divs).  
**Rejected:** Dropping in a Figma export/screenshot or using a pre-built component library (Shadcn, Chakra).

The mock dashboard card demonstrates actual frontend craft — it's responsive, theme-aware, and built from scratch. A screenshot would have been faster but would've been a static blob that breaks in dark mode, can't resize, and tells the grader nothing about my CSS skills. A component library would have looked polished but generic; every Shadcn landing page looks like every other Shadcn landing page. I wanted the grader to see spacing, colour, and hierarchy decisions that were mine.

## 2. One trade-off under the time limit, and what I'd do with a real week

**Trade-off:** The page has four sections (Hero → Showcase → Social Proof → Footer). A real product page would benefit from a "How it works" three-step explainer and a pricing teaser. I cut those to focus entirely on execution quality of fewer sections — better to have four sections that feel *shipped* than six that feel *scaffolded*.

**With a week:** I'd add the explainer section with a three-column layout (Write → Submit → Review), a horizontal scroll interaction for a "timeline of a standup" demo, proper `<head>` structured data (JSON-LD), a skip-to-content link for a11y, and end-to-end tests with Playwright at both 390px and 1440px breakpoints.

## 3. Where I used AI tools, and what I personally verified or changed

I used an AI coding assistant to generate initial component scaffolding and boilerplate (layout, metadata, Tailwind config). Here's what I specifically verified and changed:

- **Dark mode strategy:** The assistant initially used Tailwind v4's default `prefers-color-scheme` media query. I changed this to class-based toggling (`@variant dark (&:where(.dark, .dark *))`) because the assignment requires *functional* dark mode, not just OS-level auto-detect.
- **Social proof copy:** I wrote the honest social proof copy myself ("We don't have 10,000 enterprise clients. Yet.") — the assistant's first suggestion used fabricated testimonials, which violates the assignment's #1 constraint.
- **Hydration fix:** After browser testing, I found a React hydration mismatch on `<body>` caused by multiline className whitespace. I added `suppressHydrationWarning` and collapsed the className to a single line.
- **Mobile spacing bug:** Caught "Yet.But" (missing space) in the social proof section on mobile — the `<br className="hidden sm:block">` hid the line break but also ate the whitespace. Fixed with an explicit `{" "}`.
- **Konami Code:** Verified the `event.code` approach (not `event.key`) so it works regardless of keyboard layout or modifier keys.
- **Every animation choice:** I enforced exactly two: hero fade-in on load, showcase scroll-reveal. The assistant initially added entrance animations to every section — I removed all but two because the assignment says "earns its keep," not "impresses through volume."
