export function Footer() {
  return (
    <footer className="px-6 md:px-10 pt-16 pb-10 border-t border-foreground/10">
      <div className="grid md:grid-cols-3 gap-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background text-xs font-bold">T</span>
          <span className="font-extrabold tracking-tight">THE distribution<span className="text-accent">.in</span></span>
        </div>
        <div className="flex flex-col gap-3 text-foreground/80">
          <a href="#top" className="hover:text-foreground">Home</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </div>
        <div className="flex flex-col gap-3 text-foreground/80">
          <a href="#" className="hover:text-foreground">Terms of Service</a>
          <a href="#" className="hover:text-foreground">Privacy Policy</a>
        </div>
      </div>
      <div className="mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <p className="text-sm text-foreground/60">© 2026 THE distribution.in — all rights reserved</p>
        <div className="flex items-center gap-6">
          <span className="display-hero text-3xl md:text-5xl">What's next for you?</span>
          <a href="mailto:hello@thedistribution.in" className="rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium whitespace-nowrap hover:opacity-90">
            Get In Touch
          </a>
        </div>
      </div>
    </footer>
  );
}
