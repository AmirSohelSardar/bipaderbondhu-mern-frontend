export function Split({ img, alt, title, children, flip }) {
  return <section className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
    <div className={'overflow-hidden rounded-[2rem] shadow-2xl ' + (flip ? 'md:order-2' : '')}><img src={'/images/' + img} alt={alt} loading="lazy" className="h-80 w-full object-cover transition duration-700 hover:scale-110" /></div>
    <div><h2 className="text-3xl font-extrabold text-ink">{title}</h2><div className="mt-4 space-y-4 text-lg leading-8 text-slate-700">{children}</div></div></section>;
}
export function Faq({ items }) {
  return <section className="mx-auto mt-20 max-w-4xl px-6"><h2 className="text-center text-3xl font-extrabold">Questions people ask</h2>
    {items.map(([q, a]) => <details key={q} className="mt-4 rounded-2xl border border-line bg-white p-5 shadow-sm open:shadow-lg"><summary className="cursor-pointer text-lg font-bold text-ink">{q}</summary><p className="mt-3 leading-7">{a}</p></details>)}</section>;
}
