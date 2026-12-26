'use client';
import { useState } from 'react';
import Google from '../../components/Google';

export default function SignIn() {
  const [show, setShow] = useState(false), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault(); setBusy(true); setMsg('');
    try {
      const r = await fetch('/api/auth/signin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.message);
      localStorage.removeItem('bb_via'); localStorage.setItem('bb_user', JSON.stringify(d)); location.href = new URLSearchParams(location.search).get('next') === '/membership' ? '/membership' : '/';
    } catch (err) { setMsg(err.message || 'Sign in failed'); setBusy(false); }
  };
  const input = 'w-full rounded-xl border border-leaf/30 p-3';
  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <input name="email" type="email" required placeholder="you@example.com" className={input} />
        <div className="relative">
          <input name="password" type={show ? 'text' : 'password'} required placeholder="Enter your password" className={input} />
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-leaf">{show ? 'Hide' : 'Show'}</button>
        </div>
        <button disabled={busy} className="btn w-full bg-leaf text-white">{busy ? 'Signing in…' : 'Sign in'}</button>
        <a href="/sign-up" className="block text-center underline">Create an account</a>
        <a href="/forgot-password" className="block text-center text-leaf underline">Forgot password?</a>
        {msg && <p role="alert" className="text-red-600">{msg} {msg.includes('blocked') && <a href="/contact" className="font-bold underline">Contact support</a>}</p>}
      </form>
      <Google />
    </main>
  );
}
