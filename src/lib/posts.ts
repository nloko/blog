import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const SITE = {
  title: 'Neil Loknath',
  description: 'Software, apps, and stuff.',
};

const FILENAME = /(\d{4})-(\d{2})-\d{2}-([^/]+)\.md$/;

/**
 * Preserves the Jekyll permalink /blog/:year/:month/:title/, all taken from the
 * YYYY-MM-DD-slug.md filename. (post.id can't be used: the glob loader swaps in
 * the `slug` front matter that the WordPress-imported posts carry.)
 */
export function postParams(post: Post) {
  const m = post.filePath?.match(FILENAME);
  if (!m) throw new Error(`Post filename must look like YYYY-MM-DD-slug.md: ${post.filePath}`);
  const [, year, month, slug] = m;
  return { year, month, slug };
}

export function postUrl(post: Post): string {
  const { year, month, slug } = postParams(post);
  return `/blog/${year}/${month}/${slug}/`;
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Front-matter summary, else the first prose paragraph as plain text. */
export function excerpt(post: Post, max = 200): string {
  if (post.data.summary) return post.data.summary;
  const para =
    (post.body ?? '')
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !/^(#|<|!\[|\{[:%]|```|---|- |\* |\d+\. )/.test(p)) ?? '';
  const text = para
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? text.slice(0, max).replace(/\s+\S*$/, '') + '…' : text;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
