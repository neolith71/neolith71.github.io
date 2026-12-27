import { getCollection, type CollectionEntry } from 'astro:content';
import readingTime from 'reading-time';
import { SITE } from '@/config/site';

export type PostEntry = CollectionEntry<'posts'>;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getPostSlug(post: PostEntry): string {
  return post.id.replace(/\.(md|mdx)$/i, '');
}

export function getPostUrl(post: PostEntry): string {
  return `/posts/${getPostSlug(post)}/`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(SITE.locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatMonthDay(date: Date): string {
  return new Intl.DateTimeFormat(SITE.locale, {
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(date);
}

export function getReadingStats(body: string | undefined): {
  minutes: number;
  words: number;
  text: string;
} {
  const stats = readingTime(body || '');
  const minutes = Math.max(1, Math.ceil(stats.minutes));
  return {
    minutes,
    words: stats.words,
    text: `${minutes} min read`,
  };
}

/**
 * Returns all posts visible in the current environment:
 * - Production builds exclude `draft: true`
 * - Local dev includes drafts so authors can preview them
 */
export async function getPublishedPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return all.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/** Home feed sort: pinned posts first, then newest pubDate */
export function sortPostsForHome(posts: PostEntry[]): PostEntry[] {
  return [...posts].sort((a, b) => {
    if (a.data.pin !== b.data.pin) {
      return a.data.pin ? -1 : 1;
    }
    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

/** Right sidebar: recently updated (or published) posts */
export function getRecentlyUpdated(
  posts: PostEntry[],
  limit: number = SITE.recentlyUpdatedCount,
): PostEntry[] {
  return [...posts]
    .sort((a, b) => {
      const aTime = (a.data.updatedDate ?? a.data.pubDate).valueOf();
      const bTime = (b.data.updatedDate ?? b.data.pubDate).valueOf();
      return bTime - aTime;
    })
    .slice(0, limit);
}

export interface CategoryGroup {
  name: string;
  slug: string;
  count: number;
  subcategories: {
    name: string;
    slug: string;
    count: number;
  }[];
}

/**
 * Builds Chirpy-style hierarchical category tree.
 * Example: `categories: ['Notes', 'Math']` counts under top-level `Notes`
 * AND subcategory `Math`.
 */
export function getCategoriesTree(posts: PostEntry[]): CategoryGroup[] {
  const map = new Map<
    string,
    {
      name: string;
      slug: string;
      count: number;
      subs: Map<string, { name: string; slug: string; count: number }>;
    }
  >();

  for (const post of posts) {
    const cats = post.data.categories;
    if (!cats || cats.length === 0) continue;

    const top = cats[0];
    const topSlug = slugify(top);
    if (!map.has(topSlug)) {
      map.set(topSlug, { name: top, slug: topSlug, count: 0, subs: new Map() });
    }
    const group = map.get(topSlug)!;
    group.count += 1;

    if (cats.length > 1) {
      const sub = cats[1];
      const subSlug = slugify(sub);
      if (!group.subs.has(subSlug)) {
        group.subs.set(subSlug, { name: sub, slug: subSlug, count: 0 });
      }
      group.subs.get(subSlug)!.count += 1;
    }
  }

  return Array.from(map.values())
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((g) => ({
      name: g.name,
      slug: g.slug,
      count: g.count,
      subcategories: Array.from(g.subs.values()).sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    }));
}

export interface FlatCategory {
  name: string;
  slug: string;
  parent?: string;
  posts: PostEntry[];
}

export function getAllCategoriesFlat(posts: PostEntry[]): FlatCategory[] {
  const map = new Map<string, FlatCategory>();

  for (const post of posts) {
    const cats = post.data.categories;
    cats.forEach((cat, idx) => {
      const slug = slugify(cat);
      if (!map.has(slug)) {
        map.set(slug, {
          name: cat,
          slug,
          parent: idx > 0 ? cats[idx - 1] : undefined,
          posts: [],
        });
      }
      map.get(slug)!.posts.push(post);
    });
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export interface TagInfo {
  name: string;
  slug: string;
  count: number;
  posts: PostEntry[];
}

export function getTagsList(posts: PostEntry[]): TagInfo[] {
  const map = new Map<string, TagInfo>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugify(tag);
      if (!map.has(slug)) {
        map.set(slug, { name: tag, slug, count: 0, posts: [] });
      }
      const entry = map.get(slug)!;
      entry.count += 1;
      entry.posts.push(post);
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.name.localeCompare(b.name);
  });
}

export function getRelatedPosts(
  current: PostEntry,
  allPosts: PostEntry[],
  limit = 3,
): PostEntry[] {
  const currentTags = new Set(current.data.tags.map(slugify));
  const currentCats = new Set(current.data.categories.map(slugify));

  return allPosts
    .filter((p) => p.id !== current.id)
    .map((p) => {
      let score = 0;
      for (const t of p.data.tags) {
        if (currentTags.has(slugify(t))) score += 2;
      }
      for (const c of p.data.categories) {
        if (currentCats.has(slugify(c))) score += 1;
      }
      return { post: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf();
    })
    .slice(0, limit)
    .map((item) => item.post);
}

/** Strips Markdown/MDX syntax for clean full-text search indexing */
export function stripMarkdown(markdown: string | undefined): string {
  if (!markdown) return '';
  return markdown
    .replace(/^import\s+.*$/gm, ' ')
    .replace(/^export\s+.*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]+\$/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
