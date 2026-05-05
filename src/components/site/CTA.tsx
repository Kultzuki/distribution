import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="px-6 md:px-10 py-28 border-t border-foreground/10">
      <h2 className="display-hero text-foreground text-4xl md:text-6xl lg:text-7xl max-w-5xl">
        Turning any project into a viral phenomenon.
      </h2>
      <div className="mt-10 flex justify-end">
        <p className="max-w-sm text-foreground/70 text-sm leading-relaxed">
          Whether you're a creator, brand, or studio — THE distribution.in is the partner
          that takes you from visible to unmissable.
        </p>
      </div>

      <a href="mailto:hello@thedistribution.in" className="mt-16 group flex items-end justify-between gap-6 border-b-4 border-accent pb-2">
        <span className="display-hero text-accent text-5xl md:text-7xl lg:text-[7rem]">
          What's next for you?
        </span>
        <ArrowRight className="w-16 h-16 md:w-24 md:h-24 text-accent shrink-0 transition group-hover:translate-x-2" />
      </a>
    </section>
  );
}
