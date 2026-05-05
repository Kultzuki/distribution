export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30 px-6 md:px-10 pt-6 flex items-center justify-between">
      <a href="#top" className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background text-xs font-bold">T</span>
        <span className="font-extrabold tracking-tight text-foreground">THE distribution<span className="text-accent">.in</span></span>
      </a>
      <a
        href="#contact"
        className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
      >
        Contact us
      </a>
    </header>
  );
}
