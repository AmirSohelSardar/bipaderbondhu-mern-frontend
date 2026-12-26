'use client';
import { content } from '../../../lib/content';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Form from '../../../components/Form';
export default function Campaign() {
  const id = useParams().id.slice(-24), [c, setC] = useState();
  useEffect(() => { content().then(d => setC(d.find(i => i._id === id) || null)).catch(() => setC(null)); }, [id]);
  if (!c) return <main className="p-20 text-center">{c === null ? 'Campaign not found.' : 'Loading…'}</main>;
  const pct = Math.min(100, Math.round(100 * (c.raised || 0) / (c.goal || 1)));
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1fr_22rem]">
      <article className="rise min-w-0">{c.image && <img src={c.image} alt={c.title} className="w-full rounded-3xl shadow-xl" />}<h1 className="mt-6 text-4xl font-extrabold text-ink">{c.title}</h1><p className="mt-4 whitespace-pre-line text-lg leading-8">{c.text}</p></article>
      <aside><div className="rounded-3xl border border-line bg-white p-6 text-center shadow-lg">
        <b className="text-3xl text-ink">₹{(c.raised || 0).toLocaleString('en-IN')}</b><p>raised of ₹{(c.goal || 0).toLocaleString('en-IN')} ({pct}%)</p>
        <div className="my-4 h-3 rounded-full bg-line"><div className="h-3 rounded-full bg-leaf" style={{ width: pct + '%' }} /></div>
        <img src="/images/donation-qr.png" alt="UPI QR code" className="mx-auto max-w-56" />
        <p className="mt-3 text-sm">Punjab National Bank<br />A/c 0332200100021066 · IFSC PUNB0033220<br />Cash: call +91 97337 25202</p></div>
        <h2 className="mt-8 text-xl font-bold">Confirm your donation</h2>
        <Form url="/api/contact" prefix={'Campaign: ' + c.title} label="Send confirmation" done="Thank you. We will verify and contact you." fields={[['name', 'text', 'Full name'], ['email', 'email', 'Email'], ['message', 'textarea', 'Phone, address, amount, transaction ID (or write CASH)']]} /></aside>
    </main>
  );
}
