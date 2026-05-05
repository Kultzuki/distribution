import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Capabilities } from "@/components/site/Capabilities";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "THE distribution.in — Turning creators and brands into cultural phenomena" },
      { name: "description", content: "THE distribution.in builds viral moments at scale — premium strategy, content, and a distribution network that reaches billions." },
      { property: "og:title", content: "THE distribution.in" },
      { property: "og:description", content: "From visible to unmissable. Strategy. Content. Distribution." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Services />
      <Capabilities />
      <CTA />
      <Footer />
    </main>
  );
}
