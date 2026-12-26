'use client';
import { useState } from 'react';
export default function Form({ url, fields, label, done, prefix }) {
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false), [show, setShow] = useState(false);
  const submit = async e => {
    e.preventDefault(); const form = e.target; setBusy(true); setMsg('');
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(((b) => prefix ? { ...b, message: prefix + '\n' + b.message } : b)(Object.fromEntries(new FormData(form)))) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setMsg(done); form.reset();
    } catch (err) { setMsg(err.message || 'Something went wrong. Please try again.'); }
    setBusy(false);
  };
  return (
    <form onSubmit={submit} className="mt-8 space-y-4 rounded-3xl bg-white p-8 shadow-xl">
      {fields.map(([name, type, hint]) => {
        const p = { name, required: true, placeholder: hint, className: 'w-full rounded-xl border border-leaf/30 p-3' };
        if (type === 'textarea') return <textarea key={name} {...p} rows={5} />;
        if (type !== 'password') return <input key={name} {...p} type={type} />;
        return <div key={name} className="flex gap-2"><input {...p} type={show ? 'text' : 'password'} /><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div>;
      })}
      <button disabled={busy} className="btn w-full bg-leaf text-white">{busy ? 'Please wait…' : label}</button>
      <p role="status">{msg}</p>
    </form>
  );
}
