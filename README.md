# Nexora Tech™ — Landing Page

A cinematic landing page for a YouTube gaming & work-tech recommendation channel, built with React, Vite, TypeScript, Tailwind CSS, and shadcn/ui.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS 3 (CSS-variable theme, light/dark mode via the `dark` class)
- shadcn/ui primitives (Button)
- three.js — raw canvas particle field in the hero
- gsap, vanilla-tilt — installed and available for further motion work
- lucide-react — icon set

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Project structure

```
src/
├── main.tsx / App.tsx        Entry point + section composition
├── index.css                 Theme tokens, liquid-glass, keyframes
├── data/gear.ts               Gear recommendation data (Amazon links)
├── hooks/
│   ├── useParallax.ts         Scroll parallax (disabled < 768px)
│   ├── useInView.ts           IntersectionObserver reveal hook
│   ├── useCountUp.ts          Animated number counter
│   ├── useTilt.ts             vanilla-tilt wrapper
│   └── useTheme.tsx           Light/dark theme context
└── components/
    ├── Navbar, Hero, Features, GearGrid, Stats,
    │   HowItWorks, Testimonials, FinalCTA, Footer
    ├── ParticleField.tsx       Three.js background canvas
    ├── ScanLine.tsx            Fixed scan-line overlay
    └── GlitchText / ScrambleText / SplitReveal /
        TypewriterText / GradientFlowText   Text animation components
```

## Notes

- The hero video background points at the CloudFront URL supplied in the brief. Swap `VIDEO_SRC` in `src/components/Hero.tsx` if that asset is unavailable in your environment.
- Amazon links in `src/data/gear.ts` are placeholder search URLs — replace `amazonUrl` per item with your real affiliate links before shipping.
- Fonts (Cabinet Grotesk via Fontshare, DM Sans via Google Fonts) are loaded via `@import` in `src/index.css`.
- All decorative animation is wrapped in `@media (prefers-reduced-motion: no-preference)` and the reveal/parallax hooks check `matchMedia`/viewport width, so the page degrades gracefully on mobile and for users who prefer reduced motion.
