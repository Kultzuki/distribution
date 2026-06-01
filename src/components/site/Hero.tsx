export function Hero() {
  return (
    <section id="top" className="relative pt-24 md:pt-40 pb-12 md:pb-32 px-6 md:px-10">
      {/* Decorative blurred top band */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-accent/30 via-accent/10 to-transparent blur-3xl opacity-50 animate-pulse-glow" />

      <div className="relative grid md:grid-cols-2 gap-8 md:gap-10 items-start max-w-[1400px] mx-auto">
        <div className="animate-fade-in-up">
          <a
            href="/contact"
            className="inline-flex items-center rounded-full border border-foreground/20 bg-background text-foreground px-6 py-3 md:px-7 md:py-3.5 text-xs md:text-sm font-medium hover:bg-foreground hover:text-background transition-all duration-300 shadow-sm hover:shadow-accent/20 hover:shadow-lg hover:-translate-y-1"
          >
            Let's get started
          </a>

          {/* Dark multi-platform distribution visual placeholder */}
          <div
            aria-hidden="true"
            className="mt-8 md:mt-10 relative w-full rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #0a0a0a 0%, #111111 40%, #0d0d0d 100%)",
              border: "1px solid rgba(255,255,255,0.07)",
              minHeight: "260px",
              maxHeight: "340px",
            }}
          >
            {/* Accent glow blobs */}
            <div
              className="absolute rounded-full blur-3xl opacity-20 animate-pulse-glow"
              style={{ width: 180, height: 180, background: "hsl(var(--accent))", top: -40, left: -40 }}
            />
            <div
              className="absolute rounded-full blur-3xl opacity-10"
              style={{ width: 140, height: 140, background: "hsl(var(--accent))", bottom: -30, right: 20 }}
            />

            {/* Grid lines */}
            <div className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 py-10 gap-5">

              {/* Platform pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {["YouTube", "Instagram", "Facebook", "Snapchat"].map((platform) => (
                  <span
                    key={platform}
                    className="text-[10px] md:text-xs font-bold tracking-wider px-3 py-1.5 rounded-full"
                    style={{
                      border: "1px solid rgba(255,255,255,0.15)",
                      background: "rgba(255,255,255,0.05)",
                      color: "rgba(255,255,255,0.75)",
                    }}
                  >
                    {platform}
                  </span>
                ))}
              </div>

              {/* Central stat */}
              <div className="text-center">
                <p
                  className="font-extrabold leading-none tracking-tight"
                  style={{ fontSize: "clamp(2.5rem, 8vw, 4.5rem)", color: "hsl(var(--accent))" }}
                >
                  20+
                </p>
                <p className="text-[11px] md:text-xs font-medium tracking-widest uppercase mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Fan Pages · 4 Platforms · Daily
                </p>
              </div>

              {/* Clip cards row */}
              <div className="flex items-center gap-2.5">
                {["Clip 1", "Clip 2", "Clip 3"].map((clip, i) => (
                  <div
                    key={clip}
                    className="flex items-center justify-center rounded-lg text-[10px] font-bold tracking-wider"
                    style={{
                      width: 60,
                      height: 80,
                      background: i === 1 ? "hsl(var(--accent))" : "rgba(255,255,255,0.06)",
                      border: i === 1 ? "none" : "1px solid rgba(255,255,255,0.1)",
                      color: i === 1 ? "#000" : "rgba(255,255,255,0.5)",
                      transform: i === 0 ? "rotate(-3deg)" : i === 2 ? "rotate(3deg)" : "none",
                    }}
                  >
                    {clip}
                  </div>
                ))}
              </div>

              {/* Arrow spread — represents fan page distribution */}
              <p className="text-[10px] tracking-widest uppercase font-medium" style={{ color: "rgba(255,255,255,0.25)" }}>
                content distribution · India · fan page management
              </p>
            </div>
          </div>
        </div>

        <div>
          <h1 className="display-hero text-accent text-[2.5rem] leading-[1] md:leading-[0.92] md:text-6xl lg:text-7xl animate-fade-in-up">
            Creators Create. We Distribute.
          </h1>
          <p className="mt-6 md:mt-8 text-sm md:text-base max-w-xl text-foreground/80 leading-relaxed animate-fade-in-up-delayed">
            We take your long form content, cut 3 clips daily, and distribute them across 20+ fan pages on YouTube,
            Instagram, Facebook and Snapchat simultaneously. Your content reaches new audiences every single day —
            without any extra effort from your side. India's creator distribution network, built to scale.
          </p>
        </div>
      </div>
    </section>
  );
}
