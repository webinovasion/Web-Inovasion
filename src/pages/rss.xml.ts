import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

import { siteData } from '../data/site';

export async function GET(context: APIContext) {
  const now = new Date();
  const posts = (await getCollection('blog', ({ data }) => !data.draft && data.pubDate <= now))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: `${siteData.name} Blog`,
    description: 'Artikel dan panduan seputar website bisnis, company profile, katalog produk, dan SEO lokal.',
    site: context.site ?? siteData.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>id-ID</language>',
  });
}
