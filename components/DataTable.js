'use client';
import { useEffect, useState } from 'react';
import { send } from '../lib/client';
import { printAs } from './Sign';
export default function DataTable({ title, path, columns, actions }) {
  const [rows, setRows] = useState([]), [msg, setMsg] = useState('Loading…');
  const load = () => send(path).then(d => { setRows(d); setMsg(''); }).catch(e => setMsg(e.message));
  useEffect(() => { load(); }, []);
  const act = (p, m, b) => send(p, m, b).then(load).catch(e => setMsg(e.message));
  const table = print => <table className="w-full text-left text-sm"><thead className="bg-ink text-white"><tr>{['#', ...columns.map(c => c[0]), ...(print ? [] : ['Actions'])].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={r._id} className="border-t"><td className="p-3">{i + 1}</td>{columns.map(([h, f]) => <td key={h} className="whitespace-pre-line p-3">{f(r)}</td>)}{!print && <td className="p-3">{actions(r, act)}</td>}</tr>)}</tbody></table>;
  return (
    <main className="p-6 lg:p-10"><div className="noprint">
      <div className="flex flex-wrap justify-between gap-3"><h1 className="text-3xl font-extrabold text-ink">{title} ({rows.length})</h1><button onClick={() => printAs(`Bipader Bondhu - ${title}`)} className="btn bg-leaf py-2 text-white">⬇ Download all (PDF)</button></div>
      <p role="status">{msg}</p><div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow">{table(false)}</div></div>
      <div className="printall"><h2>Narayan Pur Bipader Bondhu Welfare Society</h2><p>{title} · Total: {rows.length}</p>{table(true)}</div></main>
  );
}
