import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LifestyleSection } from './components/LifestyleSection';
import { BrandMessageSection } from './components/BrandMessageSection';
import { ProductSection } from './components/ProductSection';
import { ExpertiseExperienceSection } from './components/ExpertiseExperienceSection';
import { SafetySection } from './components/SafetySection';
import { FaqSection } from './components/FaqSection';
import { FinalBrandSection } from './components/FinalBrandSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#242424]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <LifestyleSection />
        <BrandMessageSection />
        <ProductSection />
        <ExpertiseExperienceSection />
        <SafetySection />
        <FaqSection />
        <FinalBrandSection />
      </main>
      <Footer />
    </div>
  );
}
