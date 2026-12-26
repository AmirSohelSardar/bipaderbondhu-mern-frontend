'use client';
import { useEffect, useState } from 'react';
import { send, me } from '../lib/client';
export default function Comments({ postId }) {
  const [d, setD] = useState({ comments: [], likes: 0 }), [user, setUser] = useState(null), [reply, setReply] = useState(''), [msg, setMsg] = useState('');
  const load = () => send('/discussion/' + postId).then(setD);
  useEffect(() => { setUser(me()); load().catch(() => {}); }, [postId]);
  const act = async (path, method, body) => { try { await send(path, method, body); await load(); return true; } catch (e) { setMsg(e.message); } };
  const box = parentId => <form className="mt-3 flex gap-2" onSubmit={async e => { e.preventDefault(); const f = e.target; if (await act('/discussion/' + postId, 'POST', { content: f.content.value, parentId })) { f.reset(); setReply(''); setMsg(user.isAdmin ? 'Posted.' : 'Sent. It appears to everyone after admin approval.'); } }}>
    <input name="content" required maxLength={200} placeholder={parentId ? 'Write a reply' : 'Write a comment'} className="min-w-0 flex-1 rounded-full border px-5 py-2" /><button className="btn bg-ink py-2 text-white">Post</button></form>;
  const item = c => <div key={c._id} className="mt-4 flex gap-3"><img src={c.user?.profilePicture || '/logo.png'} alt="" className="h-9 w-9 rounded-full object-cover" />
    <div className="min-w-0 flex-1"><div className="rounded-2xl bg-white p-3 shadow-sm"><b>{c.user?.username || 'Member'}</b>{c.approved === false && <small className="ml-2 text-amber-600">Waiting for approval</small>}<p>{c.content}</p></div>
      <div className="mt-1 flex gap-4 px-3 text-sm font-bold text-slate-500"><button disabled={!user} onClick={() => act('/comment/likeComment/' + c._id, 'PUT')}>👍 {c.numberOfLikes || 0}</button>{user && !c.parentId && <button onClick={() => setReply(c._id)}>Reply</button>}{user && (user.isAdmin || user._id === c.userId) && <button onClick={() => confirm('Delete this comment?') && act('/comment/deleteComment/' + c._id, 'DELETE')} className="text-red-600">Delete</button>}</div>
      {reply === c._id && box(c._id)}
      {d.comments.filter(r => r.parentId === c._id).map(item)}</div></div>;
  return (
    <section className="mt-10 border-t border-line pt-6">
      <button disabled={!user} onClick={() => act('/discussion/like/' + postId, 'PUT')} className={'btn ' + (d.liked ? 'bg-leaf text-white' : 'border border-line bg-white')}>👍 {d.liked ? 'Liked' : 'Like'} · {d.likes}</button>
      <h2 className="mt-6 text-2xl font-bold">Comments ({d.comments.length})</h2>
      {user ? box('') : <p className="mt-3"><a href="/sign-in" className="font-bold text-leaf underline">Sign in</a> to like, comment or reply.</p>}
      <p role="status" className="text-sm text-leaf">{msg}</p>
      {d.comments.filter(c => !c.parentId).map(item)}
    </section>
  );
}
