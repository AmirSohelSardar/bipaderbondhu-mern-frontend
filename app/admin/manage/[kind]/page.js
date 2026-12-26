'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Notice from '../../../../components/Notice';

const kinds = { notice: ['title', 'text'], campaign: ['title', 'text', 'goal', 'raised', 'file'], video: ['title', 'url'], volunteer: ['title', 'text', 'file'], status: ['text', 'color', 'file'], ticker: ['title'] };
const hints = { title: 'Title, name or moving line', text: 'Description', url: 'Full YouTube URL', goal: 'Amount needed (₹)', raised: 'Amount collected (₹)' };
const read = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });

export default function Admin() {
  const { kind } = useParams(), [items, setItems] = useState([]), [views, setViews] = useState(null);
  const [edit, setEdit] = useState(null), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const load = async () => {
    const v = await fetch('/api/content/views');
    if (!v.ok) return setMsg('Please sign in with an admin account.');
    setViews(await v.json());
    setItems(await (await fetch('/api/content')).json());
  };
  useEffect(() => { load().catch(() => setMsg('Could not reach the server.')); }, []);
  const send = async (path, method, body) => {
    setBusy(true); setMsg('');
    try {
      const r = await fetch('/api/content' + path, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
      if (!r.ok) throw new Error((await r.json()).message);
      setEdit(null); await load(); setMsg('Saved'); return true;
    } catch (e) { setMsg(e.message || 'Failed. Try a smaller image.'); }
    finally { setBusy(false); }
  };
  const submit = async e => {
    e.preventDefault(); const form = e.target;
    const body = Object.fromEntries(new FormData(form)); const f = body.file; delete body.file;
    if (f?.size > 3e6) return setMsg('Image must be under 3 MB.');
    if (f?.size) body.file = await read(f);
    if (await send(edit ? '/' + edit._id : '', edit ? 'PUT' : 'POST', { ...body, kind })) form.reset();
  };
  if (!views) return <main className="p-16 text-center">{msg || 'Loading…'}</main>;
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-extrabold capitalize text-[#0b2454]">{kind === 'volunteer' ? 'Active members' : kind + ' management'}</h1>
      <form key={kind + edit?._id} onSubmit={submit} className="mt-6 space-y-3 rounded-3xl bg-white p-6 shadow">
        {kinds[kind].map(n => n === 'color'
          ? <label key={n} className="block">Background colour for text status <input name="color" type="color" defaultValue={edit?.color || '#0f766e'} /></label>
          : n === 'file'
          ? <input key={n} name="file" type="file" accept="image/png,image/jpeg,image/webp" />
          : <input key={n} name={n} placeholder={hints[n]} defaultValue={edit?.[n]} type={['goal', 'raised'].includes(n) ? 'number' : 'text'} required={n !== 'raised' && !(kind === 'status')} className="w-full rounded-xl border p-3" />)}
        <button disabled={busy} className="btn bg-leaf text-white">{busy ? 'Saving…' : edit ? 'Update' : 'Add'}</button>
        <p role="status">{msg}</p>
      </form>
      {items.filter(i => i.kind === kind).map(i => {
        const v = views.find(x => x._id === i._id)?.viewers || [];
        return <div key={i._id} className="mt-3 rounded-2xl bg-white p-4 shadow">
          <div className="flex items-center justify-between gap-3">
            {i.image && <img src={i.image} alt="" className="h-12 w-12 rounded-lg object-cover" />}
            <b className="flex-1">{i.title || i.text || 'Photo'}</b>
            <button className="rounded-full bg-sky-600 px-4 py-1.5 text-sm font-bold text-white shadow hover:-translate-y-0.5" onClick={() => setEdit(i)}>Edit</button>
            <button className="rounded-full bg-red-600 px-4 py-1.5 text-sm font-bold text-white shadow hover:-translate-y-0.5" onClick={() => confirm('Delete this item?') && send('/' + i._id, 'DELETE')}>Delete</button>
          </div>
          {kind === 'status' && <details className="mt-3 rounded-xl bg-slate-100 p-3 text-sm"><summary className="cursor-pointer text-center font-bold">▲ 👁 {v.length} views · {v.filter(x => !x.name).length} not signed in</summary>
            {v.filter(x => x.name).map(x => <p key={x.key} className="mt-2 flex items-center gap-2"><img src={x.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />{x.name}</p>)}</details>}
          {['campaign', 'video', 'volunteer'].includes(kind) && <div className="mt-3 max-w-sm overflow-hidden rounded-2xl border bg-white"><p className="bg-slate-100 px-3 py-1 text-xs font-bold uppercase">Live preview</p>
            {kind === 'video' ? (i.url?.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/) ? <iframe title={i.title} className="aspect-video w-full" src={'https://www.youtube-nocookie.com/embed/' + i.url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)[1]} /> : <p className="p-3 text-red-600">This is not a valid YouTube link.</p>) : i.image && <img src={i.image} alt="" className={kind === 'volunteer' ? 'mx-auto mt-3 h-28 w-28 rounded-full object-cover' : 'h-40 w-full object-cover'} />}
            <div className="p-3"><b>{i.title}</b><p className="line-clamp-3 text-sm">{i.text}</p>{kind === 'campaign' && <><div className="my-2 h-2 rounded-full bg-line"><div className="h-2 rounded-full bg-leaf" style={{ width: Math.min(100, 100 * (i.raised || 0) / (i.goal || 1)) + '%' }} /></div><p className="text-sm font-bold">₹{i.raised || 0} of ₹{i.goal || 0}</p></>}</div></div>}
          {kind === 'notice' && <div className="mt-3"><p className="mb-1 text-xs font-bold uppercase text-slate-500">How it looks on the website</p><ul><Notice n={i} /></ul></div>}
        </div>;
      })}
    </main>
  );
}
