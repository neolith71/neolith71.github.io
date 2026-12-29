# Abdullah's Notes

Source code for **[neolith71.github.io](https://neolith71.github.io)** — a personal website, technical notebook, reading & study journal, and project showcase by **Muhammad Abdullah**.

Inspired by the [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) aesthetic and built from scratch on **Astro 5** and **Tailwind CSS v4** with an **Academic Emerald** light/dark palette.

> Looking for the day-to-day writing, VS Code, `/admin`, and Pages CMS handbook? See **[how-to-use.txt](./how-to-use.txt)**.

---

## Features

- **3-Column Responsive Chirpy Layout**: Fixed sidebar (cellular-automaton SVG emblem, navigation, Light/Dark toggle, social links), clean post feed with pinned posts & pagination, and right panel (Recently Updated, Trending Tags, sticky scroll-spy Table of Contents).
- **Rich Technical Authoring (Markdown & MDX)**:
  - **KaTeX** inline and display LaTeX math compiled at build time
  - **Shiki** dual-theme (`github-light` / `github-dark`) code blocks with language headers and one-click Copy button
  - **Mermaid** diagrams rendered client-side with automatic Light/Dark theme synchronization
  - GitHub/Obsidian-style **Callout boxes** (`NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`) and attributed reading-journal blockquotes
  - Interactive **MDX** components (`Callout`, `Collapsible`, `StepExplorer`)
  - Click-to-zoom **Image Lightbox** with captions
- **Discovery & Reader Utilities**: Instant client-side full-text search (`Ctrl/Cmd+K` or `/` via `/search.json`), hierarchical **Categories** & subcategories, **Tags**, chronological **Archives**, reading time & word count, related posts, Prev/Next navigation, draft preview mode, **RSS** (`/rss.xml`), **Sitemap**, OpenGraph SEO tags, and optional **Giscus** comments.
- **Projects Showcase (`/projects/`)**: Dedicated page supporting project GIFs, figures, short video clips, tool badges, repository links, and write-up links.
- **Multi-Workflow Publishing**: Write locally in VS Code (`npm run new`), on-site via **Sveltia CMS** (`/admin/`), or in the browser via **Pages CMS** (`.pages.yml`).

---

## Tech Stack

- **Framework**: [Astro 5](https://astro.build/) (Static Site Generation + Content Layer API)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` + `@tailwindcss/typography`)
- **Content Pipeline**: `@astrojs/mdx`, `remark-math`, `rehype-katex`, `katex`, `mermaid`, custom remark/rehype plugins (`remark-callouts`, `remark-mermaid`, `rehype-code-wrapper`)
- **Feeds & SEO**: `@astrojs/rss`, `@astrojs/sitemap`
- **Deployment**: GitHub Actions (`withastro/action@v3`) → GitHub Pages

---

## Installation & Local Setup

### Prerequisites
- **Node.js** `>= 22.0.0` (tested on Node `v22.22.1`)
- **npm**

### Install & Run

```bash
# 1. Clone the repository
git clone https://github.com/neolith71/neolith71.github.io.git
cd neolith71.github.io

# 2. Install dependencies
npm install

# 3. Start local dev server (http://localhost:4321)
npm run dev
```

### Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server with hot reload (includes `draft: true` posts) |
| `npm run build` | Build production static site into `dist/` (excludes drafts) |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run check` | Run strict Astro & TypeScript diagnostics (`astro check`) |
| `npm run new` | Interactive CLI helper to scaffold a new `.md` or `.mdx` post |

---

## Project Structure

```text
├── .github/workflows/deploy.yml  # Auto-deploy to GitHub Pages on push to main
├── .pages.yml                    # Pages CMS configuration
├── .vscode/                      # Workspace tasks, snippets, settings & extensions
├── public/
│   ├── admin/                    # Sveltia CMS (/admin/)
│   ├── avatar.svg & favicon.svg  # Cellular automaton emblem & favicon
│   └── images/                   # Post & project images/GIFs (images/projects/)
├── scripts/new-post.mjs          # CLI post scaffolder
├── src/
│   ├── components/               # Sidebar, TopBar, RightPanel, SearchModal, Lightbox, MDX widgets
│   ├── config/site.ts            # Central site metadata, links, and Giscus settings
│   ├── content.config.ts         # Astro Content Collection Zod schema
│   ├── content/posts/            # Markdown & MDX posts
│   ├── data/projects.ts          # Projects & Experience entries
│   ├── layouts/BaseLayout.astro  # 3-column shell, SEO meta, and theme script
│   ├── pages/                    # Home, Posts, Categories, Tags, Archives, Projects, About, RSS, Search
│   ├── plugins/                  # Custom remark/rehype plugins (callouts, Mermaid, code wrapper)
│   ├── styles/global.css         # Academic Emerald Chirpy light/dark theme tokens & prose styles
│   └── utils/posts.ts            # Sorting, taxonomy, reading time, and search helpers
└── how-to-use.txt                # Complete authoring & CMS usage guide
```

---

## Deploying Your Own Fork

1. Fork or clone this repository into `<your-username>.github.io`.
2. Update your identity, URL, and links in `src/config/site.ts`, `src/pages/about.astro`, and `src/data/projects.ts`.
3. Update the repository name in `public/admin/config.yml` if using Sveltia CMS.
4. In GitHub repository settings, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
5. Push to `main` — GitHub Actions builds and deploys automatically.

---

## License

Content is licensed under **CC BY 4.0**. Site source code is open for reference and adaptation.
