'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { send, me } from '../../lib/client';

const menu = [['🏠', 'Dashboard', ''], ['📝', 'Manage Blog Post', '/blog'], ['🪪', 'Identity Card Management', '/records/id'], ['📌', 'Digital Notice Board', '/manage/notice'], ['💰', 'Fundraising Campaigns', '/manage/campaign'], ['▶️', 'YouTube Videos', '/manage/video'], ['👥', 'Active Members', '/manage/volunteer'], ['⏱️', 'Daily Status', '/manage/status'], ['📣', 'Ticker Management', '/manage/ticker'], ['💬', 'Comment Management', '/comments'], ['🧾', 'Lead Management', '/leads'], ['🧑‍🤝‍🧑', 'All User Data', '/users'], ['🩸', 'Blood Donation Certificate', '/records/blood'], ['🎗️', 'Money Donation Certificate', '/records/money'], ['✉️', 'Invitation Certificate', '/records/invite']];
export default function AdminLayout({ children }) {
  const path = usePathname(), [user, setUser] = useState(null), [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { const u = me(); if (u?.isAdmin) setUser(u); else location.href = '/sign-in'; }, []);
  const out = async () => { await send('/user/signout', 'POST').catch(() => {}); localStorage.removeItem('bb_user'); location.href = '/sign-in'; };
  if (!user) return <div className="adminshell p-20 text-center">Checking admin sign-in…</div>;
  return (
    <div className="adminshell min-h-screen bg-slate-50 lg:flex">
      <button onClick={() => setOpen(!open)} className="noprint sticky top-0 z-40 w-full bg-[#0b2454] p-3 text-left font-bold text-white lg:hidden">{open ? '✕ Close menu' : '☰ Admin menu'}</button>
      <aside className={'noprint fixed bottom-0 left-0 top-12 z-40 w-72 overflow-y-auto bg-[#0b2454] p-4 text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ' + (open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="rounded-2xl bg-white p-3 text-center text-[#0b2454]"><img src="/logo.png" alt="" className="mx-auto h-14" /><b className="text-sm">Narayan Pur Bipader Bondhu</b></div>
        <p className="my-4 text-xs font-bold tracking-widest text-sky-300">ADMIN PANEL</p>
        <nav className="flex flex-col gap-1">{menu.map(([i, t, p]) => <Link key={t} href={'/admin' + p} className={'flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold transition ' + (path === '/admin' + p ? 'bg-white text-[#0b2454] shadow' : 'hover:bg-white/10')}><span>{i}</span>{t}</Link>)}</nav>
        <div className="mt-6 text-sm"><b>{user.username}</b><p className="opacity-60">{user.email}</p><div className="mt-3 flex gap-3"><a href="/" className="rounded-xl px-3 py-2 font-bold hover:bg-white/10">View website</a><button onClick={out} className="rounded-xl bg-white px-4 py-2 font-bold text-[#0b2454]">Sign out</button></div></div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
