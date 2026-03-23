import { PageTransition } from './components/PageTransition';
import { MainHeader } from './components/MainHeader';
import { BlogSection } from './components/BlogSection';
import { ScrollReveal } from './components/ScrollReveal';
import { FooterMien } from './components/FooterMien';
import { motion } from 'motion/react';

export default function BlogPage() {
  return (
    <PageTransition>
      <div className="relative min-h-screen bg-white" style={{ position: 'relative' }}>
        <MainHeader />
        
        {/* Page Hero Header - Matching PMU School Style */}
        <div className="relative pt-32 pb-32 px-6 lg:px-12" style={{ backgroundColor: '#faf8f6', position: 'relative' }}>
          <div className="max-w-[1440px] mx-auto text-center">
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
                [ BEAUTY INSIGHTS ]
              </p>
              <h1 
                className="text-6xl lg:text-7xl mb-6" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif", 
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '0.02em'
                }}
              >
                Expert Tips & Beauty Wisdom
              </h1>
              <p 
                className="text-lg lg:text-xl max-w-2xl mx-auto" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#666',
                  lineHeight: '1.8'
                }}
              >
                Professional insights, treatment guides, and skincare advice to empower your beauty journey.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="relative" style={{ position: 'relative' }}>
          <ScrollReveal>
            <BlogSection backgroundColor="#ffffff" />
          </ScrollReveal>
        </div>
        <FooterMien />
      </div>
    </PageTransition>
  );
}