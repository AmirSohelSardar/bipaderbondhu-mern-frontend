'use client';
import { useEffect, useState } from 'react';
// Full-screen status player. Pass views (admin only) to show who has seen each status.
export default function Player({ list, start, onClose, onSeen, views }) {
  const [at, setAt] = useState(start), [sheet, setSheet] = useState(false), [touch, setTouch] = useState(0), s = list[at];
  const next = () => at + 1 < list.length ? setAt(at + 1) : onClose();
  useEffect(() => { if (!s) return; onSeen?.(s); if (sheet) return; const t = setTimeout(next, 15000); return () => clearTimeout(t); }, [s?._id, sheet]);
  if (!s) return null;
  const v = views?.find(x => x._id === s._id)?.viewers || [];
  return (
    <div role="dialog" className="fixed inset-0 z-50 flex flex-col bg-black text-white" style={s.image ? undefined : { background: s.color || '#082354' }} onTouchStart={e => setTouch(e.touches[0].clientY)} onTouchEnd={e => views && touch - e.changedTouches[0].clientY > 50 && setSheet(true)}>
      <div className="flex gap-1 p-3">{list.map((x, n) => <span key={x._id} className="h-1 flex-1 overflow-hidden rounded bg-white/30">{n <= at && <span key={at + '-' + sheet} className={'block h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-fuchsia-400 ' + (n === at && !sheet ? 'story-bar' : '')} />}</span>)}</div>
      <div className="flex justify-between px-4"><b>Bipader Bondhu · {new Date(s.createdAt).toLocaleTimeString('en-IN', { timeStyle: 'short' })}</b><button onClick={onClose} className="text-2xl" aria-label="Close">✕</button></div>
      <div onClick={() => sheet ? setSheet(false) : next()} className="flex min-h-0 flex-1 flex-col items-center justify-center p-4">{s.image && <img src={s.image} alt="" className="max-h-full min-h-0 rounded-xl object-contain" />}<p className="mt-4 max-w-xl whitespace-pre-line text-center text-2xl">{s.text}</p></div>
      {views && <button onClick={() => setSheet(!sheet)} className="p-4 font-bold">▲<br />👁 {v.length}</button>}
      {sheet && <div className="max-h-[55vh] overflow-auto rounded-t-3xl bg-white p-5 text-ink"><b>Viewed by {v.length}</b><p className="text-sm">{v.filter(x => x.name).length} signed in · {v.filter(x => !x.name).length} not signed in</p>{v.filter(x => x.name).map(x => <p key={x.key} className="mt-3 flex items-center gap-3"><img src={x.avatar || '/logo.png'} alt="" className="h-10 w-10 rounded-full object-cover" />{x.name}</p>)}</div>}
    </div>
  );
}
