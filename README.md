# waleedawad.com

Personal software engineering portfolio. Next.js App Router, React, TypeScript, Tailwind CSS v4, MDX content.
The visual design is based on the Game Boy Advance SP.

## Local development

Requires Node.js 24 LTS. If you use nvm, run `nvm install` once in the project
directory, then `nvm use` in new shells. Both commands read `.nvmrc`.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Checks

```sh
npm run lint
npm run typecheck   # generates route types first
npm run build
npm audit --omit=dev --audit-level=high
```

GitHub Actions runs these checks on pull requests and pushes to `main`.
The audit fails CI for high or critical production advisories. The build
needs access to Google Fonts to download Pixelify Sans.

## Adding content

Add projects and blog posts as MDX files in `content/`. The site builds their pages, links, and sharing previews automatically.

| What | Where | Notes |
| --- | --- | --- |
| Project | `content/projects/<slug>.mdx` | Frontmatter: `title`, `summary`, `status` (`live` \| `in-progress` \| `shipped`), `stack`, `date` (`YYYY-MM-DD`), optional `subtitle` for the search and share title, `role`, `featured`, `links.github` / `links.demo` / `links.writeup`. Only the two newest projects marked `featured: true` appear on the homepage. The Projects page lists every project. |
| Blog post | `content/blog/<slug>.mdx` | Frontmatter: `title`, `summary`, `date`, optional `tags`, `draft`. Drafts are never built or listed. The Blog nav link appears once the first post is published. |
| Resume | `content/resume.ts` | Education, skills, experience, and talks. This page is the public resume; there is no PDF download. |
| About | `content/about.mdx` | Write the story in Markdown. The page supplies the portrait and greeting. |
| Name, links, nav | `src/lib/site-config.ts` | |

Frontmatter is validated at build time (`src/lib/content.ts`). A missing or mistyped field fails the build with the file name.

## Search and sharing

Edit static page titles, descriptions, and preview copy in `src/lib/seo.ts`.
Project and post pages use MDX frontmatter. Publishing the first post adds the
blog to the sitemap and removes its `noindex` directive.

The build renders 1200 × 630 PNGs with `src/lib/social-preview.tsx`. Run
`npm run build` and `npm start` to inspect `/opengraph-image` for the homepage,
`/previews/resume.png` for a static page, or `/previews/projects/<slug>.png`
for a project. The Open Graph and Twitter tags point to the same PNG per page.
Only published posts get their own previews. The images use local Pixelify Sans
(WOFF), Geist, and the existing portrait.

## Design system

Tokens live in `src/app/globals.css`. Dark mode is the Onyx SP shell (default), and light mode is the Platinum SP shell, chosen from the OS setting. Each color family has exactly one meaning:

- **`bg` / `surface` / `sunken` / `border` / `text` / `dim`**: neutral structure (the shell and screen).
- **`accent`** (GBA boot-logo indigo): interactive only. Used for links, the ▶ menu cursor, primary buttons, and focus rings.
- **`live` / `progress` / `shipped`**: project status only, styled like the SP's power LED (green = on, amber = charging, neutral = done).
- **`pocket-sky` / `pocket-teal` / `pocket-rose` / `pocket-fuchsia`**: section identity only (wayfinding on long pages like `/resume`), like the color-coded bag pockets in GBA-era RPGs. Always paired with a pixel icon, never used for links or status. Use `PocketSection` and `SectionNav`, which set `--pocket` for their children.

Type: `font-pixel` (Pixelify Sans) for headings, labels, nav, buttons, and badges. Geist Sans for body text, Geist Mono for code and tags. For readability, pixel text is never smaller than 16px (`text-base font-medium tracking-wide`); the one exception is status badges at 14px (`text-sm font-semibold tracking-wider`).

Shared building blocks are in `src/components/`: `Panel` (the GBA dialog box, also available as the `panel` utility), `PageHeader`, `SectionHeading`, `ButtonLink`, `TagList`, `StatusBadge`, `PixelIcon`, `PocketSection`, `SectionNav`, and `Container` (`size="prose" | "wide"`). Use these before writing new class strings, so a design change stays a one-file edit.
