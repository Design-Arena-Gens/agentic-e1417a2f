import { Hero } from "@/components/Hero";
import { FeatureGrid } from "@/components/FeatureGrid";
import { ContentGenerator } from "@/components/ContentGenerator";
import { PlaybookSection } from "@/components/PlaybookSection";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureGrid />
      <ContentGenerator />
      <PlaybookSection />
      <Testimonials />
      <Faq />
      <CtaSection />
      <Footer />
    </main>
  );
}
