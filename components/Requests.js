import Form from './Form';
const kinds = [['I want to donate blood and get a certificate', 'Blood group, phone number, date and place'], ['I have donated, or will donate, money', 'Phone number, amount, payment method and transaction ID']];
export default function Requests() {
  return <div className="mt-12 grid gap-8 md:grid-cols-2">{kinds.map(([title, hint]) => <section key={title}><h2 className="text-xl font-bold">{title}</h2>
    <Form url="/api/contact" label="Send request" done="Request sent. We will contact you." fields={[['name', 'text', 'Your name'], ['email', 'email', 'Your email'], ['message', 'textarea', hint]]} />
    <a className="btn mt-3 bg-sun" href={'https://wa.me/919733725202?text=' + encodeURIComponent(title)}>Send on WhatsApp instead</a></section>)}</div>;
}
