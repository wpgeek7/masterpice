import { PageTransition } from './components/PageTransition';
import { MainHeader } from './components/MainHeader';
import { PMUTreatmentsSection } from './components/PMUTreatmentsSection';
import { PMUTrainingProcess } from './components/PMUTrainingProcess';
import { WhyChoosePMUTraining } from './components/WhyChoosePMUTraining';
import { PMUCurriculumSection } from './components/PMUCurriculumSection';
import { PMUSchoolCTA } from './components/PMUSchoolCTA';
import { ScrollReveal } from './components/ScrollReveal';
import { FooterMien } from './components/FooterMien';
import { motion } from 'motion/react';

export default function PMUSchoolPage() {
  return (
    <PageTransition>
      <div className="relative min-h-screen bg-white" style={{ position: 'relative' }}>
        <MainHeader />
        
        {/* Page Hero Header */}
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
                [ PMU SCHOOL ]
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
                Enhance Your Natural Beauty
              </h1>
              <p 
                className="text-lg lg:text-xl max-w-2xl mx-auto" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#666',
                  lineHeight: '1.8'
                }}
              >
                Wake up beautiful every day with expertly crafted permanent makeup treatments.
              </p>
            </motion.div>
          </div>
        </div>

        {/* PMU Treatments Section - NEW LUXURY DESIGN */}
        <ScrollReveal>
          <PMUTreatmentsSection />
        </ScrollReveal>

        {/* Training Process Section */}
        <ScrollReveal>
          <PMUTrainingProcess />
        </ScrollReveal>

        {/* Call to Action Section - Full Width */}
        <ScrollReveal>
          <PMUSchoolCTA />
        </ScrollReveal>

        {/* Why Choose Us for Training */}
        <ScrollReveal>
          <WhyChoosePMUTraining />
        </ScrollReveal>

        {/* Curriculum Section */}
        <ScrollReveal>
          <PMUCurriculumSection />
        </ScrollReveal>
        
        <FooterMien />
      </div>
    </PageTransition>
  );
}