'use client';
import { useEffect, useState } from 'react';
import { send, read } from '../../../../lib/client';
import Player from '../../../../components/Player';
const colors = ['#082354', '#0f766e', '#9f1239', '#7c3aed', '#c2410c', '#0369a1', '#166534', '#334155'];
export default function StatusAdmin() {
  const [items, setItems] = useState([]), [views, setViews] = useState([]), [menu, setMenu] = useState(false), [draft, setDraft] = useState(null), [at, setAt] = useState(-1), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const load = async () => { setItems((await send('/content')).filter(i => i.kind === 'status').reverse()); setViews(await send('/content/views')); };
  useEffect(() => { load().catch(e => setMsg(e.message)); }, []);
  const save = async () => {
    setBusy(true); setMsg('');
    try { await send('/content', 'POST', { kind: 'status', ...draft }); setDraft(null); await load(); } catch (e) { setMsg(e.message); }
    setBusy(false);
  };
  const pick = async e => { const f = e.target.files[0]; if (!f) return; try { const file = await read(f); setDraft({ file, text: '' }); setMenu(false); } catch (err) { setMsg(err.message); } };
  return (
    <main className="mx-auto max-w-2xl p-6 lg:p-10"><h1 className="text-3xl font-extrabold text-ink">Daily status</h1><p role="status" className="text-red-600">{msg}</p>
      <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white p-4 shadow">
        <div className="relative"><button onClick={() => items.length ? setAt(0) : setMenu(true)} className={'block rounded-full border-4 p-0.5 ' + (items.length ? 'border-green-500' : 'border-line')}><img src="/logo.png" alt="" className="h-14 w-14 rounded-full" /></button><button onClick={() => setMenu(!menu)} aria-label="Add status" className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-green-600 font-bold text-white">+</button></div>
        <div><b>My status</b><p className="text-sm text-slate-500">{items.length ? `${items.length} update(s). Tap to view.` : 'Tap + to add an update'}</p></div></div>
      {menu && <div className="mt-3 flex gap-3"><label className="btn cursor-pointer bg-leaf text-white">📷 Photo<input type="file" accept="image/png,image/jpeg,image/webp" onChange={pick} className="hidden" /></label><button onClick={() => { setDraft({ text: '', color: colors[0] }); setMenu(false); }} className="btn bg-ink text-white">✏️ Write</button></div>}
      {items.map((s, n) => <div key={s._id} className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-3 shadow">
        <button onClick={() => setAt(n)} className="flex min-w-0 flex-1 items-center gap-3 text-left">{s.image ? <img src={s.image} alt="" className="h-12 w-12 rounded-full object-cover" /> : <span className="h-12 w-12 shrink-0 rounded-full" style={{ background: s.color }} />}<span className="min-w-0"><b className="block truncate">{s.text || 'Photo'}</b><small>👁 {views.find(v => v._id === s._id)?.viewers.length || 0} · {new Date(s.createdAt).toLocaleTimeString('en-IN', { timeStyle: 'short' })}</small></span></button>
        <button onClick={() => { const text = prompt('Edit caption', s.text || ''); if (text !== null) send('/content/' + s._id, 'PUT', { text }).then(load).catch(e => setMsg(e.message)); }} className="font-bold text-sky-700">Edit</button>
        <button onClick={() => confirm('Delete this status?') && send('/content/' + s._id, 'DELETE').then(load).catch(e => setMsg(e.message))} className="font-bold text-red-600">Delete</button></div>)}
      {draft && <div className="fixed inset-0 z-50 flex flex-col bg-black p-4 text-white" style={draft.file ? undefined : { background: draft.color }}>
        <button onClick={() => setDraft(null)} className="self-start text-2xl" aria-label="Cancel">✕</button>
        <div className="flex min-h-0 flex-1 items-center justify-center">{draft.file ? <img src={draft.file} alt="" className="max-h-full rounded-xl object-contain" /> : <textarea autoFocus maxLength={700} value={draft.text} onChange={e => setDraft({ ...draft, text: e.target.value })} placeholder="Type a status" className="h-60 w-full max-w-xl resize-none bg-transparent text-center text-3xl outline-none placeholder:text-white/60" />}</div>
        {!draft.file && <div className="mb-3 flex justify-center gap-2">{colors.map(c => <button key={c} aria-label={'Background ' + c} onClick={() => setDraft({ ...draft, color: c })} className={'h-9 w-9 rounded-full border-2 ' + (draft.color === c ? 'border-white' : 'border-white/30')} style={{ background: c }} />)}</div>}
        <div className="mx-auto flex w-full max-w-xl gap-2">{draft.file && <input value={draft.text} onChange={e => setDraft({ ...draft, text: e.target.value })} placeholder="Add a caption" className="min-w-0 flex-1 rounded-full bg-white/15 px-5" />}<button disabled={busy || (!draft.file && !draft.text.trim())} onClick={save} className="btn ml-auto bg-green-600">{busy ? 'Sending…' : 'Send ➤'}</button></div>
        <p>{msg}</p></div>}
      {at >= 0 && <Player list={items} start={at} views={views} onClose={() => setAt(-1)} />}
    </main>
  );
}
