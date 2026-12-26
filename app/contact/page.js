import Form from '../../components/Form';
import Hero from '../../components/Hero';
import { Cards, Call } from '../../components/Blocks';
import { Split, Faq } from '../../components/Sections';
export const metadata = { title: 'Contact us | Bipader Bondhu', description: 'Call, WhatsApp, email or visit Bipader Bondhu in Narayanpur, Nadia.' };
export default function Contact() {
  return (<main className="mx-auto max-w-6xl px-4 py-8">
    <Hero title="We are here to listen" line="Ask for help, offer support or simply say hello. Every message is welcome." img="img1.jpeg" />
    <Cards title="Reach us directly" items={[['📞', 'Call us', <a key="c" href="tel:+919733725202">+91 97337 25202. For an urgent blood requirement, calling is quickest.</a>], ['💬', 'WhatsApp', <a key="w" href="https://wa.me/919733725202">Send us a message with your name, place and what you need. Tap to start.</a>], ['✉️', 'Email', <a key="e" className="break-all" href="mailto:narayanpurbipaderbondhu@gmail.com">narayanpurbipaderbondhu@gmail.com</a>]]} />
    <section className="mt-16 grid gap-8 lg:grid-cols-2">
      <div><h2 className="text-3xl font-extrabold">Write to us</h2><p className="mt-2 text-lg">Tell us what has happened and how we can reach you. For a blood request, include the blood group, hospital and date needed.</p><Form url="/api/contact" label="Send message" done="Thank you. Your message has been sent." fields={[['name', 'text', 'Your name'], ['email', 'email', 'Your email'], ['message', 'textarea', 'Your message and phone number']]} /></div>
      <div className="rounded-3xl bg-white p-6 shadow-xl"><h2 className="text-3xl font-extrabold">Visit us</h2><p className="mt-2 text-lg">Vill- Narayan Pur, P.O- Amiya Narayan Pur, P.S- Thanar Para, Dist- Nadia, Pin- 741165, West Bengal, India</p><iframe title="Map" loading="lazy" className="my-4 h-80 w-full rounded-2xl" src="https://maps.google.com/maps?q=Narayanpur,Nadia,West+Bengal&output=embed" /><a className="btn bg-leaf text-white" href="https://www.google.com/maps/dir/?api=1&destination=Narayanpur,Nadia,West+Bengal">Get directions</a></div></section>
    <Faq items={[['I need blood urgently. What should I do?', 'Call us first. Keep the patient’s name, blood group, hospital and the number of units ready. Please also speak to the hospital blood bank, as we cannot guarantee a donor.'], ['Can I volunteer without donating blood?', 'Yes. Organising, visiting families and spreading the word are all valuable.'], ['How do I become a member?', 'Sign in, choose Join as a Member and fill in the form. You can follow your application status on the same page.']]} /></main>);
}
