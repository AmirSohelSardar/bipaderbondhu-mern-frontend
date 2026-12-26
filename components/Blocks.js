export function Cards({ title, items }) {
  return <section className="mx-auto mt-20 max-w-6xl px-6"><h2 className="text-center text-3xl font-bold">{title}</h2>
    <div className="mt-8 grid gap-6 md:grid-cols-3">{items.map(([icon, t, d]) => <div key={t} className="rounded-3xl border-t-4 border-sun bg-white p-8 shadow transition duration-300 hover:-translate-y-3 hover:shadow-2xl"><div className="text-4xl">{icon}</div><h3 className="mt-3 text-xl font-bold text-leaf">{t}</h3><p className="mt-2 leading-relaxed">{d}</p></div>)}</div></section>;
}
export function Call() {
  return <section className="mx-auto mt-20 max-w-5xl rounded-[2.5rem] bg-gradient-to-r from-leaf to-ink px-6 py-14 text-center text-white"><h2 className="text-3xl font-bold">Your kindness can begin today</h2>
    <p className="mx-auto mt-3 max-w-xl">Join as a member, give blood or support a family. Every step brings help closer to someone who is waiting.</p>
    <div className="mt-6 flex flex-wrap justify-center gap-3"><a href="/membership" className="btn bg-sun text-ink">Join as a member</a><a href="/donate" className="btn border border-white">Donate now</a></div></section>;
}
