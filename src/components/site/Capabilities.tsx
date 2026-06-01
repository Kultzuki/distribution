import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const items = [
  {
    title: "How It Works",
    heading: "Distribution infrastructure that big creators already have — now available for you.",
    body: "We take your existing long-form content, cut 3 optimised clips daily, and push them across 20+ fan pages on YouTube, Instagram, Facebook and Snapchat. India's creator distribution network working for you every single day.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80",
  },
  {
    title: "Who It's For",
    heading: "Built for creators at every stage — whether you have 10K or 10M followers.",
    body: "If you produce long-form content and want short form content distribution without hiring a full team, this is your edge. Podcasters, educators, entertainers — we build your fan page management system from scratch.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80",
  },
  {
    title: "Results",
    heading: "Your content is already good. It just needs to reach more people.",
    body: "Consistent daily distribution across YouTube Shorts distribution India, Instagram Reels, Facebook and Snapchat. More touchpoints, more discovery, more growth — without any extra work from your side.",
    image: "https://images.unsplash.com/photo-1542744095-291d1f67b221?w=1200&q=80",
  },
];

export function Capabilities() {
  const [active, setActive] = useState(0);
  const item = items[active];
  const next = () => setActive((a) => (a + 1) % items.length);
  const prev = () => setActive((a) => (a - 1 + items.length) % items.length);

  return (
    <section className="px-6 md:px-10 py-12 md:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Desktop Navigation (hidden on mobile) */}
      <div className="hidden lg:flex justify-end gap-3 mb-10">
        <button onClick={prev} aria-label="Previous" className="h-12 w-12 rounded-md bg-foreground/20 text-foreground hover:bg-foreground/30 grid place-items-center transition">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button onClick={next} aria-label="Next" className="h-12 w-12 rounded-md bg-foreground text-background hover:opacity-90 grid place-items-center transition">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-start">
        {/* Tabs */}
        <ul className="flex w-full overflow-x-auto gap-4 md:gap-6 pb-2 snap-x lg:w-auto lg:overflow-visible lg:flex-col lg:space-y-8 lg:gap-0 lg:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] lg:col-span-3">
          {items.map((it, i) => (
            <li key={it.title} className="shrink-0 snap-start">
              <button
                onClick={() => setActive(i)}
                className={`text-left font-bold transition whitespace-nowrap lg:whitespace-normal block
                  ${
                    i === active
                      ? "text-foreground border-b-2 lg:border-b-0 lg:border-l-2 border-foreground pb-2 lg:pb-0 lg:pl-4 text-xl lg:text-3xl"
                      : "text-foreground/30 hover:text-foreground/60 pb-2 lg:pb-0 lg:pl-4 text-base lg:text-3xl"
                  }
                `}
              >
                <span className="lg:hidden">{it.title}</span>
                <span className="hidden lg:inline">
                  {it.title.split(" ").map((w, j) => (
                    <span key={j} className="block">{w}</span>
                  ))}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Image Section */}
        <div className="w-full lg:col-span-6 relative">
          <div className="relative origin-center transform lg:rotate-[-4deg]">
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full max-h-[300px] lg:max-h-none lg:aspect-[4/3] object-cover rounded-2xl lg:rounded-sm shadow-xl lg:shadow-2xl" 
            />
            {/* Number Overlay */}
            <div className="absolute bottom-4 left-6 lg:inset-0 flex lg:grid items-end lg:place-items-center pointer-events-none">
              <span className="text-accent font-extrabold text-[3.5rem] leading-none lg:text-9xl drop-shadow-md lg:drop-shadow-lg">
                {active + 1}/{items.length}
              </span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="w-full lg:col-span-3 flex flex-col pt-2 lg:pt-0">
          <div>
            <h3 
              className="font-bold leading-[1.1] text-accent tracking-tight"
              style={{ fontSize: "clamp(24px, 6vw, 40px)" }}
            >
              / {item.heading}
            </h3>
            <p 
              className="mt-4 lg:mt-6 text-foreground/70 leading-relaxed font-normal"
              style={{ fontSize: "clamp(14px, 3.5vw, 18px)" }}
            >
              {item.body}
            </p>
          </div>

          {/* Mobile Navigation (hidden on desktop) */}
          <div className="flex lg:hidden gap-3 mt-6 pt-4 border-t border-foreground/10 w-full justify-between items-center">
            <button onClick={prev} aria-label="Previous" className="h-10 w-10 md:h-12 md:w-12 rounded-full border border-foreground/20 text-foreground grid place-items-center active:bg-foreground/10 transition">
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <button onClick={next} aria-label="Next" className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-foreground text-background active:opacity-80 grid place-items-center transition">
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
