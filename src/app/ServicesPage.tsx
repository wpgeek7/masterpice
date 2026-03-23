import { PageTransition } from './components/PageTransition';
import { MainHeader } from './components/MainHeader';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfter } from './components/BeforeAfter';
import { HealingAftercare } from './components/HealingAftercare';
import { GalleryShowcase } from './components/GalleryShowcase';
import { FAQShort } from './components/FAQShort';
import { ScrollReveal } from './components/ScrollReveal';
import { FooterMien } from './components/FooterMien';

export default function ServicesPage() {
  return (
    <PageTransition>
      <div className="relative min-h-screen bg-white" style={{ position: 'relative' }}>
        <MainHeader />
        <div className="relative pt-24" style={{ position: 'relative' }}>
          <ScrollReveal>
            <ServicesSection />
          </ScrollReveal>
          <ScrollReveal>
            <BeforeAfter />
          </ScrollReveal>
          <ScrollReveal>
            <HealingAftercare />
          </ScrollReveal>
          <ScrollReveal>
            <GalleryShowcase />
          </ScrollReveal>
          <ScrollReveal>
            <FAQShort />
          </ScrollReveal>
        </div>
        <FooterMien />
      </div>
    </PageTransition>
  );
}