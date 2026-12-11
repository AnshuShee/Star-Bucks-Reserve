<p align="center">
  <img src=".github/assets/starbucks-reserve-banner.jpg" alt="Starbucks Reserve — Pure Gold. Darkest Roast." width="100%" />
</p>

<div align="center">

# STARBUCKS RESERVE
### *Noir & 24K Gold Edition*

*An ultra-luxury sensory web experience inspired by flagship Starbucks Reserve Roasteries — crafted in obsidian matte black, brushed 24K metallic gold foil, and fluid WebGL choreography.*

<p>
  <img src="https://img.shields.io/badge/Next.js-16_App_Router-080808?style=for-the-badge&logo=nextdotjs&logoColor=D4AF37" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-5-080808?style=for-the-badge&logo=typescript&logoColor=D4AF37" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js-WebGL-080808?style=for-the-badge&logo=threedotjs&logoColor=D4AF37" alt="Three.js" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-080808?style=for-the-badge&logo=greensock&logoColor=D4AF37" alt="GSAP" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-080808?style=for-the-badge&logo=tailwindcss&logoColor=D4AF37" alt="Tailwind CSS" />
</p>

</div>

---

## Design Philosophy

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| **Obsidian Black** | `#080808` | Primary editorial canvas |
| **Charcoal Velvet** | `#111111` | Card surfaces with subtle `rgba(212, 175, 55, 0.18)` hairlines |
| **Elevated Surface** | `#161616` | Interactive hover elevation & champagne-gold rim glow |
| **24K Gold Foil** | `#BF953F → #FCF6BA → #AA771C` | Metallic foil headlines, shimmer CTAs, and crests |
| **Warm Ivory** | `#F5F2EB` | High-contrast editorial body typography |
| **Display & UI Fonts** | `Cormorant Garamond` · `Plus Jakarta Sans` | High-contrast luxury serif paired with `0.2em` uppercase tracking |

---

## Signature Experiences

- **Cinematic Split-Curtain Preloader (`LuxuryPreloader`)** — Fullscreen obsidian curtain featuring an animated `strokeDashoffset` golden ring synced to a `00% → 100%` serif counter, metallic shimmer sweep, and GSAP `power4.inOut` curtain reveal.
- **Scroll-Scrubbed Hero Coffee Pour (`HeroPourVideo`)** — Dual-mode Apple-style scrubber supporting WebP frame sequences and 120-frame pre-extracted `ImageBitmap` optical cross-dissolve blending, seamlessly melted into `#080808` via `mix-blend-lighten` and radial edge feathering.
- **Inertial Smooth Scrolling (`SmoothScroll`)** — `Lenis` (`lerp: 0.065`) synchronized directly with `gsap.ticker` and `ScrollTrigger.update()`.
- **Ambient 3D WebGL Gold Dust (`Reserve3DCanvas`)** — GPU-transformed Three.js particle field drifting quietly behind editorial sections.
- **Signature Reserve Collection (`ReserveCollection`)** — Filterable bento grid with sliding Framer Motion `layoutId` tabs, 3D cursor-tilt cards, radial gold border spotlights, and rising warm aroma & smoke plumes.
- **Craft & Origin Storytelling (`HeritageSection` + `CraftShowcaseVideo`)** — Scrub-linked parallax framed in double gold hairlines with hover-activated extraction video, animated `< 1%` / `18 Mins` / `24K` counters, and a full-width scroll-triggered roastery showcase film.
- **VIP Black Card Lounge (`MembershipSection`)** — 3D tilt-on-hover matte-metal **Starbucks Reserve Black Card** with real-time holographic gold-foil glare and concierge request form.
- **Physics-Based Falling Coffee Beans (`FallingCoffeeBeans`)** — Finite 3.5-second burst of roasted & 24K gold coffee beans cascading from beneath the sticky Navbar, bouncing and piling up along the bottom edge with subtle in-place cursor-hover hops.
- **Private Reserve Tasting Bag (`CartDrawer`)** — Slide-over tasting drawer with quantity controls, complimentary gold-foil gift box toggle, and toast notifications.

---

## Project Architecture

```text
src/
├── app/
│   ├── globals.css          # Noir & Gold tokens, shimmer sweeps, aroma animations, custom gold cursor
│   ├── layout.tsx           # Cormorant Garamond & Plus Jakarta Sans fonts + SmoothScroll wrapper
│   └── page.tsx             # Main showcase composition & modal/drawer orchestration
├── components/
│   ├── Navbar.tsx           # Sticky glassmorphic header & Tasting Bag badge
│   ├── LuxuryPreloader.tsx  # Split-curtain preloader & ring progress
│   ├── HeroSection.tsx      # 260vh pinned asymmetric editorial Hero
│   ├── HeroPourVideo.tsx    # 120-frame sub-frame blended scroll scrubber
│   ├── ReserveCollection.tsx# 3D tilt menu cards with aroma plumes
│   ├── HeritageSection.tsx  # Craft & Origin parallax + hover video
│   ├── CraftShowcaseVideo.tsx# Full-width scroll-triggered roastery film
│   ├── MembershipSection.tsx# 3D Reserve Black Card & concierge invite
│   ├── FallingCoffeeBeans.tsx# Finite Navbar burst & bottom pile-up physics
│   ├── CartDrawer.tsx       # Private Reserve Tasting Bag drawer
│   └── Footer.tsx           # Flagship Roastery locations & Reserve crest
├── context/
│   └── TastingBagContext.tsx
├── data/
│   └── reserveMenu.ts
└── types/
    └── reserve.ts
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run ESLint & production build
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to experience the application locally.

> [!NOTE]
> High-resolution beverage photography, videos, and app icons in `public/images/` and `public/videos/` are excluded from Git tracking via `.gitignore` to keep the repository lightweight.

---

<div align="center">
  <sub>Crafted in Obsidian &amp; 24K Gold • Starbucks Reserve Roastery Showcase</sub>
</div>
