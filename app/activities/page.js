import Hero from '../../components/Hero';
import { Cards, Call } from '../../components/Blocks';
import { Split, Faq } from '../../components/Sections';
export const metadata = { title: 'Daily activities | Bipader Bondhu', description: 'Blood donation, relief distribution, family support and awareness work in Narayanpur, Nadia.' };
export default function Activities() {
  return (<main className="mx-auto max-w-6xl px-4 py-8">
    <Hero title="Our daily activities" line="Small acts, done together and done again, change lives." img="img6.jpg" />
    <Split img="img3.jpeg" alt="A volunteer donating blood at a camp" title="Blood donation">
      <p>Blood cannot be manufactured. Patients facing surgery, accidents, childbirth complications and conditions such as thalassaemia depend on people who choose to give.</p>
      <p>We encourage healthy neighbours to donate, help connect donors with those who need blood, and thank every donor with a certificate that can be verified online.</p></Split>
    <Split flip img="img8.jpg" alt="Volunteers handing out relief items in a village" title="Relief at the doorstep">
      <p>Help is most useful when it reaches the person who needs it. Our volunteers carry essential items to homes, listen to what families are facing and note what else may be required.</p></Split>
    <Split img="img9.jpg" alt="A member handing a gift to a woman at her home" title="Standing beside families">
      <p>Some needs are quiet. An elderly person living with very little, or a family managing a long illness, may never ask. We try to notice, visit and offer support with respect.</p></Split>
    <Split flip img="img6.jpg" alt="A World Blood Donor Day programme" title="Awareness and community programmes">
      <p>Occasions such as World Blood Donor Day give us a chance to honour donors, answer doubts and encourage first-time volunteers to come forward.</p></Split>
    <Cards title="How you can take part" items={[['🩸', 'Donate blood', 'Tell us your blood group and we will let you know when it is needed.'], ['🙋', 'Volunteer', 'Join as a member and help at camps, visits and programmes.'], ['💛', 'Contribute', 'Give any amount by UPI, bank transfer or cash.']]} />
    <Call /></main>);
}
