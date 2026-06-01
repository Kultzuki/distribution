export function Footer() {
  return (
    <footer className="px-6 md:px-10 pt-10 md:pt-16 pb-6 md:pb-10 border-t border-foreground/10 mt-8 md:mt-20">
      <div className="max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-10">
        <div className="flex items-center gap-2">
          <img src="/logo.jpeg" alt="The Distribution" className="h-6 md:h-8 auto" />
        </div>
        <div className="flex gap-10 md:gap-24 justify-start md:justify-end">
          <div className="flex flex-col gap-2 text-foreground/80 text-xs md:text-sm">
            <a href="/" className="hover:text-foreground">Home</a>
            <a href="/contact" className="hover:text-foreground">Contact</a>
          </div>
          <div className="flex flex-col gap-2 text-foreground/80 text-xs md:text-sm">
            <a href="/terms" className="hover:text-foreground">Terms of Service</a>
            <a href="/privacy" className="hover:text-foreground">Privacy Policy</a>
          </div>
          {/* Social Links */}
          <div className="flex flex-col gap-2 text-foreground/80 text-xs md:text-sm">
            <a
              href="tel:+919598148055"
              aria-label="Call +91 95981 48055"
              className="hover:text-foreground flex items-center gap-2 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.31 1.7.57 2.5a2 2 0 0 1-.45 2.11L8 9.58a16 16 0 0 0 6.42 6.42l1.25-1.25a2 2 0 0 1 2.11-.45c.8.26 1.64.45 2.5.57a2 2 0 0 1 1.72 2.05z" />
              </svg>
              +91 95981 48055
            </a>
            <a
              href="https://www.facebook.com/share/18FG7PDAiz/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-foreground flex items-center gap-2 transition-colors"
            >
              {/* Facebook icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              Facebook
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-foreground flex items-center gap-2 transition-colors"
            >
              {/* Instagram icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/the-distribution/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-foreground flex items-center gap-2 transition-colors"
            >
              {/* LinkedIn icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect width="4" height="12" x="2" y="9"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6 pb-2 md:pb-6">
        <p className="text-xs md:text-sm text-foreground/60 text-left">© 2026 THE distribution.in — all rights reserved</p>
        
        {/* Hiding footer CTA on mobile to prevent duplication with main CTA section, visible on desktop */}
        <div className="hidden md:flex items-center gap-6">
          <span className="display-hero md:text-5xl text-accent">Start distributing your content today </span>
          <a href="/contact" className="rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium whitespace-nowrap hover:opacity-90 transition">
            Get In Touch
          </a>
        </div>
      </div>
      </div>
    </footer>
  );
}
