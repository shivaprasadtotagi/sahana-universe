# Sahana's Universe ✦

An immersive cinematic birthday & New Year 2027 surprise website for **Sahana**, PhD research scholar in Zoology — built with React, Tailwind CSS, Framer Motion, and Three.js.

**Live on Cloudflare Pages:** https://sahana-universe.pages.dev/  
**Also on GitHub Pages:** https://shivaprasadtotagi.github.io/sahana-universe/  
**Source:** https://github.com/shivaprasadtotagi/sahana-universe

The Cloudflare Pages project `sahana-universe` is connected to this GitHub repository (`main`, `npm run build` → `dist`), so every push automatically builds and deploys to Cloudflare's global edge network. GitHub Pages also deploys via `.github/workflows/deploy.yml`.

## Run it

```bash
npm run dev      # local preview on http://localhost:5174
npm run build    # production build into dist/
npm run preview  # serve the built site
```

Dependencies are already available in the parent workspace's `node_modules`; run `npm install` here if you move this folder elsewhere.

## Countdown

The live countdown targets **January 1, 2027, 00:00 IST** (`2027-01-01T00:00:00+05:30`). At midnight it automatically launches golden fireworks, butterflies, petals/confetti and reveals the birthday greeting. If the page is opened after midnight, the celebration appears immediately. You can also click **Preview the Midnight Moment** to see it any time.

## Make it yours (no coding needed)

Click the **Customize** button (top right) inside the website to:
- Upload Sahana's real photographs into the six Polaroid frames of the field journal (or click any Polaroid directly).
- Edit handwritten captions, animal wishes, countdown greetings, the cake surprise, the manuscript message, PhD tribute, and the personal letter.
- Reset everything back to the original gift.

Changes are saved automatically in this browser (`localStorage`). For permanent/source-level edits, update `src/data/content.js`.

No fake photographs of Sahana are included — every frame is an editable placeholder.

## Accessibility & performance

- Respects `prefers-reduced-motion` and includes an in-app motion toggle.
- Optional procedural Web Audio forest ambience with mute/unmute (starts only after a user gesture).
- Three.js 3D fireflies and particle counts are capped on mobile and paused when the tab is hidden.
- Responsive on mobile and desktop, with a custom desktop cursor halo and chapter navigation.
