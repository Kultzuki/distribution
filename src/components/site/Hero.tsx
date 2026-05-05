export function Hero() {
  return (
    <section id="top" className="relative min-h-screen pt-32 md:pt-40 pb-20 px-6 md:px-10">
      {/* Decorative blurred top band */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-foreground/80 via-accent/40 to-transparent blur-2xl opacity-60" />

      <div className="relative grid md:grid-cols-2 gap-10 items-start max-w-[1400px] mx-auto">
        <div>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition"
          >
            Let's get started
          </a>
        </div>
        <div>
          <h1 className="display-hero text-foreground text-5xl md:text-7xl lg:text-[5.5rem]">
            Turning creators and brands into cultural phenomena.
          </h1>
          <p className="mt-8 max-w-xl text-foreground/80 leading-relaxed">
            THE distribution.in builds viral moments at scale — powered by world-class
            creators, premium strategy, and a distribution network that reaches billions.
            We don't chase trends. We create them.
          </p>
        </div>
      </div>
    </section>
  );
}
