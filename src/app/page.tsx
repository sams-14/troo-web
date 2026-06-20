import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import BusinessTypesOverlay from "@/components/sections/BusinessTypesOverlay";
import Features from "@/components/sections/Features";
import Ecosystem from "@/components/sections/Ecosystem";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <SocialProof />
      <BusinessTypesOverlay />
      <div className="relative z-0 md:-mt-[220px] rounded-t-[40px] overflow-hidden">
        <Features />
      </div>
      <Ecosystem />
<Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
