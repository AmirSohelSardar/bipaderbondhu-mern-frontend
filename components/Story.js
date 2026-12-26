export default function Story({ items }) {
  return <div className="mt-12 space-y-8">{items.map(([title, text]) => <section key={title} className="rounded-3xl border-l-4 border-sun bg-white p-8 shadow"><h2 className="text-2xl font-bold text-leaf">{title}</h2><p className="mt-3 text-lg leading-relaxed">{text}</p></section>)}</div>;
}
