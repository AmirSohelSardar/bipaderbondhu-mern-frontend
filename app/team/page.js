import Hero from '../../components/Hero';
import { Cards, Call } from '../../components/Blocks';
import team from '../../lib/team';
export const metadata = { title: 'Our team | Bipader Bondhu', description: 'Meet the people behind Bipader Bondhu.' };
const duty = { President: 'The President guides the society, brings members together and represents it in the community.', 'Accounts Manager': 'The Accounts Manager looks after records of money received and spent, so that trust is protected.', 'Technical Department': 'The Technical Department keeps the website and digital services working, so help is easier to reach.' };
export default function Team() {
  return (
    <main className="rise mx-auto max-w-5xl px-6 py-14 text-center">
      <Hero title="People who show up" line="Behind every act of help is someone who gave their time." img="img2.jpg" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {team.map(m => <div key={m.name} className="group rounded-3xl bg-white p-8 shadow transition hover:-translate-y-2 hover:shadow-2xl">
          <img src={m.image} alt={m.name} className="mx-auto h-40 w-40 rounded-full object-cover ring-4 ring-sun transition group-hover:scale-105" />
          <h2 className="mt-4 text-xl font-bold">{m.name}</h2><p className="font-bold text-leaf">{m.role}</p><p className="mt-3 text-slate-600">{m.description}</p><p className="mt-3 text-sm italic">{duty[m.role] || 'Serves the society alongside our volunteers.'}</p></div>)}
      </div>
    <p className="mx-auto mt-12 max-w-2xl text-lg leading-relaxed">Our office bearers and volunteers share one commitment: to listen carefully, act responsibly and treat every person with respect. They organise, coordinate and follow up, often after their own day of work is done. If you would like to stand with them, there is a place for you.</p><Call /></main>
  );
}
