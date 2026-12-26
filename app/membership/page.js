'use client';
import { useEffect, useState } from 'react';
import { send, me, read } from '../../lib/client';
import IdCard from '../../components/IdCard';
import MemberSheet from '../../components/MemberSheet';

const fields = [['name', 'Full name'], ['dob', 'Date of birth', 'date'], ['gender', 'Gender'], ['phone', 'Mobile number', 'tel'], ['bloodGroup', 'Blood group'], ['village', 'Village / Locality'], ['postOffice', 'Post office'], ['policeStation', 'Police station'], ['pinCode', 'PIN code'], ['district', 'District'], ['state', 'State'], ['reason', 'Why do you want to join us?']];
const options = { gender: ['Female', 'Male', 'Other'], bloodGroup: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] };
export default function Membership() {
  const [m, setM] = useState(), [msg, setMsg] = useState(''), [redo, setRedo] = useState(false), [busy, setBusy] = useState(false), [sheet, setSheet] = useState(false), [photo, setPhoto] = useState('');
  const load = () => send('/identity/me').then(d => setM(d.data)).catch(e => setMsg(e.message));
  useEffect(() => { if (me()) load(); else location.href = '/sign-in?next=/membership'; }, []);
  const submit = async e => {
    e.preventDefault(); const body = Object.fromEntries(new FormData(e.target)); setBusy(true);
    try { body.file = await read(body.file); await send('/membership/join', 'POST', body); setRedo(false); setMsg(''); await load(); }
    catch (err) { setMsg(err.message); }
    setBusy(false);
  };
  const box = 'w-full rounded-xl border p-3';
  const ok = m?.status === 'verified', no = m?.status === 'rejected';
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="noprint"><h1 className="text-4xl font-extrabold">Narayanpur Bipader Bondhu Welfare Society</h1><p className="mt-3 text-lg italic">“Join hands today, so no one stands alone tomorrow.”</p></div>
      <p role="status">{msg}</p>
      {m && !redo && <div className="noprint mt-6 rounded-3xl bg-white p-8 shadow">
        <h2 className="text-2xl font-bold">My Membership: {ok ? 'Approved' : no ? 'Rejected' : 'Pending'}</h2><p>Application reference number: <b>{m.ngoId}</b></p>
        <ol className="mt-6">{[['Application submitted', 'Completed', 2], ['Admin verification', m.status === 'pending' ? 'In progress' : 'Completed', m.status === 'pending' ? 1 : 2], ['Membership approval', ok ? 'Approved' : no ? 'Not approved' : 'Waiting', ok ? 2 : no ? -1 : 0], ['Membership ID card', ok ? 'Available' : 'After approval', ok ? 2 : 0]].map(([t, d, state], i) => <li key={t} className="rise relative flex gap-4 pb-6 last:pb-0" style={{ animationDelay: i * 150 + 'ms' }}>{i < 3 && <span className={'absolute left-[1.1rem] top-9 h-full w-1 ' + (state === 2 ? 'bg-emerald-500' : 'bg-line')} />}<span className={'z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white ' + ({ 2: 'bg-emerald-500', 1: 'animate-pulse bg-amber-500', 0: 'bg-slate-300', '-1': 'bg-red-500' })[state]}>{state === 2 ? '✓' : state === -1 ? '✕' : i + 1}</span><div><b>{t}</b><p className="text-sm">{d}</p></div></li>)}</ol>
        {no && <><p className="mt-4 text-red-600">{m.rejectReason}</p><a href="/contact" className="underline">Contact support</a><button onClick={() => setRedo(true)} className="btn ml-4 bg-sun">Reapply</button></>}
      </div>}
      {m && !redo && <button onClick={() => setSheet(!sheet)} className="btn noprint mt-4 border border-line bg-white">{sheet ? 'Show ID card' : 'Membership application slip'}</button>}
      {m && sheet ? <MemberSheet m={m} /> : ok && <IdCard record={m} />}
      {(m === null || redo) && <form onSubmit={submit} className="mt-8 space-y-6">
        {[['Personal information', fields.slice(0, 5)], ['Address information', fields.slice(5, -1)], ['Membership details', fields.slice(-1)]].map(([title, group], n) => <fieldset key={title} className="rise overflow-hidden rounded-3xl border border-line bg-white shadow-lg">
          <h2 className="flex items-center gap-3 bg-gradient-to-r from-ink to-leaf px-6 py-4 text-lg font-bold text-white"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-ink">{n + 1}</span>{title}</h2>
          <div className="grid gap-4 p-6 md:grid-cols-2">{group.map(([f, l, t]) => <label key={f} className={'font-semibold ' + (f === 'reason' ? 'md:col-span-2' : '')}>{l}{options[f] ? <select name={f} required defaultValue={m?.[f]} className={box}><option value="">Select</option>{options[f].map(o => <option key={o}>{o}</option>)}</select> : f === 'reason' ? <textarea name={f} rows={4} required defaultValue={m?.[f]} className={box} /> : <input name={f} type={t || 'text'} defaultValue={m?.[f]} required className={box} />}</label>)}
            {n === 0 && <label className="font-semibold">Email<input readOnly value={me()?.email || ''} className={box + ' bg-cream'} /></label>}</div></fieldset>)}
        <div className="rounded-3xl border border-line bg-white p-6 shadow-lg">
          <label className="block text-center font-bold">Profile photograph
            <span className="mx-auto mt-3 flex h-36 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-leaf bg-cream text-4xl">{photo ? <img src={photo} alt="Your chosen photograph" className="h-full w-full object-cover" /> : '📷'}</span>
            <input name="file" type="file" required accept="image/png,image/jpeg" onChange={e => setPhoto(e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : '')} className="mx-auto mt-3 block text-sm" /></label>
          <p className="mt-5 rounded-2xl bg-amber-50 p-4 text-amber-900">Joining costs nothing now. After approval your membership ID card appears here. A printed card costs ₹100, paid in person.</p>
          <label className="mt-4 flex gap-3"><input type="checkbox" required />I confirm that the information provided is correct and agree to the NGO’s membership terms.</label>
          <button disabled={busy} className="btn mt-5 w-full bg-gradient-to-r from-leaf to-ink text-lg text-white">{busy ? 'Submitting…' : 'Submit membership application'}</button></div>
      </form>}
    </main>
  );
}
