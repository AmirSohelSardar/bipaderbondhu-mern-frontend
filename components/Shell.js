'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { content } from '../lib/content';

const pages = ['about', 'activities', 'stories', 'notices', 'team', 'contact', 'donate'];

export function Header() {
  const [user, setUser] = useState(null), [open, setOpen] = useState(false), [news, setNews] = useState([]);
  const path = usePathname();
  const [member, setMember] = useState(false);
  useEffect(() => { if (user) fetch('/api/identity/me').then(r => r.json()).then(d => setMember(!!d.data)).catch(() => {}); else setMember(false); }, [user?._id, path === '/membership']);
  useEffect(() => { setOpen(false); try { setUser(JSON.parse(localStorage.getItem('bb_user'))); } catch {} }, [path]);
  useEffect(() => { content().then(d => setNews(d.filter(i => i.kind === 'ticker'))).catch(() => {}); }, []);
  const logout = async () => { await fetch('/api/user/signout', { method: 'POST' }); localStorage.removeItem('bb_user'); setUser(null); };
  const links = [...pages, ...(user ? ['profile'] : []), ...(user?.isAdmin ? ['admin'] : [])];
  return (
    <header className="sticky top-0 z-20 bg-cream/90 shadow">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between p-3 lg:text-sm">
        <Link href="/" className="flex items-center gap-2 font-bold"><img src="/logo.png" alt="Bipader Bondhu logo" className="h-10" />Bipader Bondhu</Link>
        <button className="text-3xl lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        <div className={(open ? 'flex' : 'hidden') + ' w-full flex-col gap-4 py-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:py-0'}>
          <Link href="/" className={path === '/' ? 'font-bold text-leaf' : 'hover:text-sun'}>Home</Link>
          {links.map(p => <Link key={p} href={'/' + p} className={'capitalize transition hover:text-sun ' + (path.startsWith('/' + p) ? 'font-bold text-leaf' : '')}>{p}</Link>)}
          <Link href="/membership" className="btn bg-sun py-2 text-center text-ink">{member ? 'My Membership' : 'Join as a Member'}</Link>
          {user ? <button onClick={logout} className="btn bg-ink py-2 text-white">Sign out</button> : <Link href="/sign-in" className="btn bg-leaf py-2 text-center text-white">Sign in</Link>}
        </div>
      </nav>
      {news.length > 0 && <div className="overflow-hidden whitespace-nowrap bg-ink py-1 text-cream"><p className="ticker inline-block pl-[100%]">{news.map(n => n.title).join('  ✦  ')}</p></div>}
    </header>
  );
}

