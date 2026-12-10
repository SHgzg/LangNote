import rss from '@astrojs/rss';
import { getPublishedPosts, sitePath } from '../lib/posts';
import { siteName, siteDescription } from '../lib/site';

export async function GET(context) {
  const posts = await getPublishedPosts();

  return rss({
    title: siteName,
    description: siteDescription,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: sitePath(`posts/${post.slug}/`)
    }))
  });
}
