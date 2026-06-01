import { createFileRoute } from "@tanstack/react-router";
import { useForm, ValidationError } from "@formspree/react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

function Contact() {
  const [state, handleSubmit] = useForm("xykojavb");

  return (
    <div className="bg-background relative overflow-hidden flex flex-col">
      <Header />

      <main className="flex flex-col md:flex-row pt-28 md:pt-40 px-6 md:px-10 max-w-[1400px] mx-auto w-full pb-16 md:pb-24 gap-10 lg:gap-16">

        {/* Extreme Left: Vertical branding */}
        <div className="hidden md:block w-32 lg:w-40 shrink-0 relative">
          <h1 className="text-accent display-hero text-[6rem] lg:text-[9rem] tracking-tight leading-none origin-bottom-left -rotate-90 absolute left-6 lg:left-10 bottom-0 select-none whitespace-nowrap">
            Contact
          </h1>
        </div>

        {/* Left Side (≈ 40%): Branding + Message */}
        <div className="flex flex-col md:w-5/12 md:pl-10 pt-4 md:pt-10">
          {/* Mobile "Contact" heading */}
          <div className="md:hidden mb-8">
            <h1 className="text-accent display-hero text-[3.5rem] leading-[1] tracking-tight select-none">
              Contact
            </h1>
          </div>

          <div className="mb-10 md:mb-16">
            <p className="text-[10px] md:text-[11px] font-bold tracking-widest text-foreground/60 uppercase mb-4 md:mb-5">
              // GET IN TOUCH
            </p>
            <h2 className="display-hero text-[2.5rem] leading-[1] md:leading-[0.95] md:text-[3.5rem] lg:text-7xl mb-6 md:mb-8 tracking-tight">
              Let's get your<br />
              content<br />
              distributed.
            </h2>
            <p className="text-foreground/70 max-w-sm text-xs md:text-sm leading-relaxed">
              Whether you're a creator with 10K or 10M followers, we build a distribution system around your content.
              Fill in your details and we'll be in touch within 24 hours.
            </p>
          </div>
        </div>

        {/* Right Side (≈ 60%): Form or Success */}
        <div className="flex flex-col md:w-7/12 md:pt-12">
          {state.succeeded ? (
            /* ── Success State ── */
            <div className="flex flex-col justify-center gap-6 lg:pl-10 h-full py-12">
              <p className="text-[10px] font-bold tracking-widest text-foreground/60 uppercase">
                // MESSAGE RECEIVED
              </p>
              <p className="display-hero text-[2rem] md:text-[3rem] leading-[1] tracking-tight">
                We'll be in touch<br />shortly.
              </p>
              <p className="text-foreground/60 text-xs md:text-sm leading-relaxed max-w-xs">
                Thanks for reaching out. Someone from THE distribution.in team will get back to you soon.
              </p>
            </div>
          ) : (
            /* ── Contact Form ── */
            <form
              className="flex flex-col gap-8 md:gap-10 w-full lg:pl-10"
              onSubmit={handleSubmit}
            >
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-[10px] font-bold tracking-widest text-foreground/80 uppercase"
                >
                  // YOUR NAME
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  placeholder="Insert your name"
                  className="bg-transparent border-b border-foreground/20 py-2.5 text-foreground focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground/40 text-sm md:text-base"
                />
                <ValidationError
                  field="name"
                  prefix="Name"
                  errors={state.errors}
                  className="text-[11px] text-red-400 mt-1"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-[10px] font-bold tracking-widest text-foreground/80 uppercase"
                >
                  // YOUR EMAIL
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="Insert your email"
                  className="bg-transparent border-b border-foreground/20 py-2.5 text-foreground focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground/40 text-sm md:text-base"
                />
                <ValidationError
                  field="email"
                  prefix="Email"
                  errors={state.errors}
                  className="text-[11px] text-red-400 mt-1"
                />
              </div>

              {/* Company */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="company"
                  className="text-[10px] font-bold tracking-widest text-foreground/80 uppercase"
                >
                  // YOUR INSTAGRAM OR YOUTUBE HANDLE
                </label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  placeholder="e.g. @yourhandle"
                  className="bg-transparent border-b border-foreground/20 py-2.5 text-foreground focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground/40 text-sm md:text-base"
                />
                <ValidationError
                  field="company"
                  prefix="Company"
                  errors={state.errors}
                  className="text-[11px] text-red-400 mt-1"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-[10px] font-bold tracking-widest text-foreground/80 uppercase"
                >
                  // WHAT WOULD YOU LIKE TO DISCUSS?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Insert your message here"
                  rows={2}
                  className="bg-transparent border-b border-foreground/20 py-2.5 text-foreground focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground/40 text-sm md:text-base resize-y"
                />
                <ValidationError
                  field="message"
                  prefix="Message"
                  errors={state.errors}
                  className="text-[11px] text-red-400 mt-1"
                />
              </div>

              {/* Submit */}
              <div className="flex justify-end mt-4">
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={state.submitting}
                  className="rounded-full border border-foreground/20 bg-background text-foreground px-8 py-3 md:px-10 md:py-3 text-xs md:text-sm font-semibold hover:bg-foreground hover:text-background transition-all duration-300 hover:shadow-accent/20 hover:shadow-lg hover:-translate-y-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-background disabled:hover:text-foreground disabled:hover:translate-y-0 disabled:hover:shadow-none"
                >
                  {state.submitting ? "Sending…" : "Submit"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}