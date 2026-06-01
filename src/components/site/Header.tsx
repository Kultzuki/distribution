export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-4 flex items-center justify-between bg-background/60 backdrop-blur-lg border-b border-border/20 transition-all">
      <a href="/" className="flex items-center gap-2">
        <img src="/logo.jpeg" alt="The Distribution" className="h-8 auto" />
      </a>
      <a
        href="/contact"
        className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
      >
        Contact us
      </a>
    </header>
  );
}
