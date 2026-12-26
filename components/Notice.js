'use client';
import { useState } from 'react';
export default function Notice({ n }) {
  const [open, setOpen] = useState(false), long = (n.text || '').length > 160;
  return (
    <li className="rounded-2xl border-l-4 border-sun bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-xl">
      <a href={'/notices/' + n._id} className="text-lg font-bold hover:text-leaf">{n.title}</a>
      <p className={'mt-2 whitespace-pre-line ' + 'line-clamp-3'}>{n.text}</p>
      <a href={'/notices/' + n._id} className="btn mt-3 bg-ink py-2 text-sm text-white">Read full notice →</a>
      <small className="mt-2 block opacity-60">{new Date(n.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })} · Posted by Admin, Narayanpur Bipader Bondhu Welfare Society</small>
    </li>
  );
}
