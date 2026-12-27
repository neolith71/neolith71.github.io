import type { APIRoute } from 'astro';
import {
  formatDate,
  getPostUrl,
  getPublishedPosts,
  stripMarkdown,
} from '@/utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const index = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    url: getPostUrl(post),
    date: formatDate(post.data.pubDate),
    categories: post.data.categories,
    tags: post.data.tags,
    content: stripMarkdown(post.body),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
