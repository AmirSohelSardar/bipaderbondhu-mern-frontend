'use client';
import { useEffect, useState } from 'react';
export default function Zoom() {
  const [src, setSrc] = useState(null), [size, setSize] = useState(1);
  useEffect(() => {
    const click = e => { const i = e.target; if (i.matches('main img') && !i.closest('a,button,.certificate')) { setSize(1); setSrc(i.src); } };
    const key = e => e.key === 'Escape' && setSrc(null);
    addEventListener('click', click); addEventListener('keydown', key);
    return () => { removeEventListener('click', click); removeEventListener('keydown', key); };
  }, []);
  if (!src) return null;
  const b = 'rounded-full bg-white px-5 py-2 text-xl text-ink';
  return (
    <div role="dialog" className="fixed inset-0 z-50 flex flex-col bg-black/90">
      <div className="flex justify-center gap-3 p-3"><button aria-label="Zoom out" className={b} onClick={() => setSize(Math.max(.5, size - .5))}>−</button><button aria-label="Zoom in" className={b} onClick={() => setSize(Math.min(4, size + .5))}>+</button><button className={b} onClick={() => setSrc(null)}>Close</button></div>
      <div className="flex flex-1 overflow-auto"><img src={src} alt="" className="m-auto max-w-none" style={{ width: `${size * 80}vw`, maxWidth: size > 1 ? 'none' : 900 }} /></div>
    </div>
  );
}
