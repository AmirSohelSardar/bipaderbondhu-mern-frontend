'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { send } from '../../../../lib/client';
import Certificate, { reference } from '../../../../components/Certificate';
import { printAs } from '../../../../components/Sign';

const types = {
  blood: ['Blood Donation Certificate', '/blood-certificates', 'name address donationCount bloodGroup phone email campName donationDate'],
  money: ['Money Donation Certificate', '/money-certificates', 'name amount method date'],
  invite: ['Invitation Certificate', '/invitations', 'name whatsapp address eventName eventLocation eventDate'],
  id: ['Identity Card Management', '/identity/admin/applications', ''],
};
const pill = c => 'rounded-full px-3 py-1.5 text-xs font-bold text-white shadow transition hover:-translate-y-0.5 hover:shadow-lg ' + c;
const badge = { verified: 'bg-emerald-100 text-emerald-700', pending: 'bg-amber-100 text-amber-700', rejected: 'bg-red-100 text-red-700' };

export default function Records() {
  const { type } = useParams(), [title, path, fields] = types[type] || types.id;
  const [rows, setRows] = useState([]), [view, setView] = useState(null), [all, setAll] = useState(false), [msg, setMsg] = useState('Loading…');
  const load = async () => { const d = await send(path); setRows(d.data || d.applications || []); };
  useEffect(() => { load().then(() => setMsg('')).catch(e => setMsg(e.message)); }, [path]);
  const act = async (url, method, body) => { try { await send(url, method, body); await load(); setMsg('Saved.'); } catch (e) { setMsg(e.message); } };
  const invite = r => window.open(`https://wa.me/${r.whatsapp.replace(/\D/g, '').replace(/^0?(\d{10})$/, '91$1')}?text=` + encodeURIComponent(`Dear ${r.name}, you are invited to ${r.eventName}. View your invitation: ${location.origin}/verify?ref=${reference('invite', r._id)}`));
  return (
    <main className="p-6 lg:p-10">
      <div className={view || all ? 'noprint' : ''}>
        <h1 className="text-3xl font-extrabold text-[#0b2454]">{title}</h1><div className="flex justify-end"><button disabled={!rows.length} onClick={() => { setAll(true); addEventListener('afterprint', () => setAll(false), { once: true }); setTimeout(() => printAs(`Bipader Bondhu - ${title} - All records`), 300); }} className={pill('bg-indigo-600 !text-sm')}>⬇ Download all (PDF)</button></div>
        <p role="status" className="my-2">{msg}</p>
        {fields && <form onSubmit={e => { e.preventDefault(); act(path, 'POST', Object.fromEntries(new FormData(e.target))); e.target.reset(); }} className="grid gap-3 rounded-3xl bg-white p-6 shadow md:grid-cols-2">
          {fields.split(' ').map(f => <label key={f} className="capitalize">{f.replace(/([A-Z])/g, ' $1')}<input name={f} type={/date/i.test(f) ? 'date' : f === 'amount' ? 'number' : 'text'} required={['name', 'whatsapp', 'eventName', 'eventLocation', 'amount'].includes(f)} className="w-full rounded-xl border p-2" /></label>)}
          <button className={pill('bg-[#0b2454] !py-3 !text-sm md:col-span-2')}>+ Add</button></form>}
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow"><table className="w-full text-left text-sm">
          <thead className="bg-[#0b2454] text-white"><tr>{['#', 'Name', 'Email', 'Phone', 'Blood', 'Number', 'Status', 'Actions'].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => { const status = r.status || 'verified'; return <tr key={r._id} className="border-t hover:bg-sky-50">
            <td className="p-3">{i + 1}</td><td className="whitespace-nowrap p-3 font-bold">{r.photoUrl && <img src={r.photoUrl} alt="" className="mr-2 inline h-9 w-9 rounded-full object-cover" />}{r.name}</td>
            <td className="p-3">{r.email}</td><td className="p-3">{r.phone || r.whatsapp}</td><td className="p-3">{r.bloodGroup}</td><td className="whitespace-nowrap p-3">{fields ? reference(type, r._id) : r.ngoId}</td>
            <td className="p-3"><span className={'rounded-full px-3 py-1 text-xs font-bold capitalize ' + badge[status]}>{status}</span></td>
            <td className="p-3"><div className="flex gap-2 whitespace-nowrap">
              <button onClick={() => { setView(r); }} className={pill('bg-sky-600')}>View / Print</button>
              {type === 'invite' && <button onClick={() => invite(r)} className={pill('bg-green-600')}>WhatsApp</button>}
              {!fields && status !== 'verified' && <button onClick={() => act(`/identity/admin/application/${r._id}/verify`, 'PUT', {})} className={pill('bg-emerald-600')}>Approve</button>}
              {!fields && status !== 'rejected' && <button onClick={() => { const reason = prompt('Reason for rejecting or withdrawing'); if (reason) act('/membership/withdraw/' + r._id, 'PUT', { reason }); }} className={pill('bg-amber-500')}>{status === 'verified' ? 'Withdraw' : 'Reject'}</button>}
              <button onClick={() => confirm('Delete this record?') && act(fields ? `${path}/${r._id}` : `/identity/admin/application/${r._id}`, 'DELETE')} className={pill('bg-red-600')}>Delete</button>
            </div></td></tr>; })}</tbody></table></div>
      </div>
      {all && <div className="printall"><h2>Narayan Pur Bipader Bondhu Welfare Society</h2><p>{title} · Total records: {rows.length} · Unique people: {new Set(rows.map(r => (r.name || '').trim().toLowerCase())).size} · {new Date().toLocaleDateString('en-IN')}</p>
        <table><thead><tr>{['#', 'Name', 'Number', 'Phone', 'Email', 'Details', 'Status'].map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={r._id}><td>{i + 1}</td><td>{r.name}</td><td>{fields ? reference(type, r._id) : r.ngoId}</td><td>{r.phone || r.whatsapp}</td><td>{r.email}</td>
            <td>{[r.bloodGroup, r.donationCount && r.donationCount + ' donations', r.campName, r.amount && '₹' + r.amount, r.method, r.eventName, r.eventLocation, (r.donationDate || r.date || r.eventDate || r.joiningDate || '').slice(0, 10), r.address].filter(Boolean).join(' · ')}</td><td>{r.status || 'verified'}</td></tr>)}</tbody></table></div>}
      {view && <div role="dialog" className="modal fixed inset-0 z-50 overflow-auto bg-black/70 p-4"><button onClick={() => setView(null)} className={pill('noprint fixed right-4 top-4 z-10 bg-red-600 !text-base')}>✕ Close</button>
        <div className="mx-auto mt-12 w-fit max-w-full rounded-3xl bg-slate-100 p-4"><Certificate type={type} record={view} /></div></div>}
    </main>
  );
}
