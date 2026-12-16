# Swasi Healthcare — Homepage (Next.js rebuild)
new edit line trying to stash 1
Rebuilt homepage using Next.js 14 (App Router) + React + Tailwind CSS + Framer Motion.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Design tokens

- **Colors**: forest green `#1F3D2B` (primary), turmeric gold `#C99A3B` (accent), warm ivory `#FBF7EF` (bg), maroon `#6B2B2B` (rare highlight)
- **Type**: Fraunces (display), Work Sans (body), IBM Plex Mono (stats/eyebrows) — loaded via `next/font/google`, no extra setup needed
- **Signature element**: `components/ui/VineDivider.tsx` — a hand-drawn vine that draws itself in on scroll via Framer Motion `pathLength`, referencing the leaf-pouch/herbal therapies

## Images you need to add

Drop these into `/public/images/` (the code references these exact filenames — swap in your own licensed photography):

- `hero.jpg` — hero treatment room photo
- `doctor.jpg` — physician headshot (reused across the 4 team cards; swap in real photos and update `components/sections/Team.tsx` if each doctor has their own image)
- `svc-ayurveda.jpg`, `svc-siddha.jpg`, `svc-naturopathy.jpg`, `svc-panchakarma.jpg`, `svc-acupuncture.jpg`, `svc-varma-therapy.jpg`, `svc-paadha-guasa-therapy.jpg`, `svc-herbal-medicine.jpg` — treatment cards
- `therapy-shirodhara.jpg`, `therapy-abhyangam.jpg`, `therapy-navara-kizhi.jpg`, `therapy-podikizhi.jpg`, `therapy-elakizhi.jpg`, `therapy-nasyam.jpg`, `therapy-netra-vasti.jpg`, `therapy-kati-vasti.jpg` — featured therapy cards

Until you add real images, the containers will render as empty green blocks (`bg-forest/10`) — layout stays intact.

## Structure

```
app/
  layout.tsx        fonts + metadata
  page.tsx           composes all sections
  globals.css
components/
  sections/           one file per homepage section (Navbar, Hero, WhyUs, Treatments, ...)
  ui/                 AnimatedCounter, VineDivider
lib/
  data.ts             all copy/content — edit here to change text without touching components
```

## Next steps (per the larger Zotrix roadmap)

- Wire treatment/therapy/condition cards to Prisma + MySQL once the backend is up, instead of `lib/data.ts`
- Add `next-intl` for the Tamil mirror
- Replace the static `tel:`/WhatsApp CTAs with a real booking flow + Razorpay once that phase starts
