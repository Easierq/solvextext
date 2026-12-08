// import Accordion from "@/components/accordion/Accordion";
// import { accordionItems } from "@/components/accordion/accordion-data";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import ElectricalServices from "@/components/home/ElectricalServices";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import PastProjects from "@/components/home/past-projects";
import BeforeAfter from "@/components/home/BeforeAfter";
import Blogs from "@/components/home/Blogs";
import VisitUs from "@/components/home/VisitUs";
import CtaQuoteForm from "@/components/home/CtaQuoteForm";

export default function HomePage() {
  return (
    <div className="space-y-0">
      <Hero />
      <About />
      <ElectricalServices />
      <PastProjects />
      {/* <Accordion items={accordionItems} /> */}
      <FeaturedProjects />
      <BeforeAfter />
      <Blogs />
      <CtaQuoteForm />

      <VisitUs />
    </div>
  );
}
