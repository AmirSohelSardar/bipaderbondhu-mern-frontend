import { get } from '../lib/api';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const d = await get('/api/post/getposts?limit=1000').catch(() => null);
  return ['', '/stories', '/about', '/team', '/contact', '/donate', ...(d?.posts || []).map(p => `/stories/${p.slug}`)].map(p => ({ url: 'https://www.bipaderbondhu.in' + p }));
}
