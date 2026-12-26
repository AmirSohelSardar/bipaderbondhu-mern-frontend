'use client';
import { Call } from '../components/Blocks';
import { useEffect, useRef, useState } from 'react';
import Live from '../components/Live';

export default function Home() {
  const [posts, setPosts] = useState(null);
  const rail = useRef(null);
  useEffect(() => {
    fetch('/api/post/getposts?limit=9').then(r => r.json()).then(d => setPosts(d.posts || [])).catch(() => setPosts([]));
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('show')));
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  const slide = dir => rail.current.scrollBy({ left: dir * rail.current.clientWidth, behavior: 'smooth' });
  return (
    <main>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="hero absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: 'url(/images/img1.jpeg)' }} />
        <div className="rise relative mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="text-xl font-extrabold uppercase tracking-wide text-sun md:text-3xl">Narayanpur Bipader Bondhu Welfare Society</p>
          <h1 className="mt-5 text-5xl font-extrabold md:text-7xl">A friend in times of need</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg">We are neighbours who come together to donate blood, support struggling families and raise help for urgent needs. Your time or a small gift can change what tomorrow looks like for someone close to home.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="/donate" className="btn bg-sun text-ink">Donate now</a><a href="/membership" className="btn border border-white">Join as a member</a></div>
          <p className="mt-8 text-sm text-slate-300">ESTD 2020 · Reg. No: S0042589 of 2024–2025</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-center text-3xl font-extrabold text-ink">How we serve</h2><p className="mt-2 text-center text-lg">Three ways our neighbours stand together.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[['img3.jpeg', '🩸', 'Blood donation', 'Camps and willing donors when every minute matters.', '/activities'], ['img8.jpg', '🤝', 'Community support', 'Practical help taken to the doorsteps of families in difficulty.', '/activities'], ['img9.jpg', '💛', 'Fundraising', 'Small contributions that together meet a real need.', '/donate']].map(([img, icon, t, d, href]) =>
            <a key={t} href={href} className="rise group overflow-hidden rounded-[2rem] bg-white shadow-lg transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
              <div className="h-52 overflow-hidden"><img src={'/images/' + img} alt={t} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /></div>
              <div className="relative p-7 pt-10"><span className="absolute -top-8 left-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf to-ink text-3xl shadow-xl transition group-hover:rotate-6">{icon}</span><h3 className="text-xl font-bold text-ink">{t}</h3><p className="mt-2 leading-7">{d}</p><span className="mt-4 inline-block font-bold text-leaf transition group-hover:translate-x-2">Learn more →</span></div></a>)}
        </div>
      </section>
      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl"><img src="/images/img8.jpg" alt="Work of Bipader Bondhu" className="h-96 w-full object-cover transition duration-700 hover:scale-110" /></div>
        <div><h2 className="text-3xl font-bold">A friend when it matters most</h2><p className="mt-4 text-lg leading-relaxed">Since 2020, Narayanpur Bipader Bondhu Welfare Society has brought people together around a simple idea: trouble feels smaller when someone stands beside you. We encourage blood donation, support families in difficulty and invite everyone, young and old, to take part.</p><a href="/about" className="btn mt-6 bg-leaf text-white">Read our story</a></div>
      </section>
      <Live />
      <section id="stories" className="reveal mx-auto mt-24 max-w-6xl px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Latest stories</h2>
          <a href="/stories" className="btn bg-ink text-white">View all</a>
        </div>
        {!posts ? <p className="py-10">Loading stories…</p> : !posts.length ? <p className="py-10">No stories could be loaded. Check the backend connection.</p> :
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {posts.map(p => <article key={p._id} className="group overflow-hidden rounded-3xl border border-line bg-white shadow transition hover:-translate-y-2 hover:shadow-2xl">
              <a href={`/stories/${p.slug}`} className="block h-52 overflow-hidden"><img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" /></a>
              <div className="p-5"><span className="text-sm text-leaf">{p.category}</span><h3 className="mt-1 font-bold"><a href={`/stories/${p.slug}`}>{p.title}</a></h3></div>
            </article>)}
          </div>}
      </section>
      <section className="mx-auto mt-20 max-w-6xl px-6"><h2 className="text-center text-3xl font-bold">Moments from our work</h2><div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">{[6, 7, 8, 9].map(n => <div key={n} className="overflow-hidden rounded-3xl shadow"><img src={`/images/img${n}.jpg`} alt="Bipader Bondhu activity" loading="lazy" className="h-56 w-full cursor-zoom-in object-cover transition duration-500 hover:scale-110" /></div>)}</div></section>
      <Call />
    </main>
  );
}
