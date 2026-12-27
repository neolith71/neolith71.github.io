# Personal Writing, Notes & Learning Website

A fast, Chirpy-inspired personal website built with **Astro 5**, **Tailwind CSS v4**, and **MDX**—designed for publishing essays, technical notes, math derivations, diagrams, and learning experiences on GitHub Pages.

## Features

- **Faithful Chirpy 3-Column Layout**: Fixed left sidebar (avatar, tagline, navigation, light/dark toggle, social links), clean post feed, and right panel (Recently Updated, Trending Tags, sticky scroll-spy Table of Contents).
- **Rich Authoring Pipeline**:
  - Syntax-highlighted code blocks (Shiki dual light/dark themes) with language header and one-click **Copy** button
  - **KaTeX** inline (`$...$`) and display (`$$...$$`) math equations
  - **Mermaid** diagrams (` ```mermaid `) that re-render automatically on Light/Dark theme switch
  - GitHub/Obsidian-style Markdown **callouts** (`> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]`)
  - Click-to-zoom **Image Lightbox** with captions
  - Interactive **MDX** components (`Callout`, `Collapsible`, `StepExplorer`)
- **Reader Experience**: Instant client-side full-text search (`Ctrl/Cmd+K` or `/`), Categories (with subcategories), Tags, chronological Archives, pinned posts, reading time, related posts, Prev/Next navigation, draft preview mode, RSS (`/rss.xml`), sitemap, OpenGraph metadata, and **Giscus** comments.

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

---

## Personalizing Your Site

1. Edit **`src/config/site.ts`**:
   - Set your `title`, `tagline`, `description`, `author`, `url` (`https://<your-username>.github.io`), and `social` links.
2. Replace **`public/avatar.svg`** (or point `SITE.avatar` to `/avatar.png` / `/avatar.jpg`).
3. Edit **`src/pages/about.astro`** with your own story and interests.
4. *(Optional)* Remove or replace the 3 sample posts in **`src/content/posts/`**.

---

## Writing & Publishing New Posts

### Option A: Browser Editors (Write from the Web)
- **Pages CMS (easiest "Sign in with GitHub")**: Visit [app.pagescms.org](https://app.pagescms.org), sign in with GitHub, and select `neolith71/neolith71.github.io` (configured via `.pages.yml`).
- **On-Site Admin (`/admin`)**: Visit [https://neolith71.github.io/admin/](https://neolith71.github.io/admin/) (powered by Sveltia CMS via `public/admin/`), click **Sign in with Token**, and paste a GitHub Personal Access Token with **Contents: Read and write** permission on `neolith71/neolith71.github.io`.

### Option B: VS Code / CLI
Use VS Code's `Tasks: Run Task` → **New Post (Interactive)** or run the CLI helper:

```bash
# Interactive prompt
npm run new

# Direct flags
npm run new -- "My New Note" --category "Notes,Math" --tags "math,learning"
npm run new -- "Interactive Demo" --category "Learning" --mdx --draft
```

### Frontmatter Reference

```yaml
---
title: "Post Title"
description: "Short 1–2 sentence summary shown on cards and SEO tags."
pubDate: 2026-12-26
updatedDate: 2026-12-27 # optional
categories:
  - Notes
  - Math # optional subcategory
tags:
  - optimization
  - learning
pin: false      # true pins to the top of Home
draft: false    # true shows in `npm run dev`, hides from production builds
toc: true       # toggle Table of Contents
comments: true  # toggle Giscus comments
image:          # optional hero image
  src: /images/my-diagram.png
  alt: "Descriptive alt text"
  caption: "Optional caption shown below the image"
---
```

---

## Enabling Giscus Comments

1. Enable **Discussions** in your GitHub repository settings (`neolith71/neolith71.github.io`).
2. Visit [giscus.app](https://giscus.app), select `neolith71/neolith71.github.io`, and copy `data-repo-id` and `data-category-id`.
3. Paste those values into `SITE.giscus` inside `src/config/site.ts` and set `enabled: true`.

---

## Deploying to GitHub Pages (`https://neolith71.github.io`)

1. Create a public GitHub repository named **`neolith71.github.io`** (the local Git remote is already pointed at `https://github.com/neolith71/neolith71.github.io.git`).
2. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Initial commit: Abdullah's Notes"
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Every subsequent `git push` to `main` automatically builds and deploys your site!
