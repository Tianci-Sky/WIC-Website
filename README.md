# Wish Contract Official Website

**Version:** 0.5.0  
**Brand:** Wish Contract (WIC)  
**Contact:** wishcontract.team@gmail.com

A multi-page website for Wish Contract, built with Next.js App Router and deployed as a static export to the Cloudflare Worker `test-ai-2`.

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

## Cloudflare deployment

The live site at `wishcontract.dpdns.org` is served by the Cloudflare Worker **test-ai-2** (an assets-only Worker, no JS script) with a custom domain on the `wishcontract.dpdns.org` zone. Deployment uses Wrangler and the committed `wrangler.jsonc`:

```powershell
npm install
npm run build
$env:CLOUDFLARE_API_TOKEN="<token with Workers Scripts:Edit>"
npx wrangler deploy
```

`wrangler.jsonc` points at `./out` with `not_found_handling: "404-page"`. The `test-ai-2` Worker already carries the `wishcontract.dpdns.org` custom domain, so a plain `wrangler deploy` updates the live site in place — no DNS change needed.

(Alternative, not currently in use: Cloudflare Pages with framework preset **Next.js (Static HTML Export)**, build command `npx next build`, output directory `out`.)

## Main routes

- `/` — Home
- `/about/` — About Us
- `/games/` — Games
- `/games/glitch-purple/` — Glitch Purple project overview (development stage)
- `/games/glitch-purple/features/` — Game features (wish contract, three-line combat, pain system, academy, Codex, multiplayer)
- `/games/glitch-purple/world/` — Glitch Purple World & Lore
- `/games/glitch-purple/roadmap/` — Development roadmap M0–M10
- `/games/glitch-purple/faq/` — Frequently asked questions
- `/games/glitch-purple/characters/` — Reserved character preview page
- `/creative/` — Creative fields
- `/news/` — News & Updates
- `/news/studio-foundation/` — Studio foundation note
- `/news/website-created/` — Website creation note
- `/news/brand-identity-update/` — Brand identity update
- `/news/phase0-development-planning/` — Phase 0 planning & toolchain note
- `/news/website-v05-game-pages/` — Website v0.5 update
- `/news/consistency-audit-v05/` — Docs & website consistency audit
- `/contact/` — Contact
- `/sitemap.xml` — Sitemap
- `/robots.txt` — Crawler rules

The character route (`/games/glitch-purple/characters/`) is a reserved preview page, listed in the sitemap and the Glitch Purple sub-navigation. Character content is still being organized; the showcase and approved content will be added in a later release. No character names, backstories, or visual details are invented in v0.5.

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

## Version 0.4.0 updates

- Reworked About Us with a clearer studio manifesto, team profiles and shared-work section.
- Rebuilt Games as a project index with a visual Glitch Purple feature and three experience pillars.
- Expanded the Glitch Purple overview with a stronger dark fantasy presentation and more structured project information.
- Added a World & Lore page based only on the confirmed high-level concept. Specific setting details are deliberately withheld until approved by the team.
- Rebuilt Creative as a five-discipline overview with responsive cards. These describe creative fields, not a claim that every portfolio asset is already published.
- Redesigned News & Updates with a featured latest entry, archive list and improved article pages.
- Refined Contact with clear enquiry categories and the official team email.
- Added a genuine 2026.11.28 brand identity update article.
- Kept a reserved character preview route, deferred to a later release; no character descriptions or visuals are added in v0.4. (In v0.5 this route is listed in the sitemap and the Glitch Purple sub-navigation, but not in the global header/footer.)
- Improved mobile layouts for the updated inner pages.

## Content notes

Game and worldbuilding pages present the confirmed design direction: wish contract, three-line combat (basic attacks / weapons / abilities), the pain system with painkillers, academy courses, Codex and multiplayer. The launch ability set is water / fire / lightning; wind / earth / light / dark are planned for later updates. Ability and Boss content are explicitly marked as still in development. Specific lore, places, factions and characters are withheld until the team confirms those materials.

News entries are maintained in `app/news/data.js`.

## Version 0.5.0 updates (2026-12-13)

- Upgraded the Glitch Purple overview from a concept page to a development-stage page: added a game one-liner, four core features, hero CTAs and links to the new subpages.
- Added a sticky game sub-navigation (`components/GameSubNav.js`) shared by all Glitch Purple pages.
- Added `/games/glitch-purple/features/` — six core features plus detailed sections on three-line combat, the wish contract, the pain & painkiller system, and the six academy courses. Based on the finalized design docs in the separate `glitch-purple/docs/` planning repository.
- Added `/games/glitch-purple/roadmap/` — public M0–M10 milestones with status badges and the vertical-slice goal (no promised calendar dates).
- Added `/games/glitch-purple/faq/` — nine answers on price, platforms, languages, release, trading, wishes, pain and campus PvP.
- Expanded the World & Lore page with the confirmed three-chapter lore skeleton (magic essence / academy history / academy symbol) and Codex notice.
- Updated the Games index and sitemap to reflect the new development-stage content and routes.
- Extracted all new styling into `app/gp-v05.css` (linked from `app/layout.js`) so v0.4 styles stay untouched.
- v0.5 was deployed to the live site at wishcontract.dpdns.org via `npx wrangler deploy` (Worker `test-ai-2`).
