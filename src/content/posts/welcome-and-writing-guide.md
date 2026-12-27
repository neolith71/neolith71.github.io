---
title: "Welcome to My Notes & Writing Guide"
description: "How this personal site is structured for publishing essays, technical notes, and learning logs — plus a quick tour of callouts, images, and workflow."
pubDate: 2026-12-20
updatedDate: 2026-12-26
categories:
  - Writing
tags:
  - writing
  - workflow
  - guide
pin: false
draft: true
toc: true
comments: true
image:
  src: /images/optimization-landscape.svg
  alt: "Contour plot illustrating gradient descent trajectories"
  caption: "Click any figure or image inside a post to open the interactive lightbox zoom."
---

Welcome! This site is a personal space for sharing **long-form writing**, **technical notes**, and **learning experiences** in public. It is inspired by clean academic and engineering blogs—prioritizing fast loading, crisp typography, comfortable dark mode, and effortless navigation.

> [!TIP]
> Press `Ctrl+K` (or `⌘K` on macOS, or `/`) anywhere on the site to open instant full-text search across every post, category, tag, and paragraph.

## How Content Is Organized

Everything lives in one unified chronological feed, structured through **Categories** and **Tags**:

| Category | Best For | Example Topics |
| --- | --- | --- |
| **Writing** | Polished essays and reflections | Engineering lessons, mental models, book reviews |
| **Notes** | Reference notes & deep dives | Math derivations, algorithms, system design (`Notes › Math`) |
| **Learning** | Active learning logs & experiments | Paper walkthroughs, interactive demos, weekly learnings |

> [!NOTE] Hierarchical Categories
> Assigning `categories: ['Notes', 'Math']` automatically groups a post under both **Notes** and its **Math** subcategory on the Categories page.

## Callout Boxes

You can write standard GitHub/Obsidian-style callouts directly in Markdown without needing any JSX:

> [!IMPORTANT] Writing in Public
> You don't have to wait until a topic is "finished" before sharing notes. Set `draft: true` in frontmatter while iterating locally—drafts appear in `npm run dev` with a badge and are automatically omitted from production builds.

> [!WARNING] Personalizing Before Deploying
> Before pushing to `<your-username>.github.io`, update `src/config/site.ts` with your name, site title, canonical GitHub Pages URL, and social links.

## Creating a New Post

Run the built-in CLI scaffolder from the repository root:

```bash
# Interactive mode (prompts for title, category, tags, and format)
npm run new

# Or pass flags directly
npm run new -- "Notes on Attention Mechanisms" --category "Notes,ML" --tags "transformers,math"
```

When you're ready to publish, commit and push to `main`—GitHub Actions builds the Astro site and deploys it automatically to GitHub Pages.
