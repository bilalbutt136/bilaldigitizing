import { MASTER_DEFAULT_BLOGS, getBlogSlug } from '../src/data/blogsData';
import { createAdminClient } from '../src/lib/supabase/admin';

export const revalidate = 3600;

export default async function sitemap() {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bdigitizing.com';
  const baseUrl = rawUrl.replace(/\/+$/, '');
  const now = new Date('2026-11-28T00:00:00Z');

  let dbBlogEntries = [];
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from('blogs')
      .select('id, slug, updated_at, created_at')
      .order('created_at', { ascending: false });
    if (Array.isArray(data) && data.length > 0) {
      dbBlogEntries = data
        .map((post) => {
          const slug = getBlogSlug(post);
          if (!slug) return null;
          return {
            url: `${baseUrl}/blogs/${slug}`,
            lastModified: post.updated_at || post.created_at || now,
            changeFrequency: 'monthly',
            priority: 0.7
          };
        })
        .filter(Boolean);
    }
  } catch {}

  const defaultBlogEntries = MASTER_DEFAULT_BLOGS
    .filter((post) => getBlogSlug(post) !== 'vector-color-separation-screen-printing')
    .map((post) => ({
      url: `${baseUrl}/blogs/${getBlogSlug(post)}`,
      lastModified: post.publishedDate || now,
      changeFrequency: 'monthly',
      priority: 0.7
    }));

  const seenBlogUrls = new Set();
  const blogEntries = [...dbBlogEntries, ...defaultBlogEntries].filter((entry) => {
    if (entry.url.includes('vector-color-separation-screen-printing')) return false;
    if (seenBlogUrls.has(entry.url)) return false;
    seenBlogUrls.add(entry.url);
    return true;
  });

  return [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services/embroidery-digitizing`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/custom-patches`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/pricing`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/order`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/portfolio`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/blogs`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...blogEntries,
    { url: `${baseUrl}/faqs`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 }
  ];
}
