export interface SocialLink {
  name: string;
  href: string;
  icon: 'github' | 'twitter' | 'linkedin' | 'email' | 'rss';
  external?: boolean;
}

export interface GiscusConfig {
  enabled: boolean;
  repo: `${string}/${string}` | '';
  repoId: string;
  category: string;
  categoryId: string;
  mapping: 'pathname' | 'url' | 'title' | 'og:title';
  strict: '0' | '1';
  reactionsEnabled: '0' | '1';
  emitMetadata: '0' | '1';
  inputPosition: 'top' | 'bottom';
  lang: string;
}

export const SITE = {
  /** Primary site title shown in the sidebar, header, and browser tabs */
  title: "Abdullah's Notes",
  /** Short subtitle displayed under your title in the left sidebar */
  tagline: 'Notes on computing, math, physics, bioengineering, and reading.',
  /** Meta description for SEO & OpenGraph */
  description:
    'Personal technical blog, study notes, and reading journal by Muhammad Abdullah — covering computer science, AI/ML, mathematics, systems, physics, and bioengineering.',
  /**
   * Canonical site URL for GitHub Pages.
   */
  url: 'https://neolith71.github.io',
  /** Author information */
  author: 'Muhammad Abdullah',
  /** Avatar image in /public */
  avatar: '/avatar.svg',
  /** Default OpenGraph preview image in /public */
  ogImage: '/avatar.svg',
  /** Locale for date formatting */
  locale: 'en-US',
  /** Pagination & sidebar panel limits */
  postsPerPage: 10,
  recentlyUpdatedCount: 5,
  trendingTagsCount: 10,
  /** Footer license / copyright line */
  license: 'CC BY 4.0',
  /** Social links rendered at the bottom of the left sidebar */
  social: [
    {
      name: 'GitHub',
      href: 'https://github.com/neolith71',
      icon: 'github',
      external: true,
    },
    {
      name: 'Email',
      href: 'mailto:abdullamuhammad997@gmail.com',
      icon: 'email',
      external: false,
    },
    // Uncomment and paste your LinkedIn profile URL whenever ready:
    // {
    //   name: 'LinkedIn',
    //   href: 'https://linkedin.com/in/your-handle',
    //   icon: 'linkedin',
    //   external: true,
    // },
  ] as SocialLink[],
  /**
   * Giscus comments (powered by GitHub Discussions).
   * Enable Discussions on neolith71/neolith71.github.io, get your IDs from
   * https://giscus.app, and set `enabled: true`.
   */
  giscus: {
    enabled: false,
    repo: 'neolith71/neolith71.github.io',
    repoId: '',
    category: 'Announcements',
    categoryId: '',
    mapping: 'pathname',
    strict: '0',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'bottom',
    lang: 'en',
  } satisfies GiscusConfig,
} as const;
