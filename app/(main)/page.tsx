import AboutSection from "@/components/home/AboutSection";
import { Hero } from "@/components/home/Hero";
import Services from "@/components/home/Services";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import HorizontalGallery from "@/components/home/HorizontalGallery";
import ElectricalCTA from "@/components/home/ElectricalCTA";
import ConsultationForm from "@/components/home/ConsultationForm";
import { Testimonials } from "@/components/home/testimonials";
import Accordion from "@/components/accordion/Accordion";
import { accordionItems } from "@/components/accordion/accordion-data";

export default function HomePage() {
  return (
    <div className="space-y-0">
      <Hero />
      <Services />
      <FeaturedServices />
      <AboutSection />
      <HorizontalGallery />
      <Accordion items={accordionItems} />
      <Testimonials />

      <ElectricalCTA />
      {/* <ConsultationForm /> */}
    </div>
  );
}
