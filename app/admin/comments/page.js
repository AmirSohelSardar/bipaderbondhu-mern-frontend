'use client';
import { useEffect, useState } from 'react';
import { send } from '../../../lib/client';
export default function AdminComments() {
  const [list, setList] = useState([]), [msg, setMsg] = useState('Loading…');
  const load = () => send('/discussion/all').then(d => { setList(d); setMsg(''); }).catch(e => setMsg(e.message));
  useEffect(() => { load(); }, []);
  const act = (p, m) => send(p, m).then(load).catch(e => setMsg(e.message));
  const node = c => <div key={c._id} className="mt-3 border-l-2 border-leaf pl-4"><div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 shadow"><img src={c.user?.profilePicture || '/logo.png'} alt="" className="h-9 w-9 rounded-full object-cover" /><div className="min-w-0 flex-1"><b>{c.user?.username || 'Deleted user'}</b><p>{c.content}</p><small>👍 {c.numberOfLikes || 0} · {new Date(c.createdAt).toLocaleString('en-IN')}</small></div>
    {c.approved === false && <button onClick={() => act('/discussion/approve/' + c._id, 'PUT')} className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-bold text-white">Approve</button>}
    <button onClick={() => confirm('Delete this comment?') && act('/comment/deleteComment/' + c._id, 'DELETE')} className="rounded-full bg-red-600 px-4 py-1.5 text-sm font-bold text-white">Delete</button></div>
    {list.filter(r => r.parentId === c._id).map(node)}</div>;
  const roots = list.filter(c => !c.parentId || !list.some(p => p._id === c.parentId));
  return (
    <main className="mx-auto max-w-4xl p-6 lg:p-10"><h1 className="text-3xl font-extrabold text-ink">Comment management</h1><p role="status">{msg}</p>
      {[...new Set(roots.map(c => c.postId))].map(id => { const post = list.find(c => c.postId === id)?.post; return <section key={id} className="mt-8"><h2 className="text-lg font-bold">📝 {post ? <a href={'/stories/' + post.slug} target="_blank" className="text-leaf underline">{post.title}</a> : 'Deleted post'}</h2>{roots.filter(c => c.postId === id).map(node)}</section>; })}
    </main>
  );
}
