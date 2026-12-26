'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaFacebookF, FaYoutube, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaAndroid, FaFilePdf } from 'react-icons/fa';
import Subscribe from './Subscribe';
import { social, phone, email, app, documents } from '../lib/links';

const icons = { facebook: FaFacebookF, youtube: FaYoutube, whatsapp: FaWhatsapp, maps: FaMapMarkerAlt };
const quick = [['Home', '/'], ['About us', '/about'], ['Our team', '/team'], ['Stories', '/stories'], ['Notice board', '/notices'], ['Contact', '/contact']];
const work = [['Daily activities', '/activities'], ['Donate', '/donate'], ['Join as a member', '/membership'], ['Verify certificate', '/verify']];

export default function Footer() {
  const [v, setV] = useState(null);
  useEffect(() => { fetch('/api/visitor').then(r => r.json()).then(setV).catch(() => {}); }, []);
  const head = 'mb-4 border-b-2 border-sun/40 pb-2 text-sm font-bold uppercase tracking-widest text-sun';
  const link = 'flex items-center gap-2 py-1 text-slate-300 transition hover:translate-x-1 hover:text-white';
  const list = (title, items) => <div><h2 className={head}>{title}</h2>{items.map(([t, h]) => <Link key={h} href={h} className={link}>› {t}</Link>)}</div>;
  return (
    <footer className="mt-20 bg-gradient-to-b from-ink to-[#04142f] text-sm text-white">
      <div className="h-1 bg-gradient-to-r from-emerald-400 via-sun to-leaf" />
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex items-center gap-3"><img src="/logo.png" alt="" className="h-16 rounded-full bg-white p-0.5" /><div><b className="text-lg">Narayanpur Bipader Bondhu Welfare Society</b><p className="text-slate-400">A friend in times of need · ESTD 2020 · Reg. No: S0042589 of 2024–2025</p></div></div>
          <a href={app} className="btn flex items-center gap-3 bg-emerald-500 text-ink shadow-lg shadow-emerald-500/30"><FaAndroid size={26} />Download our Android app</a>
        </div>
        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {list('Quick links', quick)}{list('Our work', work)}
          <div><h2 className={head}>Documents</h2>{documents.map(([t, f]) => <a key={f} href={'/images/' + f} target="_blank" className="mb-2 flex gap-2 rounded-lg bg-white/5 p-2 hover:bg-white/10"><FaFilePdf className="mt-1 shrink-0 text-red-400" /><span>{t}<small className="block font-bold text-sun">Read document →</small></span></a>)}</div>
          <div><h2 className={head}>Contact us</h2>
            <p className={link}><FaMapMarkerAlt className="shrink-0 text-sun" />Vill- Narayan Pur, P.O- Amiya Narayan Pur, Nadia - 741165</p>
            <a className={link} href={'tel:' + phone.replace(/ /g, '')}><FaPhoneAlt className="text-sun" />{phone}</a>
            <a className={link} href={social.whatsapp}><FaWhatsapp className="text-emerald-400" />Chat on WhatsApp</a>
            <a className={link + ' break-all'} href={'mailto:' + email}><FaEnvelope className="shrink-0 text-sun" />{email}</a>
            <div className="mt-4 flex gap-2">{Object.entries(icons).map(([k, Icon]) => <a key={k} href={social[k] || undefined} target="_blank" rel="noreferrer" aria-label={k} title={social[k] ? k : k + ' link coming soon'} className={'flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition ' + (social[k] ? 'hover:-translate-y-1 hover:bg-sun hover:text-ink' : 'opacity-50')}><Icon /></a>)}</div>
            <Subscribe />
          </div>
        </div>
        {v && <div className="mx-auto flex w-fit flex-wrap justify-center gap-4 rounded-2xl border border-sun/40 bg-sun/10 px-8 py-3 text-center">{[['Total visits', v.totalVisits], ['Unique visitors', v.uniqueVisitors]].map(([t, n]) => <div key={t} className="px-4"><b className="text-2xl text-sun">{Number(n || 0).toLocaleString('en-IN')}</b><p className="text-xs uppercase tracking-widest">{t}</p></div>)}</div>}
        <p className="mt-6 border-t border-white/10 py-5 text-center text-xs text-slate-400">© {new Date().getFullYear()} Bipader Bondhu · www.bipaderbondhu.in</p>
      </div>
    </footer>
  );
}
