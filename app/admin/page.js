'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { send, me } from '../../lib/client';

export default function Dashboard() {
  const [d, setD] = useState({}), [ok, setOk] = useState(null), [name, setName] = useState('Admin');
  useEffect(() => {
    setName(me()?.username || 'Admin');
    const paths = { posts: '/post/getposts?limit=1000&drafts=1', members: '/identity/admin/applications', blood: '/blood-certificates', money: '/money-certificates', invite: '/invitations', content: '/content' };
    Promise.all(Object.entries(paths).map(([k, p]) => send(p).then(r => [k, r.posts || r.applications || r.data || r])))
      .then(r => { setD(Object.fromEntries(r)); setOk(true); }).catch(() => setOk(false));
  }, []);
  const n = (k, f) => d[k] ? (f ? d[k].filter(f) : d[k]).length : '–';
  const kind = k => n('content', x => x.kind === k);
  const groups = [
    ['Blog', '/admin/blog', [['Total articles', n('posts')], ['Published', n('posts', p => !p.draft)], ['Drafts', n('posts', p => p.draft)]]],
    ['Membership', '/admin/records/id', [['All members', n('members')], ['Verified', n('members', m => m.status === 'verified')], ['Pending', n('members', m => m.status === 'pending')]]],
    ['Certificates', '/admin/records/blood', [['Blood donation', n('blood')], ['Money donation', n('money')], ['Invitations', n('invite')]]],
    ['Website', '/admin/manage/notice', [['Notices', kind('notice')], ['Campaigns', kind('campaign')], ['Videos', kind('video')]]],
  ];
  return (
    <main className="mx-auto max-w-6xl p-6 lg:p-10">
      <p className="text-sm font-bold tracking-widest text-sky-700">DASHBOARD</p><h1 className="text-4xl font-extrabold text-[#0b2454]">Welcome back, {name}.</h1>
      <h2 className="mb-3 mt-8 font-bold uppercase text-slate-500">System status</h2>
      <div className="grid gap-4 md:grid-cols-2">{['Admin API', 'MongoDB database'].map(s => <div key={s} className="flex justify-between rounded-2xl bg-white p-5 font-semibold">{s}<span className={ok === false ? 'text-red-600' : 'text-emerald-600'}>● {ok === null ? 'Checking' : ok ? 'Connected' : 'Problem'}</span></div>)}</div>
      {groups.map(([title, href, cards]) => <section key={title}><div className="mb-3 mt-8 flex justify-between"><h2 className="font-bold uppercase text-slate-500">{title}</h2><Link href={href} className="font-bold text-sky-700">Open →</Link></div>
        <div className="grid gap-4 md:grid-cols-3">{cards.map(([label, v]) => <div key={label} className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><b className="text-3xl text-[#0b2454]">{v}</b><p className="text-slate-500">{label}</p></div>)}</div></section>)}
    </main>
  );
}
