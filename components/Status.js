'use client';
import { useEffect, useState } from 'react';
import Player from './Player';
export default function Status({ items }) {
  const [at, setAt] = useState(-1), [seen, setSeen] = useState([]);
  const list = [...items].reverse(), s = list[at];
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick(n => n + 1), 3500); return () => clearInterval(t); }, []);
  useEffect(() => { try { setSeen(JSON.parse(localStorage.getItem('bb_seen')) || []); } catch {} }, []);
  const see = x => {
    let guest = 'unknown'; try { guest = localStorage.getItem('bb_guest') || crypto.randomUUID(); localStorage.setItem('bb_guest', guest); } catch {}
    fetch('/api/content/view/' + x._id, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ guest }) });
    setSeen(old => { const n = [...new Set([...old, x._id])].slice(-50); try { localStorage.setItem('bb_seen', JSON.stringify(n)); } catch {} return n; });
  };
  if (!items.length) return null;
  const all = items.every(i => seen.includes(i._id));
  return (
    <>
      <button onClick={() => setAt(Math.max(0, list.findIndex(i => !seen.includes(i._id))))} className="fixed bottom-4 right-4 z-30 flex w-28 flex-col items-center gap-1" aria-label="View our daily status">
        <span className={'block rounded-full border-4 bg-white p-0.5 shadow-xl ' + (all ? 'border-slate-300' : 'border-green-500')}><img src="/logo.png" alt="" className="h-11 w-11 rounded-full object-contain" /></span>
        <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">Our daily status</span>
        <span key={tick} className="rise block w-full truncate rounded-lg bg-white px-2 py-1 text-[11px] text-ink shadow">{list[tick % list.length].text || '📷 New photo'}</span></button>
      {s && <Player list={list} start={at} onClose={() => setAt(-1)} onSeen={see} />}
    </>
  );
}
