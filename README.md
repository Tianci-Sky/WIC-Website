# Wish Contract Official Website

**Version:** 0.4.1  
**Brand:** Wish Contract (WIC)  
**Contact:** wishcontract.team@gmail.com

A multi-page website for Wish Contract, built with Next.js App Router and prepared for static export to Cloudflare Pages.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

Open a terminal in the folder containing `package.json`, then run:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production build

```bash
npm run build
```

The static website is generated in the `out/` folder.

## Cloudflare Pages

For the static export, configure the Cloudflare Pages project with:

- Framework preset: **Next.js (Static HTML Export)**
- Build command: `npx next build`
- Build output directory: `out`

Connect the project to a Git repository and use the production branch (normally `main`). Confirm the existing Cloudflare setup before changing DNS or replacing the current live site.

## Main routes

- `/` — Home
- `/about/` — About Us
- `/games/` — Games
- `/games/glitch-purple/` — Glitch Purple project overview
- `/games/glitch-purple/world/` — Glitch Purple World & Lore
- `/creative/` — Creative fields
- `/news/` — News & Updates
- `/news/studio-foundation/` — Studio foundation note
- `/news/website-created/` — Website creation note
- `/news/brand-identity-update/` — Brand identity update
- `/contact/` — Contact
- `/sitemap.xml` — Sitemap
- `/robots.txt` — Crawler rules

The character route (`/games/glitch-purple/characters/`) is reserved as a preview page and is intentionally excluded from the sitemap. The team has completed character designs; the actual character showcase and approved content will be added in a later release. No character names, backstories, or visual details are invented in v0.4.

## Brand identity

- Full name: **Wish Contract**
- Short name: **WIC** (use WIC, never WC)
- Primary logo: `public/logos/wish-contract-primary.png` (pastel moon and cloud wordmark)
- Secondary logo: `public/logos/wish-contract-secondary-white.png` (white monochrome wordmark for dark backgrounds)
- Secondary black version: `public/logos/wish-contract-secondary-black.png` (for light backgrounds)
- Original supplied WebP files are preserved in `public/logos/`.

## Team

- **Season Frost** — Art & World Design
- **Sky Tianci** — Technology & Development

Shared work includes studio planning, game design, music creation and overall creative direction.

## Version 0.4.1 updates

- Updated the latest news.
## Content notes

Game and worldbuilding pages present the confirmed concept direction only: multiplayer open-world exploration, combat/abilities and daily-life experiences. Specific lore, places, factions, characters and detailed systems should be added only after the team confirms those materials.

News entries are maintained in `app/news/data.js`.
