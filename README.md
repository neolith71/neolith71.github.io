# Abdullah's Notes

Personal writing, technical notes, and reading & study journal — live at **[https://neolith71.github.io](https://neolith71.github.io)**.

Built with **Astro 5**, **Tailwind CSS v4**, **MDX**, **KaTeX**, **Mermaid**, and an **Academic Emerald** Chirpy-inspired 3-column layout.

---

## Which Way Should I Use to Write?

All publishing workflows edit the **exact same Markdown/MDX files** in `src/content/posts/` on the `main` branch. Every save/push triggers GitHub Actions and updates **https://neolith71.github.io/** in ~1 minute.

| Workflow | Best For | Where to Open | Login / Setup |
| --- | --- | --- | --- |
| **VS Code (Local)** | Heavy writing, math/Mermaid live preview, interactive `.mdx` widgets, code snippets | `/home/neolith/Workspace/mywebsite` | Local Git SSH (already set up) |
| **Pages CMS (Web)** | Fastest browser & mobile writing with a Notion-like UI | [app.pagescms.org](https://app.pagescms.org) | Click **Sign in with GitHub** |
| **On-Site Admin (`/admin`)** | Writing directly from your own site URL (`.md` & `.mdx`) | [neolith71.github.io/admin](https://neolith71.github.io/admin/) | One-time GitHub token (stored in browser) |
| **GitHub Web (`github.dev`)** | Quick typo fixes or small edits from any computer | Press `.` on [your GitHub repo](https://github.com/neolith71/neolith71.github.io) | Your GitHub login |

> **Golden Rule for Mixing Local & Browser Editing:**
> Whenever you publish a post from **Pages CMS**, **`/admin`**, or **GitHub**, run **`git pull`** (or click **Sync Changes** in VS Code's Source Control sidebar) before editing locally so your machine stays up to date.

---

## Way 1: Writing & Publishing in VS Code

### 1. Open the Workspace
Open `/home/neolith/Workspace/mywebsite` in VS Code (or run `code /home/neolith/Workspace/mywebsite`).
- Always edit source files inside **`src/`** and **`public/`** — never edit `dist/` (it is auto-generated on build).
- When prompted, click **Install All** to add the recommended extensions from `.vscode/extensions.json` (Markdown All in One, Mermaid Preview, MDX, Astro, and Spell Checker).

### 2. Use Built-In VS Code Tasks (`Ctrl+Shift+P` → `Tasks: Run Task`)
- **`Start Dev Preview (localhost:4321)`** — starts the local server with instant live reload. Draft posts (`draft: true`) appear locally with a **Draft** badge so you can preview them before publishing.
- **`New Post (Interactive)`** — prompts for title, categories, tags, `.md`/`.mdx`, and draft status, creates the file in `src/content/posts/`, and opens it right in a VS Code tab.
- **`Type Check & Production Build`** (`Ctrl+Shift+B`) — verifies TypeScript, schemas, and production output.

*(Or run the CLI directly in the terminal: `npm run new -- "My Note" --category "Notes,Physics" --tags "physics,notes"`.)*

### 3. Tab-Complete Writing Snippets
Inside any `.md` or `.mdx` post, type a keyword and press **`Tab`**:
- `readinglog` — full Reading & Study Journal template (*Essence*, *Key Notes*, *Notable Quotes*, *Open Questions*)
- `quote` — formatted book/paper quote with author & title attribution
- `callout` — Chirpy callout box (`TIP`, `NOTE`, `IMPORTANT`, `WARNING`, `CAUTION`)
- `math` — KaTeX `$$ ... $$` display equation block
- `mermaid` — Mermaid diagram fenced block
- `figure` — image from `/images/` with an italic caption
- `collapsible` / `stepexplorer` — interactive MDX widgets (inside `.mdx` files)

### 4. Adding Images
Drop image files into `public/images/` and reference them in Markdown as:

```markdown
![Short alt text](/images/my-diagram.png)
*Optional caption displayed under the image (click any image to zoom).*
```

### 5. Publishing from VS Code
1. If `draft: true` is set in frontmatter, change it to `draft: false`.
2. Open **Source Control** (`Ctrl+Shift+G`), write a commit message, and click **Commit** → **Sync Changes** (or run `git add . && git commit -m "Add note" && git push`).

---

## Way 2: Writing from Your Own Website (`/admin` — Sveltia CMS)

Your site ships with **Sveltia CMS** mounted at **[https://neolith71.github.io/admin/](https://neolith71.github.io/admin/)** (configured in `public/admin/index.html` and `public/admin/config.yml`).

### One-Time Token Setup (Takes ~1 Minute)
1. Go to **[github.com/settings/personal-access-tokens/new](https://github.com/settings/personal-access-tokens/new)**.
2. Give it a name (e.g. `Abdullahs Notes Admin`) and choose an expiration.
3. Under **Repository access**, select **Only select repositories** → **`neolith71.github.io`**.
4. Under **Repository permissions → Contents**, select **Read and write**.
5. Click **Generate token** and copy it.

### Daily Use
1. Visit **[https://neolith71.github.io/admin/](https://neolith71.github.io/admin/)**.
2. Click **Sign in with Token** and paste your token (saved only in your browser's local storage).
3. Choose **Posts & Notes (.md)** or **Interactive MDX Posts (.mdx)**:
   - Click **New Post**, fill in Title, Description, Date, Categories, Tags, and Body.
   - Upload cover or inline images directly (they save into `public/images/`).
   - Toggle **Draft** on to save work-in-progress without showing it publicly, or off to publish.
4. Click **Publish / Save** — it commits directly to `main` and deploys automatically.

---

## Way 3: Writing with Pages CMS (`app.pagescms.org`)

Configured via `.pages.yml` in the repository root. Great for writing from any browser or phone without managing tokens.

1. Open **[https://app.pagescms.org](https://app.pagescms.org)** and click **Sign in with GitHub**.
2. Select **`neolith71/neolith71.github.io`**.
3. Open **Posts & Notes** in the sidebar to create, edit, filter, or delete posts, or open **Media** to upload/manage files in `public/images/`.
4. Click **Save** to commit directly to `main` and trigger automatic deployment.

---

## Way 4: Quick Edits on GitHub (`github.dev`)

- Visit **[github.com/neolith71/neolith71.github.io](https://github.com/neolith71/neolith71.github.io)** and press **`.`** on your keyboard to open full VS Code in your browser, or browse directly to `src/content/posts/` to edit any file and commit to `main`.

---

## Navigating Your Site & Organizing Content

### Site Structure
- **Home (`/`)**: Pinned posts (`pin: true`) appear first, followed by newest published posts.
- **Categories (`/categories/`)**: Supports top-level streams and nested subcategories — e.g.:
  - `categories: ['Writing']` → essays & reflections
  - `categories: ['Notes', 'Math']` → appears under **Notes** and its **Math** subcategory
  - `categories: ['Reading']` or `categories: ['Learning']` → reading journals, book quotes, and study logs
- **Tags (`/tags/`)**: Cross-cutting topics (e.g. `physics`, `bioengineering`, `reading-journal`, `linux`).
- **Archives (`/archives/`)**: Year-by-year vertical timeline of all published entries.
- **About (`/about/`)**: Your intro, focus areas, live *Currently Reading & Studying* snapshot, and projects.
- **Instant Search**: Press **`Ctrl+K`** (`⌘K` on macOS) or **`/`** anywhere on the site to search titles, tags, categories, quotes, and body text.
- **Light / Dark Theme**: Follows your OS preference by default; toggle manually from the left sidebar footer.

### Frontmatter Reference

```yaml
---
title: "Post Title"
description: "Short 1–2 sentence summary shown on cards, search, and SEO previews."
pubDate: 2026-12-28
updatedDate: 2026-12-29 # optional
categories:
  - Notes
  - Physics # optional subcategory
tags:
  - physics
  - reading-journal
pin: false      # true pins to the top of Home
draft: false    # true shows in local `npm run dev`, hides from live site
toc: true       # toggle Table of Contents
comments: true  # toggle Giscus comments
image:          # optional hero image
  src: /images/my-diagram.png
  alt: "Descriptive alt text"
  caption: "Optional caption shown below the image"
---
```

### Markdown & MDX Features Cheat Sheet
- **Math (KaTeX)**: Inline `$E = mc^2$` or display `$$\theta_{t+1} = \theta_t - \eta \nabla_\theta \mathcal{L}(\theta_t)$$`.
- **Code Blocks**: Fenced blocks (`` ```python ``) get dual light/dark Shiki syntax highlighting, language header, and a one-click **Copy** button.
- **Mermaid Diagrams**: Use `` ```mermaid `` — renders SVG client-side and auto-switches colors on Light/Dark toggle.
- **Callouts**: Use `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, or `> [!CAUTION]`.
- **Book Quotes**:
  ```markdown
  > "What I cannot create, I do not understand."
  > <footer>— Richard P. Feynman</footer>
  ```
- **Draft Reference Templates**: Three feature-demo posts live in `src/content/posts/` with `draft: true` — run `npm run dev` anytime to preview live examples of math, Mermaid, callouts, and interactive MDX components.

---

## Project Map (Where Everything Lives)

| File / Folder | Purpose |
| --- | --- |
| `src/config/site.ts` | Site title, tagline, author, URL, avatar path, social links (GitHub, Email, optional LinkedIn), license, and Giscus config |
| `src/pages/about.astro` | Your About page (update *Currently Reading & Studying* and *Projects* here) |
| `src/content/posts/` | All `.md` and `.mdx` posts, notes, and reading logs |
| `public/images/` | Images used inside posts (referenced as `/images/<file>`) |
| `public/avatar.svg` & `public/favicon.svg` | Your Academic Emerald Cellular Automaton avatar and favicon |
| `src/styles/global.css` | Chirpy Light/Dark theme tokens (`--accent`), typography, callouts, and code block styling |
| `src/content.config.ts` | Astro content schema & CMS-safe frontmatter validation |
| `public/admin/` | Sveltia CMS (`index.html` & `config.yml`) served at `/admin/` |
| `.pages.yml` | Pages CMS (`app.pagescms.org`) configuration |
| `.vscode/` | VS Code tasks, writing snippets, editor settings, and extension recommendations |
| `.github/workflows/deploy.yml` | Automatic GitHub Pages build & deploy workflow on push to `main` |

---

## Optional: Enabling Giscus Comments

1. Enable **Discussions** in your GitHub repo settings (`neolith71/neolith71.github.io`).
2. Visit **[giscus.app](https://giscus.app)**, select `neolith71/neolith71.github.io`, and copy `data-repo-id` and `data-category-id`.
3. Paste those values into `SITE.giscus` inside `src/config/site.ts`, set `enabled: true`, and push to `main`.
