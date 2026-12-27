#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const POSTS_DIR = path.resolve(process.cwd(), 'src/content/posts');

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseArgs(argv) {
  const result = {
    title: '',
    categories: ['Writing'],
    tags: [],
    mdx: false,
    draft: false,
    pin: false,
    open: false,
  };

  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--category' || arg === '-c') {
      const val = argv[++i] || '';
      result.categories = val
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === '--tags' || arg === '-t') {
      const val = argv[++i] || '';
      result.tags = val
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === '--mdx') {
      result.mdx = true;
    } else if (arg === '--draft' || arg === '-d') {
      result.draft = true;
    } else if (arg === '--pin') {
      result.pin = true;
    } else if (arg === '--open' || arg === '-o') {
      result.open = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log(`Usage: npm run new -- "Post Title" [options]

Options:
  -c, --category "Notes,Math"   Comma-separated category hierarchy (default: Writing)
  -t, --tags "tag1,tag2"        Comma-separated tags
  --mdx                         Create an .mdx file instead of .md
  -d, --draft                   Mark post as draft: true
  --pin                         Pin post to top of Home feed
  -o, --open                    Open the created file in VS Code automatically
`);
      process.exit(0);
    } else {
      positional.push(arg);
    }
  }

  result.title = positional.join(' ').trim();
  return result;
}

async function promptInteractive(defaults) {
  const rl = readline.createInterface({ input, output });
  try {
    const title = (await rl.question('Post title: ')).trim();
    if (!title) {
      console.error('Error: Title is required.');
      process.exit(1);
    }

    const catInput = (
      await rl.question('Categories (comma-separated, default: Writing): ')
    ).trim();
    const tagInput = (
      await rl.question('Tags (comma-separated, optional): ')
    ).trim();
    const mdxInput = (
      await rl.question('Use MDX for interactive components? (y/N): ')
    ).trim();
    const draftInput = (
      await rl.question('Start as draft? (y/N): ')
    ).trim();

    return {
      ...defaults,
      title,
      categories: catInput
        ? catInput
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : ['Writing'],
      tags: tagInput
        ? tagInput
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      mdx: mdxInput.toLowerCase() === 'y',
      draft: draftInput.toLowerCase() === 'y',
    };
  } finally {
    rl.close();
  }
}

async function main() {
  const parsed = parseArgs(process.argv.slice(2));
  const opts = parsed.title ? parsed : await promptInteractive(parsed);

  const slug = slugify(opts.title);
  if (!slug) {
    console.error('Error: Could not generate a valid filename slug from the title.');
    process.exit(1);
  }

  const ext = opts.mdx ? 'mdx' : 'md';
  const filePath = path.join(POSTS_DIR, `${slug}.${ext}`);

  try {
    await fs.access(filePath);
    console.error(`Error: File already exists at ${path.relative(process.cwd(), filePath)}`);
    process.exit(1);
  } catch {
    // File does not exist; proceed.
  }

  const today = new Date().toISOString().slice(0, 10);
  const categoriesYaml = opts.categories.map((c) => `  - ${JSON.stringify(c)}`).join('\n');
  const tagsYaml =
    opts.tags.length > 0
      ? opts.tags.map((t) => `  - ${JSON.stringify(t)}`).join('\n')
      : '  - notes';

  const mdxImports = opts.mdx
    ? `\nimport Callout from '@/components/mdx/Callout.astro';\nimport Collapsible from '@/components/mdx/Collapsible.astro';\n`
    : '';

  const content = `---
title: ${JSON.stringify(opts.title)}
description: "Write a concise 1–2 sentence summary here."
pubDate: ${today}
categories:
${categoriesYaml}
tags:
${tagsYaml}
pin: ${opts.pin}
draft: ${opts.draft}
toc: true
comments: true
---
${mdxImports}
Start writing here...

## Overview

> [!TIP]
> You can use KaTeX math ($E = mc^2$), Mermaid diagrams, code blocks, and images right out of the box.
`;

  await fs.mkdir(POSTS_DIR, { recursive: true });
  await fs.writeFile(filePath, content, 'utf8');

  console.log(`Created: ${path.relative(process.cwd(), filePath)}`);

  if (opts.open) {
    const res = spawnSync('code', ['-r', filePath], { stdio: 'ignore' });
    if (res.error) {
      console.log('Tip: Ctrl+Click the path above to open it in your editor.');
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
