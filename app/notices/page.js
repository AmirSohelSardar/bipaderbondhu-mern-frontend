'use client';
import { content } from '../../lib/content';
import { useEffect, useState } from 'react';
import Notice from '../../components/Notice';
export default function Notices() {
  const [list, setList] = useState(null);
  useEffect(() => { content().then(d => setList(d.filter(i => i.kind === 'notice'))).catch(() => setList([])); }, []);
  return (
    <main className="rise mx-auto max-w-3xl px-6 py-12"><h1 className="text-4xl font-extrabold">📌 Notice board</h1>
      <p className="mt-3">Announcements, camp dates and updates from our society.</p>
      {!list ? <p>Loading…</p> : list.length ? <ul className="mt-8 space-y-4">{list.map(n => <Notice key={n._id} n={n} />)}</ul> : <p className="mt-8">No notices to show.</p>}
    </main>
  );
}
