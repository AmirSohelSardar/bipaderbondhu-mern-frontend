'use client';
import { useEffect, useState } from 'react';
import { send } from '../../lib/client';
import Certificate from '../../components/Certificate';
export default function Verify() {
  const [id, setId] = useState(''), [r, setR] = useState(null), [msg, setMsg] = useState('');
  const check = async v => {
    setR(null); setMsg('');
    const cert = /^NPB-(BLD|DON|INV)-/i.test(v.trim());
    try { setR(await send((cert ? '/verify/' : '/membership/verify/') + encodeURIComponent(v.trim()))); } catch (e) { setMsg(e.message); }
  };
  useEffect(() => { const q = new URLSearchParams(location.search), v = q.get('ref') || q.get('id'); if (v) { setId(v); check(v); } }, []);
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 text-center">
      <div className="noprint mx-auto max-w-md"><h1 className="text-3xl font-extrabold">Verify a certificate or member</h1>
        <form onSubmit={e => { e.preventDefault(); check(id); }} className="my-6 flex gap-2"><input value={id} onChange={e => setId(e.target.value)} required placeholder="Reference number or member ID" className="w-full rounded-xl border p-3" /><button className="btn bg-leaf text-white">Verify</button></form><p role="status">{msg}</p></div>
      {r?.type && <><p className="noprint font-bold text-leaf">✅ Genuine record</p><Certificate type={r.type} record={r.record} /></>}
      {r?.ngoId && <p className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow"><b>{r.name}</b><br />{r.ngoId}<br />{r.status === 'verified' ? '✅ Approved member' : 'Not an approved member'}</p>}
    </main>
  );
}
