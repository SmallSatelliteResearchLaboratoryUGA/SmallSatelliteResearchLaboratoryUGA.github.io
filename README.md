# UGA Small Satellite Research Laboratory Website

The official website for the [Small Satellite Research Laboratory](https://smallsat.uga.edu) at the University of Georgia. A Next.js 16 static export deployed to GitHub Pages.

## Quick Links

- **Live site:** https://smallsat.uga.edu
- **Member dashboard:** https://dashboard.ssrl-dashboard.workers.dev (lab admins only)
- **Developer docs:** See [CLAUDE.md](CLAUDE.md) for project setup and conventions

## For Lab Admins

You don't need to touch this repo or any code. Members, alumni, teams, outreach events, publications, software, partners, history, the Apply link and the home page's text are edited in the [member dashboard](https://dashboard.ssrl-dashboard.workers.dev). Ask the lab manager for access.

## For Developers

### Setup

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # produces ./out (static export)
npm run lint
```

### Project Structure

```
app/              # Next.js App Router (React Server Components + Client Components)
├── page.tsx      # Home page
├── about/        # Who We Are (current members & team)
├── alumni/       # Alumni list
├── missions/     # Mission details
├── software/     # Software projects
├── partners/     # Partner logos
└── ...

public/
├── images/       # Photos, logos, backgrounds
├── json/         # media.json (directory.json is downloaded, not committed)
└── CNAME         # Custom domain config

scripts/
└── fetch-directory.mjs # Downloads the members, page content and files from the dashboard

.github/workflows/
├── deploy.yml    # Builds static export, deploys to GitHub Pages (triggers on push to development)
└── check.yml     # Builds other branches without publishing
```

### Tech Stack

- **Framework:** Next.js 16 (App Router)
- **React:** 19.2
- **Styling:** Tailwind CSS v4 + shadcn-ui + Radix UI
- **Animation:** Motion (Framer Motion successor)
- **Icons:** Lucide React
- **Graphics:** OGL (WebGL library)

### Branch Workflow

- **`development`** — Working branch. All source changes go here. Pushing here triggers the deploy.
- **`master`** — Frozen snapshot of the legacy Jekyll site. Do not commit to it.

### Deployment

Pushes to `development` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:
1. Downloads the members, page content and files from the dashboard
2. Runs `npm run build` (static export)
3. Uploads `out/` to GitHub Pages
4. Tells the dashboard which version of the list is live

The site is configured for static export (`output: "export"` in [next.config.ts](next.config.ts)), so there is no server runtime. Images are unoptimized for GitHub Pages compatibility.

GitHub Pages source must be set to "GitHub Actions" in repo settings (Settings → Pages). The custom domain `smallsat.uga.edu` is configured via [public/CNAME](public/CNAME).

### Page Content

The text, links and files on the Home, Outreach, Publications, Software, Partners and Founding & History pages, and every Apply link, are edited in the dashboard. A deploy writes them to `content/site.json`, which isn't committed, and pages read it through [lib/site-content.ts](lib/site-content.ts).

`content/site.sample.json` is only for local development. Editing it doesn't change the live site. If you add a field to the dashboard's `lib/content.ts`, add it to the sample and to `lib/site-content.ts` too: builds check that the content has everything the sample has.

### Team & Alumni Data

The member dashboard holds this data; nothing about members is edited here. Each deploy runs [scripts/fetch-directory.mjs](scripts/fetch-directory.mjs), which writes `public/json/directory.json` and `public/images/members/`. Neither is committed. If the download fails, the build stops and the live site stays as it was.

`npm run dev` uses made-up members, so you don't need access to the dashboard. Pushing a branch other than `development` runs a build with the real list, without publishing it.

The deploy signs in to the dashboard with a Cloudflare Access service token, kept in the `DASHBOARD_CLIENT_ID` and `DASHBOARD_CLIENT_SECRET` repository secrets. If builds start failing with "The dashboard refused this build", the token has probably expired.

`public/json/team.json` is the old member list. Nothing reads it any more.

### Migrations

- **May 2026:** Migrated from Jekyll static site to Next.js 16 with App Router. Legacy Jekyll source is preserved in the `legacy-jekyll` branch.

## Questions?

- For technical questions, see [CLAUDE.md](CLAUDE.md) or ask the team
