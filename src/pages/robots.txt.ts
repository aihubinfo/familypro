import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Generating robots.txt requires an absolute Astro site URL.');

  const base = import.meta.env.BASE_URL;
  const baseUrl = base.endsWith('/') ? base : `${base}/`;
  const sitemap = new URL(`${baseUrl}sitemap-index.xml`, site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
