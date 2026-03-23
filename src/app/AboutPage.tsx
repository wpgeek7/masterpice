import { PageTransition } from './components/PageTransition';
import { MainHeader } from './components/MainHeader';
import { MeetAgnieszka } from './components/MeetAgnieszka';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ScrollReveal } from './components/ScrollReveal';
import { FooterMien } from './components/FooterMien';
import { motion } from 'motion/react';
import { useEffect } from 'react';

export default function AboutPage() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <PageTransition>
      <div className="relative min-h-screen bg-white" style={{ position: 'relative' }}>
        <MainHeader />
        
        {/* Page Hero Header - Matching PMU School & Blog Style */}
        <div className="relative pt-32 pb-32 px-6 lg:px-12" style={{ backgroundColor: '#faf8f6', position: 'relative' }}>
          <div className="max-w-[1440px] mx-auto text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="text-[10px] uppercase tracking-[0.5em] mb-6" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#a39a93',
                  fontWeight: 400
                }}
              >
                [ ABOUT MASTERPIECE ]
              </p>
              <h1 
                className="text-5xl sm:text-6xl lg:text-7xl mb-6 px-4" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif", 
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '0.02em',
                  wordBreak: 'keep-all',
                  overflowWrap: 'normal',
                  lineHeight: '1.3',
                  paddingTop: '0.15em',
                  paddingBottom: '0.15em',
                  display: 'inline-block'
                }}
              >
                Meet Agnieszka
              </h1>
              <p 
                className="text-lg lg:text-xl max-w-2xl mx-auto" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#666',
                  lineHeight: '1.8'
                }}
              >
                Founder of Masterpiece Permanent Makeup & Aesthetics
              </p>
            </motion.div>
          </div>
        </div>

        <div className="relative" style={{ position: 'relative' }}>
          <MeetAgnieszka />
          <ScrollReveal>
            <TestimonialsSection backgroundColor="#ffffff" />
          </ScrollReveal>
        </div>
        <FooterMien />
      </div>
    </PageTransition>
  );
}