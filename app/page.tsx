import { AmenitiesSection } from "@/components/AmenitiesSection";
import { FAQSection } from "@/components/FAQSection";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { LocationSection } from "@/components/LocationSection";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { PricingSection } from "@/components/PricingSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProductTypesSection } from "@/components/ProductTypesSection";
import { ProjectIntro } from "@/components/ProjectIntro";
import { TestimonialSection } from "@/components/TestimonialSection";
import { USPSection } from "@/components/USPSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProjectIntro />
        <USPSection />
        <LocationSection />
        <AmenitiesSection />
        <ProductTypesSection />
        <GallerySection />
        <PricingSection />
        <ProcessSection />
        <TestimonialSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}