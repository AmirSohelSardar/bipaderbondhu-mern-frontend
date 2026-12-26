'use client';
import { useEffect, useRef, useState } from 'react';
import { send, me, read } from '../../../lib/client';

const tools = [['Bold', 'bold'], ['Italic', 'italic'], ['Heading', 'formatBlock', 'h2'], ['• List', 'insertUnorderedList'], ['1. List', 'insertOrderedList'], ['H3', 'formatBlock', 'h3'], ['Quote', 'formatBlock', 'blockquote'], ['Divider', 'insertHorizontalRule'], ['Link', 'createLink']];

export default function BlogAdmin() {
  const [posts, setPosts] = useState([]), [edit, setEdit] = useState(null), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false), [q, setQ] = useState(''), [preview, setPreview] = useState(null);
  const body = useRef(null), user = useRef(null);
  const load = async (term = q) => setPosts((await send('/post/getposts?limit=50&drafts=1&searchTerm=' + encodeURIComponent(term))).posts);
  useEffect(() => { user.current = me(); load().catch(e => setMsg(e.message)); }, []);
  const open = async p => {
    try { const d = p && await send('/post/post/' + p.slug); setEdit(d ? d.post || d : {}); setPreview(null); setMsg(''); } catch (e) { setMsg(e.message); }
  };
  const format = (cmd, value) => {
    if (cmd === 'createLink') value = prompt('Link URL');
    if (cmd !== 'createLink' || value) document.execCommand(cmd, false, value);
  };
  const save = async e => {
    e.preventDefault(); const f = new FormData(e.target); setBusy(true);
    try {
      const data = { title: f.get('title'), category: f.get('category'), content: body.current.innerHTML, summary: f.get('summary'), imageAlt: f.get('imageAlt'), draft: e.nativeEvent.submitter?.value === 'draft' };
      if (f.get('file').size) data.file = await read(f.get('file'));
      await send(edit._id ? `/post/updatepost/${edit._id}/${user.current._id}` : '/post/create', edit._id ? 'PUT' : 'POST', data);
      setEdit(null); setMsg('Saved'); await load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };
  const remove = async p => {
    if (!confirm('Delete this post and its comments?')) return;
    try { await send(`/post/deletepost/${p._id}/${user.current._id}`, 'DELETE'); await load(); } catch (e) { setMsg(e.message); }
  };
  const input = 'w-full rounded-xl border p-3';
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-extrabold">Blog management</h1>
      <p role="status" className="my-2">{msg}</p>
      {edit ? (
        <form key={edit._id || 'new'} onSubmit={save} className="grid items-start gap-4 rounded-3xl bg-white p-6 shadow grid-cols-[minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_20rem] [&>*]:xl:col-start-1">
          <input name="title" required defaultValue={edit.title} placeholder="Title" className={input} />
          <input name="category" defaultValue={edit.category} placeholder="Category" className={input} />
          <textarea name="summary" maxLength={300} defaultValue={edit.summary} placeholder="Short summary (optional)" className={input} />
          <input name="imageAlt" defaultValue={edit.imageAlt} placeholder="Photo description (optional)" className={input} />
          <div className="rounded-2xl border p-4 xl:!col-start-2 xl:row-span-4 xl:row-start-1"><p className="font-bold">Cover photo</p>{edit.image && <img src={edit.image} alt="" className="my-3 w-full rounded-xl" />}<input name="file" type="file" required={!edit._id} accept="image/png,image/jpeg,image/webp" /></div>
          <div className="flex flex-wrap gap-3">{tools.map(([label, cmd, v]) => <button type="button" key={label} onMouseDown={e => { e.preventDefault(); format(cmd, v); }} className="rounded border px-3">{label}</button>)}</div>
          <button type="button" onClick={() => setPreview(preview === null ? body.current.innerHTML : null)} className="justify-self-start font-bold text-leaf">{preview === null ? 'Preview' : 'Back to writing'}</button>
          {preview !== null && <iframe title="Preview" sandbox="" className="h-80 w-full rounded-xl border" srcDoc={'<body style="font-family:sans-serif;line-height:1.6">' + preview + '</body>'} />}
          <div hidden={preview !== null} ref={body} contentEditable suppressContentEditableWarning className="min-h-64 min-w-0 max-w-full whitespace-pre-wrap break-all rounded-xl border p-4 [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:pl-6" dangerouslySetInnerHTML={{ __html: edit.content || '' }} />
          <button disabled={busy} className="btn bg-leaf text-white">{busy ? 'Saving…' : 'Publish'}</button>
          <button name="mode" value="draft" disabled={busy} className="btn border border-leaf">Save as draft</button>
          <button type="button" onClick={() => setEdit(null)} className="ml-4">Cancel</button>
        </form>
      ) : <>
        <div className="flex gap-3"><input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && load()} placeholder="Search and press Enter" className={input} /><button onClick={() => open()} className="btn bg-leaf text-white">New post</button></div>
        {posts.map(p => <div key={p._id} className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow"><img src={p.image} alt="" className="h-12 w-12 rounded-lg object-cover" /><div className="flex-1"><small className="rounded-full bg-green-100 px-2 py-1 text-green-800">{p.draft ? 'DRAFT' : p.category}</small><b className="block">{p.title}</b><small className="opacity-60">Posted {new Date(p.createdAt).toLocaleDateString('en-IN')} · Updated {new Date(p.updatedAt).toLocaleDateString('en-IN')} · by Admin</small></div><a className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-bold text-white" href={'/stories/' + p.slug}>View</a><button className="rounded-full bg-sky-600 px-4 py-1.5 text-sm font-bold text-white" onClick={() => open(p)}>Edit</button><button onClick={() => remove(p)} className="rounded-full bg-red-600 px-4 py-1.5 text-sm font-bold text-white">Delete</button></div>)}
      </>}
    </main>
  );
}
