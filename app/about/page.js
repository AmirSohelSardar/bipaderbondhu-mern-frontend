import Hero from '../../components/Hero';
import { Cards, Call } from '../../components/Blocks';
import { Split, Faq } from '../../components/Sections';
import team from '../../lib/team';
export const metadata = { title: 'About us | Bipader Bondhu', description: 'The story, mission and values of Narayanpur Bipader Bondhu Welfare Society, Nadia.' };
export default function About() {
  return (<main className="mx-auto max-w-6xl px-4 py-8">
    <Hero title="About our society" line="A friend in times of danger. That is our name, and our promise." img="img1.jpeg" />
    <Split img="img1.jpeg" alt="Members standing together at a medical college and hospital" title="How it began">
      <p>Narayanpur Bipader Bondhu Welfare Society has been serving since 2020 from Narayanpur in Nadia, West Bengal. It grew from a simple belief: when trouble arrives, the people nearby can make the greatest difference.</p>
      <p>An illness, an accident or a sudden loss can leave a family with nowhere to turn. A neighbour who knows whom to call, or who is willing to give blood, can change what happens next.</p></Split>
    <Split flip img="img10.jpg" alt="A certificate being presented at a blood donation camp" title="Registered and accountable">
      <p>The society is registered under the West Bengal Societies Registration Act, 1961, with registration number S0042589 of 2024–2025.</p>
      <p>It also holds provisional registration under section 12A and provisional approval under section 80G of the Income Tax Act. You can read these documents from the footer of every page.</p></Split>
    <Cards title="What guides us" items={[['🎯', 'Mission', 'To bring timely help to people facing illness, hardship or emergency, and to make blood donation a normal act of care.'], ['🔭', 'Vision', 'A community where nobody faces a crisis alone, and where giving is as natural as greeting a neighbour.'], ['🧭', 'Values', 'Dignity for every person, honesty with every contribution, and service without discrimination.']]} />
    <section className="mt-20 text-center"><h2 className="text-3xl font-extrabold">Who leads the work</h2><div className="mt-8 flex flex-wrap justify-center gap-6">{team.map(m => <a href="/team" key={m.name} className="w-56 rounded-3xl bg-white p-6 shadow transition hover:-translate-y-2 hover:shadow-2xl"><img src={m.image} alt={m.name} className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-sun" /><b className="mt-3 block">{m.name}</b><span className="text-leaf">{m.role}</span></a>)}</div></section>
    <Call /></main>);
}
