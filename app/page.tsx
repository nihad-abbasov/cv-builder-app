import { Features } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Navbar } from "@/components/landing/Navbar";
import { TemplatePreview } from "@/components/landing/TemplatePreview";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <TemplatePreview />
        <div id="how-it-works">
          <HowItWorks />
        </div>
      </main>
      <Footer />
    </div>
  );
}
