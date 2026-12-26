'use client';
import { useState } from 'react';
export const printAs = name => { const old = document.title; document.title = name; addEventListener('afterprint', () => { document.title = old; }, { once: true }); window.print(); };
// Shows public/signatures/<file>.png when present, otherwise the name in handwriting style
export default function Sign({ file, name, role }) {
  const [image, setImage] = useState(true);
  return <span className="sign-block">{image ? <img src={`/signatures/${file}.png`} alt={name} onError={() => setImage(false)} ref={i => { if (i?.complete && !i.naturalWidth) setImage(false); }} /> : <i>{name}</i>}<small>{role}</small></span>;
}
