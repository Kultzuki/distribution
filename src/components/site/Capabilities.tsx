import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const items = [
  {
    title: "Talent Management",
    heading: "Management that builds creators — and the content that makes them go viral.",
    body: "We combine premium representation with a full content + distribution engine designed to turn talent into cultural phenomena.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&q=80",
  },
  {
    title: "Content",
    heading: "Premium content engineered for the algorithm — and the audience.",
    body: "From concept to cut, we produce scroll-stopping shorts, episodic series, and brand films built to travel across every platform.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80",
  },
  {
    title: "Brands",
    heading: "Brand campaigns that don't feel like ads — they feel like culture.",
    body: "We partner with brands to create native, creator-led campaigns that earn attention instead of buying it.",
    image: "https://images.unsplash.com/photo-1542744095-291d1f67b221?w=1200&q=80",
  },
  {
    title: "Amplification",
    heading: "A distribution network that reaches billions, not just metrics.",
    body: "Owned channels, partner networks, and paid amplification — engineered to push every release into the cultural conversation.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80",
  },
];

export function Capabilities() {
  const [active, setActive] = useState(0);
  const item = items[active];
  const next = () => setActive((a) => (a + 1) % items.length);
  const prev = () => setActive((a) => (a - 1 + items.length) % items.length);

  return (
    <section className="px-6 md:px-10 py-20 border-t border-foreground/10">
      <div className="flex justify-end gap-3 mb-10">
        <button onClick={prev} aria-label="Previous" className="h-12 w-12 rounded-md bg-foreground/20 text-foreground hover:bg-foreground/30 grid place-items-center transition">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button onClick={next} aria-label="Next" className="h-12 w-12 rounded-md bg-foreground text-background hover:opacity-90 grid place-items-center transition">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <ul className="lg:col-span-3 space-y-8">
          {items.map((it, i) => (
            <li key={it.title}>
              <button
                onClick={() => setActive(i)}
                className={`text-left text-2xl md:text-3xl font-bold leading-tight transition ${
                  i === active ? "text-foreground border-l-2 border-foreground pl-4" : "text-foreground/25 hover:text-foreground/60 pl-4"
                }`}
              >
                {it.title.split(" ").map((w, j) => (
                  <span key={j} className="block">{w}</span>
                ))}
              </button>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-6 relative">
          <div className="relative rotate-[-4deg] origin-center">
            <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover rounded-sm shadow-2xl" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="text-accent font-extrabold text-7xl md:text-9xl drop-shadow-lg">
                {active + 1}/{items.length}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xl md:text-2xl font-bold leading-snug text-foreground">
            / {item.heading}
          </h3>
          <p className="mt-6 text-foreground/70 leading-relaxed">{item.body}</p>
        </div>
      </div>
    </section>
  );
}
