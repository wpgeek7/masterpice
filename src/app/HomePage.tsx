import { PageTransition } from './components/PageTransition';
import { MainHeader } from './components/MainHeader';
import { WelcomeHero } from './components/WelcomeHero';
import { ScrollReveal } from './components/ScrollReveal';
import { AboutStory } from './components/AboutStory';
import { ServicesSection } from './components/ServicesSection';
// Commented out - keeping for future use:
// import { BeforeAfter } from './components/BeforeAfter';
// import { MeetAgnieszka } from './components/MeetAgnieszka';
// import { BlogSection } from './components/BlogSection';
// import { WhyChoosePMUTraining } from './components/WhyChoosePMUTraining';
// import { WhyChooseUs } from './components/WhyChooseUs';
import { GalleryShowcase } from './components/GalleryShowcase';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { FooterMien } from './components/FooterMien';

export function HomePage() {
  return (
    <PageTransition>
      <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      <MainHeader />
      
      <WelcomeHero />
      
      <ScrollReveal>
        <AboutStory />
      </ScrollReveal>

      <ScrollReveal>
        <ServicesSection />
      </ScrollReveal>

      {/* Removed sections - component files kept for future use:
      <ScrollReveal>
        <BeforeAfter />
      </ScrollReveal>

      <ScrollReveal>
        <MeetAgnieszka />
      </ScrollReveal>
      */}

      {/* Removed sections - component files kept for future use:
      <ScrollReveal>
        <WhyChooseUs />
      </ScrollReveal>

      <ScrollReveal>
        <WhyChoosePMUTraining />
      </ScrollReveal>
      */}

      <ScrollReveal>
        <TestimonialsSection backgroundColor="#ffffff" />
      </ScrollReveal>

      <ScrollReveal>
        <GalleryShowcase />
      </ScrollReveal>

      {/* Removed sections - component files kept for future use:
      <ScrollReveal>
        <BlogSection limit={3} />
      </ScrollReveal>
      */}

      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>

      <FooterMien />
      </div>
    </PageTransition>
  );
}

export default HomePage;