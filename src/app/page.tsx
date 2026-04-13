// Skanit Landing Page
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { ClientsVsRestaurants } from '@/components/sections/ClientsVsRestaurants';
import { DashboardSection } from '@/components/sections/DashboardSection';
import { UseCases } from '@/components/sections/UseCases';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <ClientsVsRestaurants />
        <DashboardSection />
        <UseCases />
        <PricingPreview />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
