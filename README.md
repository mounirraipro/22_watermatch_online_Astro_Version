# Water Match Astro

Standalone Astro site for `watermatch.online`.

## Game

- Main playable source: `https://playgama.com/export/game/magic-water-sort?clid=p_eb5ee739-3023-44bb-875d-81fe60b91666`
- Related game routes use real Playgama titles, thumbnails, and export URLs from `src/data/externalGames.ts`.
- The local wrapper at `public/game/index.html` embeds the Playgama export URL.

## Setup

```bash
npm install
npm run dev
```

Production origin:

```bash
SITE_URL=https://watermatch.online
```

Google Tag Manager is configured with `GTM-5TX9SVDN` in `src/data/siteConfig.ts`.
