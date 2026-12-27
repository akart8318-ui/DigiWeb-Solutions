import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero } from '../components/Hero';
import { BrandMarkStory } from '../components/BrandMarkStory';
import { DigitalGrowthSection } from '../components/DigitalGrowthSection';
import { CreativeSuiteSection } from '../components/CreativeSuiteSection';
import { WebTechSection } from '../components/WebTechSection';
import { ProcessSection } from '../components/ProcessSection';
import { WorkSection } from '../components/WorkSection';
import { TeamSection } from '../components/TeamSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      'DigiWeb Solutions — Digital Marketing, SEO, Meta Ads & Full-Stack Web Development';

    if (location.hash) {
      const id = location.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }

    if ('fonts' in document) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }, [location.hash]);

  return (
    <>
      <Hero />
      <BrandMarkStory />
      <DigitalGrowthSection />
      <CreativeSuiteSection />
      <WebTechSection />
      <ProcessSection />
      <WorkSection />
      <TeamSection />
      <ContactSection sourcePage="home" />
    </>
  );
}
