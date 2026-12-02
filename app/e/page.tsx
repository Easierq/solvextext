import { Contact } from "@/components/ehome/Contact";
import { CTABanner } from "@/components/ehome/CTABanner";
import { FAQ } from "@/components/ehome/FAQ";
import { Features } from "@/components/ehome/Features";
import { Hero } from "@/components/ehome/Hero";
import { HowItWorks } from "@/components/ehome/HowItWorks";
import { Pricing } from "@/components/ehome/Pricing";
// import { TrustBar } from "@/components/landing/TrustBar";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      {/* <TrustBar /> */}
      <HowItWorks />
      <Features />
      <Pricing />
      <FAQ />
      <CTABanner /> {/* bg-white — dark card inside */}
      <Contact /> {/* bg-blue-50 */}
    </div>
  );
}
