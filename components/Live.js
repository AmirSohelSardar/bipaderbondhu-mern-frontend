'use client';
import { useEffect, useState } from 'react';
import Form from './Form';
import Notice from './Notice';
import Status from './Status';

const yt = url => url?.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1];
const rail = 'mt-6 flex snap-x gap-5 overflow-x-auto pb-4';
const Section = ({ title, children }) => <section className="rise mx-auto mt-20 max-w-6xl px-6"><h2 className="text-3xl font-bold">{title}</h2>{children}</section>;

export default function Live() {
  const [items, setItems] = useState([]), [open, setOpen] = useState(null), [seen, setSeen] = useState([]);
  useEffect(() => { try { setSeen(JSON.parse(localStorage.getItem('bb_seen')) || []); } catch {} }, []);
  useEffect(() => {
    const load = () => fetch('/api/content').then(r => r.ok ? r.json() : null).then(d => d && setItems(d)).catch(() => {});
    load(); const t = setInterval(load, 30000); return () => clearInterval(t);
  }, []);
  const of = k => items.filter(i => i.kind === k);
  const see = s => {
    setOpen(s);
    const next = [...new Set([...seen, s._id])]; setSeen(next); try { localStorage.setItem('bb_seen', JSON.stringify(next.slice(-50))); } catch {}
    let guest; try { guest = localStorage.getItem('bb_guest') || crypto.randomUUID(); localStorage.setItem('bb_guest', guest); } catch { guest = 'unknown'; }
    fetch('/api/content/view/' + s._id, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ guest }) });
  };
  const [status, notices, campaigns, videos, people] = ['status', 'notice', 'campaign', 'video', 'volunteer'].map(of);
  return (
    <>
      <Status items={status} />
      {notices.length > 0 && <Section title="📌 Digital notice board"><ul className="mt-6 space-y-3">{notices.slice(0, 2).map(n => <Notice key={n._id} n={n} />)}</ul><a href="/notices" className="btn mt-4 bg-leaf text-white">View all notices</a></Section>}
      {campaigns.length > 0 && <Section title="Fundraising campaigns"><div className={rail}>{campaigns.map(c => <a key={c._id} href={'/campaigns/' + encodeURIComponent((c.title || '').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')) + '-' + c._id} className="group w-full shrink-0 snap-start overflow-hidden rounded-3xl border md:w-96 border-line bg-white shadow transition hover:-translate-y-2 hover:shadow-2xl">{c.image && <img src={c.image} alt={c.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />}<div className="p-5"><h3 className="text-xl font-bold text-ink">{c.title}</h3><p className="line-clamp-3">{c.text}</p><div className="my-3 h-2 rounded-full bg-line"><div className="h-2 rounded-full bg-leaf" style={{ width: Math.min(100, 100 * (c.raised || 0) / (c.goal || 1)) + '%' }} /></div><b>₹{(c.raised || 0).toLocaleString('en-IN')} of ₹{(c.goal || 0).toLocaleString('en-IN')}</b><span className="mt-3 block font-bold text-leaf">View and donate →</span></div></a>)}</div></Section>}
      {videos.length > 0 && <Section title="Videos"><div className={rail}>{videos.filter(v => yt(v.url)).map(v => <figure key={v._id} className="w-full shrink-0 snap-start md:w-[28rem]"><iframe className="aspect-video w-full rounded-2xl" src={`https://www.youtube-nocookie.com/embed/${yt(v.url)}`} title={v.title} allowFullScreen loading="lazy" /><figcaption className="mt-2 font-semibold">{v.title}</figcaption></figure>)}</div></Section>}
      {people.length > 0 && <Section title="Our active volunteers"><div><div className={rail}>{people.map((p, n) => <div key={n} className="w-52 shrink-0 snap-start rounded-3xl border-t-4 border-leaf bg-white transition hover:-translate-y-2 hover:shadow-2xl p-4 text-center shadow"><img src={p.image} alt={p.title} className="mx-auto h-28 w-28 rounded-full object-cover" /><b>{p.title}</b><p className="text-sm">{p.text}</p></div>)}</div></div></Section>}
    </>
  );
}
