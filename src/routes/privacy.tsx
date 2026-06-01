import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
});

function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32 px-6 md:px-10 max-w-3xl mx-auto w-full pb-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">PRIVACY POLICY</h1>
        <p className="text-foreground/60 mb-10">
          The Distribution — Privacy Policy<br />
          Last updated: May 2026
        </p>

        <div className="space-y-8 text-foreground/80 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">1. Who We Are</h2>
            <p>The Distribution is a content distribution company based in Noida, India, operated by Nishant Mishra. Website: thedistribution.in. Contact: founder@thedistribution.in</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">2. What Data We Collect</h2>
            <p>When you fill out our contact form, we collect:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Your full name</li>
              <li>Your email address</li>
              <li>Your phone number</li>
              <li>The nature of your inquiry</li>
            </ul>
            <p className="mt-2">We do not collect payment information on this website.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">3. Why We Collect It</h2>
            <p>We collect this information solely to respond to your inquiry and discuss our services with you. We do not use your data for automated marketing without your consent.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">4. How We Store It</h2>
            <p>Your form submissions are stored securely via Google Sheets. We do not sell, share, or rent your data to any third party.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">5. Cookies</h2>
            <p>Our website may use basic cookies for functionality purposes. We do not use tracking or advertising cookies.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">6. Your Rights</h2>
            <p>You have the right to request deletion of your data at any time by emailing support@thedistribution.in. We will remove your information within 7 business days.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">7. Third Party Services</h2>
            <p>We use Google Sheets for form data storage. Google's privacy policy applies to their services.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">8. Changes to This Policy</h2>
            <p>We may update this policy periodically. Continued use of the website constitutes acceptance of the updated policy.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">9. Contact</h2>
            <p>For any privacy related queries contact support@thedistribution.in</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}