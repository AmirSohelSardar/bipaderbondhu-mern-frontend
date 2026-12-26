import Link from 'next/link';
import { get } from '../../lib/api';
export const metadata = { title: 'Stories | Bipader Bondhu', description: 'News and stories from the work of Bipader Bondhu.' };
export default async function Stories({ searchParams }) {
  const { q = '', page = '1' } = await searchParams;
  const n = Math.max(1, parseInt(page) || 1);
  const d = await get(`/api/post/getposts?limit=9&startIndex=${(n - 1) * 9}&searchTerm=${encodeURIComponent(q)}`);
  const link = p => `/stories?page=${p}&q=${encodeURIComponent(q)}`;
  return (
    <main className="rise mx-auto max-w-6xl px-6 py-14">
      <h1 className="text-4xl font-extrabold">Our stories</h1>
      <form className="mt-6 flex items-center gap-2 rounded-full border border-line bg-white p-2 shadow-lg"><span className="pl-3" aria-hidden>🔍</span><input name="q" defaultValue={q} placeholder="Search stories by title or word" className="min-w-0 flex-1 bg-transparent px-2 py-2 outline-none" /><button className="btn shrink-0 bg-ink py-2 text-white">Search</button></form>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {d.posts.map(p => <Link key={p._id} href={`/stories/${p.slug}`} className="overflow-hidden rounded-3xl bg-white shadow transition hover:-translate-y-2 hover:shadow-2xl">
          <img src={p.image} alt={p.title} className="h-52 w-full object-cover" /><h2 className="p-5 font-bold">{p.title}</h2></Link>)}
      </div>
      {!d.posts.length && <p>No stories found.</p>}
      <div className="mt-8 flex gap-4">{n > 1 && <Link href={link(n - 1)}>← Newer</Link>}{d.posts.length === 9 && <Link href={link(n + 1)}>Older →</Link>}</div>
    </main>
  );
}
