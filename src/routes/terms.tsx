import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/terms")({
  component: Terms,
});

function Terms() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32 px-6 md:px-10 max-w-3xl mx-auto w-full pb-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">TERMS AND CONDITIONS</h1>
        <p className="text-foreground/60 mb-10">
          The Distribution — Terms and Conditions<br />
          Last updated: May 2026
        </p>

        <div className="space-y-8 text-foreground/80 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">1. Acceptance of Terms</h2>
            <p>By accessing thedistribution.in you agree to these terms. If you do not agree, do not use this website.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">2. About Our Services</h2>
            <p>The Distribution provides content distribution services to creators and brands. All service terms, pricing, and deliverables are discussed and agreed upon separately through direct communication with our team. Nothing on this website constitutes a binding service agreement.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">3. Intellectual Property</h2>
            <p>All content on this website including text, graphics, logo, and brand assets are the exclusive property of The Distribution and Nishant Mishra. You may not reproduce, copy, or use any content without written permission.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">4. Contact Form</h2>
            <p>By submitting the contact form you consent to us storing and using your provided information to respond to your inquiry. We will not add you to any mailing list without explicit consent.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">5. No Guarantees</h2>
            <p>We do not guarantee specific results, reach numbers, or follower growth through our services. Content distribution outcomes vary based on multiple factors outside our control.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">6. Limitation of Liability</h2>
            <p>The Distribution is not liable for any indirect, incidental, or consequential damages arising from use of this website or our services beyond what is explicitly agreed in a signed service agreement.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">7. Governing Law</h2>
            <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Delhi, India.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">8. Changes to Terms</h2>
            <p>We reserve the right to update these terms at any time. Continued use of the website after changes constitutes acceptance.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">9. Contact</h2>
            <p>For any questions regarding these terms contact support@thedistribution.in</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}