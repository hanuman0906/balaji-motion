# Balaji Defence — motion redesign (concept)

A simple, interactive, motion-graphics redesign of <https://www.balajidefence.in/>.
Built with **Next.js** (App Router, static export), **GSAP + ScrollTrigger**, **Lenis** smooth scroll and one light **Three.js** hero scene.

Live: <https://hanuman0906.github.io/balaji-motion/>

## Content

All text (company name, services, about, stats, contact details, hours, testimonials) is copied from the live balajidefence.in — nothing invented. See `lib/content.ts`.
The logo and the About / Services / Gallery photos are Balaji's own, taken from the original site (`public/images/balaji-originals/`). The remaining images (hero background, machining band, Why Us background) are **placeholder slots** (see below).

> The testimonials (Rajesh Kumar, Suresh Patil, Anil Sharma) and the percentage bars (95 / 90 / 98 / 92) come straight from the original site but look like template placeholders — confirm them with the client, or delete `testimonials` / `whyUs.metrics` in `lib/content.ts`.

## Motion features

- Hero: word-by-word headline reveal, rotating service phrase, Three.js polished-steel gears lit by a procedural RoomEnvironment (reflections slide with mouse + scroll; DPR capped at 1.5; pauses off-screen and in hidden tabs; single static frame under reduced motion)
- “What we do” statement + capability strip, and a scroll-driven “How we work” timeline (Enquiry → Design / Drawing → Laser Cutting → CNC Bending → Fabrication & Welding → Quality Check → Delivery) with line-art icons drawn in code
- Service cards carry small animated code-drawn illustrations (also shown large if a photo is missing)
- Theme: white base, light steel greys, brushed-steel CSS texture on a few details only, orange as the single accent
- Lenis smooth scrolling + smooth anchor navigation, scroll progress bar
- Scroll-triggered text/section reveals, image reveal masks, parallax bands
- Velocity-reactive services marquee
- Pinned horizontal services showcase (desktop); native swipe carousel on mobile
- Animated counters and bars, filterable gallery with animated transitions
- “Meet the Owner” card: 3D tilt that follows the mouse with a glare, photo/frame parallax depth, animated orange border, orbit rings echoing the hero gears, mask reveal + light sweep on scroll; gentle float and drag-to-tilt on touch
- Magnetic buttons (mouse devices), hover micro-interactions, animated mobile menu
- Respects `prefers-reduced-motion` (no Lenis, no animations, content just shown)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000/balaji-motion/
npm run build      # static site in ./out
```

## Replacing the images

Every picture on the site is an **image slot** defined in one file: [`content/images.ts`](content/images.ts).
Drop a file with the listed name into `public/images/` and rebuild/push. Until the file exists a styled placeholder is shown automatically (and no broken-image requests are made).
To use another name or format (`.webp`, `.png`), edit that slot's `src` in `content/images.ts`.

| Slot | Current file | Size (px) | Where it appears |
|---|---|---|---|
| `hero-bg` | `public/images/hero-bg.jpg` | 1920 × 1080 | Hero background, behind the 3D gears (kept dark, low-contrast works best) |
| `about-workshop` | `public/images/balaji-originals/fabrication-2.jpg` | 1200 × 1380 | About section, tall frame with reveal mask |
| `owner-love-sangha` | `public/images/owner-love-sangha.jpg` | 1024 × 644 | “Meet the Owners” card 1 (Love Sangha) — shown in a 4:4.5 portrait crop, so keep the face centred |
| `owner-sujata-ingle` | `public/images/owner-sujata-ingle.jpg` | 1024 × 634 | “Meet the Owners” card 2 (Sujata Ingle) — shown in a 4:4.5 portrait crop, so keep the face centred |
| `service-laser` | `public/images/balaji-originals/laser-cutting-1.jpg` | 1200 × 930 | Services carousel card 1 |
| `service-bending` | `public/images/balaji-originals/cnc-bending-1.jpg` | 1200 × 930 | Services carousel card 2 |
| `service-fabrication` | `public/images/balaji-originals/fabrication-1.jpg` | 1200 × 930 | Services carousel card 3 |
| `service-welding` | `public/images/balaji-originals/welding-1.jpg` | 1200 × 930 | Services carousel card 4 |
| `service-machining` | `public/images/balaji-originals/machining-1.jpg` | 1200 × 930 | Services carousel card 5 |
| `service-defence` | `public/images/balaji-originals/defence-1.jpg` | 1200 × 930 | Services carousel card 6 |
| `band-machining` | `public/images/band-machining.jpg` | 2000 × 1200 | Full-width parallax band (“High-tolerance components…”) |
| `gallery-01` | `public/images/balaji-originals/laser-cutting-1.jpg` | 1200 × 1200 | Gallery 1 — Precision Laser Cutting (large tile) |
| `gallery-02` | `public/images/balaji-originals/cnc-bending-1.jpg` | 1200 × 1200 | Gallery 2 — CNC Bending Operations |
| `gallery-03` | `public/images/balaji-originals/fabrication-1.jpg` | 1200 × 1200 | Gallery 3 — Heavy Steel Fabrication |
| `gallery-04` | `public/images/balaji-originals/welding-1.jpg` | 1200 × 1200 | Gallery 4 — Expert Welding Work |
| `gallery-05` | `public/images/balaji-originals/machining-1.jpg` | 1200 × 1200 | Gallery 5 — CNC Machining Process |
| `gallery-06` | `public/images/balaji-originals/defence-1.jpg` | 1200 × 1200 | Gallery 6 — Defence Component Assembly (large tile) |
| `gallery-07` | `public/images/balaji-originals/laser-cutting-2.jpg` | 1200 × 1200 | Gallery 7 — Metal Sheet Processing |
| `gallery-08` | `public/images/balaji-originals/fabrication-2.jpg` | 1200 × 1200 | Gallery 8 — Industrial Fabrication |
| `why-bg` | `public/images/why-bg.jpg` | 1920 × 1080 | “Why Choose Us” section background (dimmed behind the numbers) |

Tips: use JPG/WebP, keep each file under ~400 KB (≈ 1600px wide is plenty), and keep subjects centred — frames are cropped with `object-fit: cover` and parallax moves them slightly.

Balaji's own photos are already wired into the About, Services and Gallery slots (`/images/balaji-originals/...`). To replace one, drop your file into `public/images/` and change that slot's `src`.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds `out/` and deploys it with GitHub Actions on every push to `main`.
In the repo: **Settings → Pages → Source: GitHub Actions**.
The site is served from `/balaji-motion`, set via `basePath`/`assetPrefix` in `next.config.ts` — change `BASE` there if the repo is renamed or a custom domain is used (then set it to `""`).
