import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSignalBar } from './components/ScrollSignalBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BrandMarkStory } from './components/BrandMarkStory';
import { DigitalGrowthSection } from './components/DigitalGrowthSection';
import { CreativeSuiteSection } from './components/CreativeSuiteSection';
import { WebTechSection } from './components/WebTechSection';
import { ProcessSection } from './components/ProcessSection';
import { WorkSection } from './components/WorkSection';
import { TeamSection } from './components/TeamSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  useEffect(() => {
    // Keep ScrollTrigger offsets exact once web fonts finish loading
    let cancelled = false;
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#14213D]">
      <a
        href="#digital-growth"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#FF5A1F] focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollSignalBar />
      <Header />

      <main>
        <Hero />
        <BrandMarkStory />
        <DigitalGrowthSection />
        <CreativeSuiteSection />
        <WebTechSection />
        <ProcessSection />
        <WorkSection />
        <TeamSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
