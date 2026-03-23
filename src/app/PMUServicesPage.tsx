import { PageTransition } from './components/PageTransition';
import { MainHeader } from './components/MainHeader';
import { PMUHeroSection } from './components/PMUHeroSection';
import { PMUAboutSection } from './components/PMUAboutSection';
import { PMUCategoriesSection } from './components/PMUCategoriesSection';
import { PMUWhyInvestSection } from './components/PMUWhyInvestSection';
import { PMUFAQSection } from './components/PMUFAQSection';
import { PMUAcademyCTA } from './components/PMUAcademyCTA';
import { PMUImportantNotice } from './components/PMUImportantNotice';
import { ScrollReveal } from './components/ScrollReveal';
import { FooterMien } from './components/FooterMien';
import { useEffect } from 'react';

export default function PMUServicesPage() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <PageTransition>
      <div className="relative min-h-screen bg-white" style={{ position: 'relative' }}>
        <MainHeader />
        <PMUHeroSection />
        <div className="relative" style={{ position: 'relative' }}>
          {/* 1. Short intro section */}
          <ScrollReveal>
            <PMUAboutSection />
          </ScrollReveal>
          {/* 2. Services section */}
          <ScrollReveal>
            <PMUCategoriesSection />
          </ScrollReveal>
          {/* 3. Important Notice section */}
          <ScrollReveal>
            <PMUImportantNotice />
          </ScrollReveal>
          {/* 4. Why Permanent Makeup section */}
          <ScrollReveal>
            <PMUWhyInvestSection />
          </ScrollReveal>
          {/* 5. Q&A section */}
          <ScrollReveal>
            <PMUFAQSection />
          </ScrollReveal>
          {/* 6. PMU Academy section at the very end */}
          <ScrollReveal>
            <PMUAcademyCTA />
          </ScrollReveal>
        </div>
        <FooterMien />
      </div>
    </PageTransition>
  );
}