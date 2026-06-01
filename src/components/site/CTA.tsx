import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="px-6 md:px-10 py-12 md:py-32">
      <div className="max-w-[1400px] mx-auto w-full">
        <h2 className="display-hero text-accent text-3xl leading-[1] md:leading-[0.92] md:text-5xl lg:text-6xl max-w-4xl">
          Your content is already good. It just needs to reach more people.
        </h2>
        <div className="mt-6 md:mt-10 flex justify-end">
          <p className="max-w-sm text-foreground/70 text-xs leading-relaxed">
            India's content distribution network — 3 clips daily, 20+ fan pages, YouTube, Instagram, Facebook and Snapchat. Every single day.
          </p>
        </div>

        <a href="/contact" className="mt-12 md:mt-16 group flex items-center justify-between gap-4 md:gap-6">
          <span className="display-hero text-accent text-3xl leading-[1] md:leading-[0.92] md:text-5xl lg:text-6xl border-b-[3px] md:border-b-4 border-accent pb-1 md:pb-2">
            Start distributing your content today
          </span>
          <ArrowRight className="w-8 h-8 md:w-16 md:h-16 text-accent shrink-0 transition group-hover:translate-x-2" />
        </a>
      </div>
    </section>
  );
}
