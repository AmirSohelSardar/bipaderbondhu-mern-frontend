export default function Hero({ title, line, img }) {
  return (
    <div className="relative overflow-hidden rounded-[2.5rem] bg-ink text-white shadow-2xl">
      <div className="hero absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(/images/${img})` }} />
      <div className="rise relative px-6 py-20 text-center"><h1 className="text-4xl font-extrabold md:text-6xl">{title}</h1><p className="mx-auto mt-4 max-w-2xl text-lg">{line}</p></div>
    </div>
  );
}
