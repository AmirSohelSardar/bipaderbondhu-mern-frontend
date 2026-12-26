import { notFound } from 'next/navigation';
import clean from 'sanitize-html';
import Comments from '../../../components/Comments';
import { get } from '../../../lib/api';
const load = async slug => { const d = await get(`/api/post/post/${encodeURIComponent(decodeURIComponent(slug))}`); return d?.post || d; };
export async function generateMetadata({ params }) {
  const p = await load((await params).slug);
  return p ? { title: `${p.title} | Bipader Bondhu`, openGraph: { images: [p.image] } } : {};
}
export default async function Story({ params }) {
  const p = await load((await params).slug);
  if (!p) notFound();
  const html = clean(p.content || '', { allowedTags: clean.defaults.allowedTags.concat('img'), allowedAttributes: { a: ['href'], img: ['src', 'alt'] } });
  return (
    <main className="rise mx-auto max-w-3xl px-6 py-14">
      <div className="progress" />
      <p className="font-bold text-leaf">{p.category} · {Math.max(1, Math.ceil(html.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200))} min read</p>
      <h1 className="text-4xl font-extrabold text-ink">{p.title}</h1>
      <p className="mt-2 text-slate-500">{new Date(p.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })} · by Admin</p>
      {p.summary && <p className="mt-4 border-l-4 border-leaf pl-4 text-xl">{p.summary}</p>}
      <img src={p.image} alt={p.imageAlt || p.title} className="my-8 w-full rounded-3xl" />
      <div className="space-y-4 text-lg leading-relaxed [&_a]:underline [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-bold [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="mt-10 flex gap-3 border-t border-line pt-6"><a className="btn bg-green-600 text-white" href={'https://wa.me/?text=' + encodeURIComponent(`${p.title} https://www.bipaderbondhu.in/stories/${p.slug}`)}>Share on WhatsApp</a><a className="btn bg-ink text-white" href={`https://www.facebook.com/sharer/sharer.php?u=https://www.bipaderbondhu.in/stories/${p.slug}`}>Facebook</a><a className="btn border border-line" href="/stories">All stories</a></div>
      <Comments postId={p._id} />
    </main>
  );
}
