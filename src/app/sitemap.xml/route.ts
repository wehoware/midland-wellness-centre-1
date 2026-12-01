import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';
import { fetchServices, fetchBlogs } from '@/lib/api';
import { getLocalServices } from '@/lib/localServices';

export async function GET() {
  const baseUrl = SITE_URL;
  const currentDate = new Date().toISOString().split('T')[0];

  const staticPages = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact-us`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/appointments`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  // Dynamic service pages — remote API with local fallback
  let serviceSlugs: string[] = [];
  try {
    const response = await fetchServices({ limit: 100 });
    serviceSlugs = response.data.map((s) => s.slug).filter(Boolean);
  } catch {
    serviceSlugs = [];
  }
  if (serviceSlugs.length === 0) {
    serviceSlugs = getLocalServices().map((s) => s.slug);
  }

  // Dynamic blog posts
  let blogSlugs: string[] = [];
  try {
    const response = await fetchBlogs({ limit: 100 });
    blogSlugs = response.data.map((b) => b.slug).filter(Boolean);
  } catch {
    blogSlugs = [];
  }

  const dynamicPages = [
    ...serviceSlugs.map((slug) => ({
      url: `${baseUrl}/services/${slug}`,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    ...blogSlugs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
  ];

  const allPages = [...staticPages, ...dynamicPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
