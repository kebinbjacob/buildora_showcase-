# Buildora showcase site

Marketing site for the Buildora construction ERP: Next.js 16 (App Router), React 19, TypeScript,
Three.js, GSAP + ScrollTrigger, Lenis smooth scrolling and Framer Motion.

```
npm install
npm run dev      # http://localhost:3100
npm run build && npm start
```

## Pages

| Route | What it shows |
| --- | --- |
| `/` | The live 3D sign-in tower, then stacked full-screen sections that slide over each other |
| `/why` | Five client problems as stacking cards, one-system diagram, who it is for |
| `/product` | Scroll-driven money chain, sideways module tour, all 26 modules by department |
| `/in-action` | Working IPC, GST/TDS and BOQ calculators, cost vs budget variance |
| `/roadmap` | Scroll story: a sticky stage whose picture and colour change per chapter |

All copy is in `src/content/site.ts`. The calculators in `src/lib/money.ts` use the same formulas as the
app's `phase2Service`, `computeIndianTax` and `computeLineAmounts`.

## The 3D hero

`src/components/scene/towerScene.ts` and `BuildingScene.tsx` are copied from `src/app/login/` in the main
app, with one addition: `setPaused()`, which stops drawing while the hero is covered so scrolling stays
smooth. `public/models`, `public/hdri` and `public/draco` are the same Blender-baked assets. On phones the
hero is `public/tower-portrait.webp`, a still from the Blender render of the same model.

If the login scene changes, copy those files across again and re-add `setPaused`.

## Motion

- `SmoothScroll` runs Lenis on GSAP's ticker so ScrollTrigger pins and scrubs never jitter.
- `Stack` / `StackCards` give the "page stacked on page" effect with sticky positioning plus a GSAP scrub.
- Framer Motion handles reveals, page titles, tabs, the phone menu, page transitions and the roadmap stage.
- Everything respects `prefers-reduced-motion`.
