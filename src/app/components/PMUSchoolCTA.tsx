import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function PMUSchoolCTA() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      
      {/* Full Width CTA Container */}
      <motion.div
        className="relative py-24 lg:py-32"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Background - Pure White */}
        <div 
          className="absolute inset-0"
          style={{
            background: '#ffffff'
          }}
        />

        {/* Content */}
        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-5xl mx-auto">
            
            {/* Main Heading */}
            <motion.h2 
              className="text-5xl lg:text-7xl mb-8"
              style={{ 
                fontFamily: "'Cormorant Garamond', serif", 
                fontWeight: 600,
                color: '#2b2520',
                letterSpacing: '0.01em',
                lineHeight: '1.2'
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Ready to Transform Lives<br />
              <span style={{ 
                background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Through the Art of PMU?
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p 
              className="text-lg lg:text-xl mb-12"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 300,
                color: '#6b6058',
                lineHeight: '1.8'
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              Join our comprehensive training program and start your journey<br />
              to becoming a certified permanent makeup artist.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-5 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Primary CTA */}
              <motion.button
                className="group px-12 py-5 rounded-full flex items-center gap-3"
                style={{ 
                  backgroundColor: '#c9a88a',
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  letterSpacing: '0.08em',
                  color: '#fff',
                  textTransform: 'uppercase'
                }}
                whileHover={{ 
                  backgroundColor: '#A9814B',
                  y: -4,
                  boxShadow: '0 12px 32px rgba(201, 168, 138, 0.4)'
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                Enroll in Training Program
                <motion.div
                  className="flex items-center"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ 
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </motion.button>

              {/* Secondary CTA */}
              <motion.button
                className="px-12 py-5 rounded-full"
                style={{ 
                  backgroundColor: '#c9a88a',
                  border: '1px solid #c9a88a',
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  letterSpacing: '0.08em',
                  color: '#ffffff',
                  textTransform: 'uppercase',
                  boxShadow: '0 4px 12px rgba(201, 168, 138, 0.15)'
                }}
                whileHover={{ 
                  y: -8,
                  boxShadow: '0 16px 40px rgba(201, 168, 138, 0.3)'
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                Download Curriculum
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="mt-16 pt-12 border-t border-opacity-20"
              style={{ borderColor: '#c9a88a' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <p 
                    className="text-3xl lg:text-4xl mb-2"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      color: '#c9a88a'
                    }}
                  >
                    500+
                  </p>
                  <p 
                    className="text-xs uppercase tracking-wider"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b6058',
                      fontWeight: 400
                    }}
                  >
                    Graduates
                  </p>
                </div>
                
                <div className="text-center">
                  <p 
                    className="text-3xl lg:text-4xl mb-2"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      color: '#c9a88a'
                    }}
                  >
                    98%
                  </p>
                  <p 
                    className="text-xs uppercase tracking-wider"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b6058',
                      fontWeight: 400
                    }}
                  >
                    Success Rate
                  </p>
                </div>
                
                <div className="text-center">
                  <p 
                    className="text-3xl lg:text-4xl mb-2"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      color: '#c9a88a'
                    }}
                  >
                    15+
                  </p>
                  <p 
                    className="text-xs uppercase tracking-wider"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b6058',
                      fontWeight: 400
                    }}
                  >
                    Years Teaching
                  </p>
                </div>
                
                <div className="text-center">
                  <p 
                    className="text-3xl lg:text-4xl mb-2"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      color: '#c9a88a'
                    }}
                  >
                    12
                  </p>
                  <p 
                    className="text-xs uppercase tracking-wider"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b6058',
                      fontWeight: 400
                    }}
                  >
                    Week Program
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}