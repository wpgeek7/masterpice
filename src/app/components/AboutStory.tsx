import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SectionLabel } from './SectionLabel';

export function AboutStory() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Centered Content */}
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Label */}
          <SectionLabel text="OUR PHILOSOPHY" />

          {/* Heading */}
          <h2 
            className="text-5xl lg:text-7xl mb-10" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '0.01em',
              lineHeight: '1.15'
            }}
          >
            Precision & Elegance{' '}
            <span style={{ 
              background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Defined
            </span>
          </h2>

          {/* Body Text */}
          <div className="mb-12">
            <p 
              className="text-lg lg:text-xl" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 300,
                color: '#6b6058',
                lineHeight: '1.9'
              }}
            >
              Led by Agnieszka, a licensed esthetician and certified permanent makeup artist, Masterpiece delivers precision artistry and elegant results that elevate your natural beauty.
            </p>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-16 h-px" style={{ backgroundColor: '#c9a88a' }} />
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#c9a88a' }} />
            <div className="w-16 h-px" style={{ backgroundColor: '#c9a88a' }} />
          </div>

          {/* Closing Statement */}
          <p 
            className="text-2xl lg:text-3xl italic mb-10" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: '#3d3530',
              lineHeight: '1.6'
            }}
          >
            "You deserve nothing less than exceptional care."
          </p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/about">
              <motion.button
                whileHover={{ 
                  y: -8
                }}
                whileTap={{ scale: 0.98 }}
                transition={{
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="px-10 py-4 text-sm tracking-[0.15em] uppercase font-medium rounded-full"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  backgroundColor: '#c9a88a',
                  color: '#ffffff',
                  border: '1px solid #c9a88a',
                  cursor: 'pointer',
                  letterSpacing: '0.15em',
                  boxShadow: '0 4px 12px rgba(201, 168, 138, 0.15)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 16px 40px rgba(201, 168, 138, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(201, 168, 138, 0.15)';
                }}
              >
                More About Me
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}