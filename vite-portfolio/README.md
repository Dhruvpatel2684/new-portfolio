# Dhruv Patel — Portfolio (React + Vite)

Cinematic portfolio for **Dhruv Patel** — AI Evaluation Specialist & SWE Benchmark Engineer.
Antigravity-inspired dark aesthetic with a cursor-reactive particle field, layered
parallax, Lenis smooth scrolling, and Framer Motion reveals.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Framer Motion** — scroll + entrance animations
- **Lenis** — smooth scrolling
- Hand-rolled **Canvas 2D** particle field (lighter than React Three Fiber for a
  2D point cloud; swap in R3F only if you move to true 3D geometry)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Structure

```
src/
  main.jsx                  # entry
  App.jsx                   # composition + providers
  index.css                 # Tailwind layers + keyframes + utility classes
  data/
    timeline.js             # experience entries
    projects.js             # selected work
    expertise.js            # skills, certs, contact details
  hooks/
    useLenis.js             # smooth scroll + anchor handling
    useMotionContext.jsx    # shared pointer/scroll refs + card-glow hook
  components/
    BackgroundFX.jsx        # fixed layered backdrop (parallax, rings, grid, glow)
    ParticleField.jsx       # cursor-reactive canvas particles
    FloatingNav.jsx         # glass pill nav, compacts on scroll
    Hero.jsx                # name, role, tagline, CTAs, status row
    About.jsx               # bio + capability tags + fact cards
    Timeline.jsx            # experience cards with glow + reveal
    Work.jsx                # selected work grid (featured + standard)
    Expertise.jsx           # categorized skill cards
    Credentials.jsx         # education feature + certification list
    Contact.jsx             # CTA + email + social links
    Footer.jsx              # nav + socials
    Reveal.jsx              # Framer Motion scroll-reveal wrapper
    SectionLabel.jsx        # numbered section eyebrow
    icons.jsx               # inline stroke icons
```

## Editing content

All copy lives in `src/data/*`. Update those files — no component edits needed for
content changes (experience, projects, skills, certs, contact).

**Résumé:** drop your PDF at `public/Dhruv-Patel-Resume.pdf` so the "Résumé"
download button in the Contact section resolves.

## Deploy (Vercel)

Zero-config — Vercel auto-detects Vite.

1. Push this folder to a Git repo and "Import Project" on Vercel
   (or run `vercel` from the CLI). Build command `npm run build`, output `dist/`.
2. Add these files to `public/` before deploying (served at the site root):
   - `Dhruv-Patel-Resume.pdf` — résumé download
   - `og-image.png` — 1200×630 social share card (referenced by the OG/Twitter meta)
3. Update the canonical/OG URLs in `index.html` from `https://dhruvpatel.dev/`
   to your real domain.

## Production notes

- **A11y:** keyboard `:focus-visible` rings, decorative canvas/background marked
  `aria-hidden`, labelled icon links, semantic `header`/`section`/`footer`.
- **Reduced motion:** Lenis, the particle canvas, and background parallax all
  disable under `prefers-reduced-motion: reduce`.
- **Performance:** single rAF for particles + background; pointer state settles to
  stop idle re-renders; loops pause when the tab is hidden; mobile reduces particle
  density and skips constellation lines.

## Notes

- Motion respects `prefers-reduced-motion` (Lenis disabled, animations neutralized).
- The particle field reduces count and skips constellation lines on mobile for perf.
- Colors and fonts are defined in `tailwind.config.js` and `index.css`.
