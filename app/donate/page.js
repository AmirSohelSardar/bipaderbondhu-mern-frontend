import Requests from '../../components/Requests';
import Hero from '../../components/Hero';
import { Cards, Call } from '../../components/Blocks';
import { Split, Faq } from '../../components/Sections';
export const metadata = { title: 'Donate | Bipader Bondhu', description: 'Donate money by UPI, bank transfer or cash, or offer to donate blood.' };
const bank = [['Account name', 'Narayanpur Bipader Bondhu Welfare Society'], ['Account number', '0332200100021066'], ['Bank', 'Punjab National Bank'], ['IFSC', 'PUNB0033220']];
export default function Donate() {
  return (<main className="mx-auto max-w-6xl px-4 py-8">
    <Hero title="Give hope today" line="A unit of blood or a small gift can change the course of a very hard day." img="img4.jpg" />
    <Split img="img9.jpg" alt="Support being handed to a woman at her home" title="Where kindness goes">
      <p>Your gift supports relief for families in difficulty, help during medical emergencies and the programmes that bring new blood donors forward.</p>
      <p>No amount is too small when many people give together. Give what you comfortably can, then tell us so we can confirm it.</p></Split>
    <section className="mt-16 grid gap-6 md:grid-cols-2">
      <div className="rounded-3xl bg-white p-8 text-center shadow-xl"><h2 className="text-2xl font-bold">Scan and pay by UPI</h2><img src="/images/donation-qr.png" alt="UPI QR code for donations" className="mx-auto mt-4 max-w-64" /></div>
      <div className="rounded-3xl bg-ink p-8 text-white shadow-xl"><h2 className="text-2xl font-bold">Bank transfer</h2>{bank.map(([k, v]) => <p key={k} className="mt-4"><span className="block text-sm text-sun">{k}</span><b className="select-all text-lg">{v}</b></p>)}<p className="mt-6">Prefer cash? Call +91 97337 25202 and hand your gift to our founder.</p></div></section>
    <Split flip img="img4.jpg" alt="A donor giving blood with a volunteer beside him" title="Why your blood matters">
      <p>Healthy adults can usually donate. In India the common guide is age 18 to 65, at least 45 kg body weight, and a gap of about three months for men and four months for women.</p>
      <p>The medical team checks your health and haemoglobin before every donation and makes the final decision.</p></Split>
    <Requests />
    <Faq items={[['How will my donation be acknowledged?', 'Send your transaction details through the form or WhatsApp. After checking the payment, the society can issue a certificate with a reference number.'], ['Will I get tax benefit under 80G?', 'The society holds provisional approval under section 80G. Ask us for a receipt and check your eligibility with a tax adviser.'], ['Does donating blood make a person weak?', 'Most healthy donors return to normal activity soon. Drink fluids, eat well and follow the advice of the medical team.']]} />
    <Call /></main>);
}
