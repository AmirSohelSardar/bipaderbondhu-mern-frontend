'use client';
import { useState } from 'react';
export default function Subscribe() {
  const [msg, setMsg] = useState('');
  const submit = async e => {
    e.preventDefault(); const form = e.target; setMsg('Please wait…');
    try {
      const r = await fetch('/api/contact/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.email.value }) });
      if (!r.ok) throw new Error();
      form.reset(); setMsg('Subscribed. Thank you.');
    } catch { setMsg('Could not subscribe. Please try later.'); }
  };
  return (
    <form onSubmit={submit} className="mt-4 max-w-xs">
      <label htmlFor="news" className="text-xs text-slate-400">Get camp dates and notices by email</label>
      <div className="mt-1 flex overflow-hidden rounded-lg border border-white/20"><input id="news" name="email" type="email" required placeholder="Your email" className="min-w-0 flex-1 bg-white/10 px-3 py-2 text-white placeholder:text-slate-400" /><button className="bg-sun px-4 font-bold text-ink">Join</button></div>
      <p role="status" className="mt-1 text-xs">{msg}</p>
    </form>
  );
}
