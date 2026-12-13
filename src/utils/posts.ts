import { getCollection, type CollectionEntry } from "astro:content";

import { slugify } from "./slug";

export type BlogPost = CollectionEntry<"blog">;

export interface TermGroup {
  name: string;
  slug: string;
  posts: BlogPost[];
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const now = new Date();
  return (await getCollection("blog", ({ data }) => !data.draft && data.pubDate <= now)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

function groupBy(posts: BlogPost[], getTerms: (post: BlogPost) => string[]): TermGroup[] {
  const groups = new Map<string, BlogPost[]>();

  for (const post of posts) {
    for (const term of new Set(getTerms(post))) {
      const existing = groups.get(term) ?? [];
      existing.push(post);
      groups.set(term, existing);
    }
  }

  return [...groups.entries()]
    .map(([name, groupedPosts]) => ({
      name,
      slug: slugify(name),
      posts: groupedPosts,
    }))
    .sort(
      (a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, "id"),
    );
}

export async function getCategoryGroups(minPosts = 1): Promise<TermGroup[]> {
  const posts = await getPublishedPosts();
  return groupBy(posts, (post) => [post.data.category]).filter(
    (group) => group.posts.length >= minPosts,
  );
}

export async function getTagGroups(minPosts = 1): Promise<TermGroup[]> {
  const posts = await getPublishedPosts();
  return groupBy(posts, (post) => post.data.tags).filter(
    (group) => group.posts.length >= minPosts,
  );
}

export function getWordCount(post: BlogPost): number {
  const words = post.body?.split(/\s+/).filter((token) => /[a-zA-Z0-9]/.test(token)).length ?? 0;
  return words;
}

export function getReadingTime(post: BlogPost): number {
  return Math.max(1, Math.round(getWordCount(post) / 200));
}

export function getRelatedPosts(posts: BlogPost[], current: BlogPost, limit = 3): BlogPost[] {
  const currentTags = new Set(current.data.tags.map((tag) => tag.toLowerCase()));

  return posts
    .filter((post) => post.id !== current.id)
    .map((post) => {
      const sharedTags = post.data.tags.filter((tag) =>
        currentTags.has(tag.toLowerCase()),
      ).length;
      const sameCategory = post.data.category === current.data.category ? 1 : 0;
      return { post, score: sharedTags * 2 + sameCategory };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf(),
    )
    .slice(0, limit)
    .map(({ post }) => post);
}
