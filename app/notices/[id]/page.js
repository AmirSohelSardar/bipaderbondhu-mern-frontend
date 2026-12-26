'use client';
import { content } from '../../../lib/content';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
export default function NoticePage() {
  const { id } = useParams(), [n, setN] = useState();
  useEffect(() => { content().then(d => setN(d.find(i => i._id === id) || null)).catch(() => setN(null)); }, [id]);
  return (
    <main className="mx-auto max-w-3xl px-6 py-12"><article className="rise rounded-3xl border border-line bg-white p-8 shadow-lg">
      <p className="font-bold uppercase tracking-widest text-leaf">Official notice</p>
      {n ? <><h1 className="mt-2 text-3xl font-extrabold text-ink">{n.title}</h1><small>{new Date(n.createdAt).toLocaleString('en-IN')} · Posted by Admin, Narayanpur Bipader Bondhu Welfare Society</small><p className="mt-6 whitespace-pre-line text-lg leading-8">{n.text}</p></> : <p>{n === null ? 'Notice not found.' : 'Loading…'}</p>}
      <div className="mt-8 flex gap-3"><button onClick={() => history.back()} className="btn border border-line">← Back</button><Link href="/notices" className="btn bg-ink text-white">Close</Link></div></article></main>
  );
}
