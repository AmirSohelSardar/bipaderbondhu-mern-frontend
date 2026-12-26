import { QRCodeSVG } from 'qrcode.react';
import IdCard from './IdCard';
import Sign, { printAs } from './Sign';

const prefix = { blood: 'BLD', money: 'DON', invite: 'INV' };
export const reference = (type, id) => { let h = 2166136261; for (const c of String(id)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return `NPB-${prefix[type]}-${100000 + ((h >>> 0) % 900000)}-${String(new Date(parseInt(String(id).slice(0, 8), 16) * 1000).getFullYear()).slice(2)}`; };
const day = d => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const designs = {
  blood: r => ({ color: '#9f1239', title: 'Blood Donation Certificate', lead: 'Proudly presented to', text: 'for the selfless gift of blood, given so that another person may live.', facts: [['Blood group', r.bloodGroup], ['Donations', r.donationCount], ['Date', day(r.donationDate)], ['Camp', r.campName]] }),
  money: r => ({ color: '#0f766e', title: 'Certificate of Gratitude', lead: 'With sincere thanks to', text: 'for a generous contribution that brings help and hope to people in need.', facts: [['Amount', r.amount && '₹' + Number(r.amount).toLocaleString('en-IN')], ['Date', day(r.date)]] }),
  invite: r => ({ color: '#1e3a8a', title: 'You are Invited', lead: 'Dear honoured guest', text: 'your presence will make this occasion truly meaningful.', facts: [['Event', r.eventName], ['Date', day(r.eventDate)], ['Venue', r.eventLocation]] }),
};
export default function Certificate({ type, record }) {
  if (type === 'id') return <IdCard record={record} />;
  const d = designs[type](record), ref = reference(type, record._id);
  return (
    <div className="certificate">
      <div className="sheet" style={{ '--c': d.color }}>
        <span className="mark">BIPADER BONDHU</span>
        <header className="chead"><img src="/logo.png" alt="" /><div><b>NARAYAN PUR BIPADER BONDHU WELFARE SOCIETY</b><p>Govt. Registered NGO · Reg. No: S0042589 of 2024–2025 · ESTD 2020</p><p>Vill- Narayan Pur, P.O- Amiya Narayan Pur, P.S- Thanar Para, Dist- Nadia, Pin- 741165</p></div><img src="/logo.png" alt="" /></header>
        <div><h2>{d.title}</h2><p className="lead">{d.lead}</p></div>
        <div className="who">{record.photoUrl && <img src={record.photoUrl} alt="" />}<p className="name">{record.name}</p></div>
        <p className="words">{d.text} Narayan Pur Bipader Bondhu Welfare Society records this with respect and gratitude. May this spirit of service inspire others to stand beside people in their time of need.</p>
        <div className="facts">{d.facts.filter(f => f[1]).map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
        <div className="signs"><Sign file="president" name="Tariful Mia" role="President" /><div><QRCodeSVG value={`https://www.bipaderbondhu.in/verify?ref=${ref}`} size={70} /><small>{ref}</small></div><Sign file="secretary" name="Juel Rana Khan" role="Secretary" /></div>
        <footer className="cfoot"><b>www.bipaderbondhu.in</b><span>narayanpurbipaderbondhu@gmail.com</span><span>+91 97337 25202</span></footer>
      </div>
      <button onClick={() => printAs(`${record.name} - ${d.title}`)} className="btn noprint mt-4 bg-leaf text-white">Download / Print (PDF)</button>
    </div>
  );
}
