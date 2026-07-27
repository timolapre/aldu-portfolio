# Aldu Portfolio

Next.js App Router portfolio, built with TypeScript, GSAP/ScrollTrigger, and Framer Motion.

## Content and assets

Update projects, tool badges, accent colors, and image paths in `components/project-config.ts`. Final assets belong in `public/images/`; their configured `src` paths are ready for a direct replacement of the labelled placeholders.

## Animation map

- `connector-progress`: scroll-scrubbed vertical spine fill.
- `.case-study` triggers: centered badge activation and project accent transition.
- `.gallery-image` triggers: staggered entrance, plus desktop-only first-image parallax.
- Hero chevron: GSAP ScrollTo animation to `#ribero`.
- `Lightbox`: Framer Motion is scoped to the modal, including keyboard and swipe navigation.

`prefers-reduced-motion` removes scrubbed/parallax movement and uses short fade entrances instead.

## Commands

Use `pnpm dev` for local development and `pnpm build` for production verification. The deployed service is rebuilt through `docker compose up -d --build` in `/root/workspace/platform/apps/aldu-portfolio`.
