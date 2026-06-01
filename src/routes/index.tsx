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
      { title: "The Distribution — India's Content Distribution Network for Creators" },
      { name: "description", content: "We take your long form content, cut 3 clips daily and distribute across 20+ fan pages on YouTube, Instagram, Facebook and Snapchat. India's first dedicated content distribution network for creators." },
      { property: "og:title", content: "The Distribution — India's Content Distribution Network for Creators" },
      { property: "og:description", content: "Short form content distribution India: 3 clips daily, 20+ fan pages, 4 platforms. Creator distribution network built to scale your reach every single day." },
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
