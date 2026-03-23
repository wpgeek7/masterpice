import { motion } from 'motion/react';
import agnieszkaImage from 'figma:asset/95c278149e0ba54ae619d8e35f765d8d1e4361a0.png';
import { SectionLabel } from './SectionLabel';

export function MeetAgnieszka() {
  return (
    <>
      {/* Section 1: My Journey - Image + Bio */}
      <section 
        className="relative py-24 lg:py-32 overflow-hidden"
        style={{ 
          backgroundColor: '#ffffff',
          position: 'relative'
        }}
      >
        
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
          
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative order-2 lg:order-1"
            >
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: '4/5' }}>
                <img
                  src={agnieszkaImage}
                  alt="Agnieszka - Founder of Masterpiece"
                  className="w-full h-full object-cover"
                  style={{ 
                    filter: 'none',
                    imageRendering: '-webkit-optimize-contrast',
                    backfaceVisibility: 'hidden',
                    transform: 'translateZ(0)'
                  }}
                />
                
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>

              {/* Decorative accent */}
              <div 
                className="absolute -bottom-8 -right-8 w-48 h-48 rounded-lg opacity-20 -z-10"
                style={{ 
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                  filter: 'blur(40px)'
                }}
              />
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 order-1 lg:order-2"
            >
              {/* Label - Left Aligned */}
              <div className="flex justify-start">
                <SectionLabel text="MEET THE FOUNDER" showRightLine={false} />
              </div>

              {/* Heading */}
              <h2 
                className="text-5xl lg:text-6xl" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  color: '#2b2520',
                  letterSpacing: '-0.02em',
                  lineHeight: '1.15'
                }}
              >
                Hello, I'm Agnieszka
              </h2>

              {/* Bio Paragraphs */}
              <div className="space-y-6">
                <p 
                  className="text-base lg:text-lg" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#6b6058',
                    lineHeight: '1.9'
                  }}
                >
                  I am the founder of Masterpiece Permanent Makeup & Aesthetics. Originally from Poland, I hold a Master's Degree in Economics, but my passion for art, beauty, and helping others feel confident in their own skin led me to pursue a career in aesthetics.
                </p>
                <p 
                  className="text-base lg:text-lg" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#6b6058',
                    lineHeight: '1.9'
                  }}
                >
                  After perfecting the art of permanent makeup over the years, I further expanded my expertise by completing esthetician school and earning my certification as a phlebotomist. These milestones deepened my understanding of skin health and aesthetics, motivating me to continually grow and learn in the field.
                </p>
                <p 
                  className="text-base lg:text-lg" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#6b6058',
                    lineHeight: '1.9'
                  }}
                >
                  To stay at the forefront of the beauty industry, I regularly attend advanced skincare conferences and training sessions in the USA and Europe. This ongoing commitment ensures I offer the latest techniques and cutting-edge treatments to my clients.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section 2: Expertise & Philosophy */}
      <section 
        className="relative py-24 lg:py-32 overflow-hidden"
        style={{ 
          backgroundColor: '#faf8f6',
          position: 'relative'
        }}
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ 
          backgroundImage: 'radial-gradient(circle, #c9a88a 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
        
        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
          
          {/* Header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel text="MY APPROACH" />
            <h2 
              className="text-5xl lg:text-6xl mb-6" 
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 600,
                color: '#2b2520',
                letterSpacing: '-0.02em',
                lineHeight: '1.2'
              }}
            >
              Expertise & Philosophy
            </h2>
          </motion.div>

          {/* Two Column Content */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 max-w-5xl mx-auto">
            
            {/* Left: Areas of Expertise */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <h3 
                className="text-2xl lg:text-3xl mb-6" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  color: '#c9a88a',
                  letterSpacing: '0.01em'
                }}
              >
                Areas of Expertise
              </h3>
              <p 
                className="text-base lg:text-lg mb-8" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 300,
                  color: '#6b6058',
                  lineHeight: '1.9',
                  textAlign: 'justify'
                }}
              >
                I specialize in permanent makeup, anti-aging treatments, laser procedures, scar revision, and advanced skincare. Helping clients improve the appearance of scars is particularly meaningful to me, as scars can impact both appearance and everyday comfort. Restoring confidence and improving quality of life through my work is a passion that brings me immense fulfillment.
              </p>
            </motion.div>

            {/* Right: My Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <h3 
                className="text-2xl lg:text-3xl mb-6" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  color: '#c9a88a',
                  letterSpacing: '0.01em'
                }}
              >
                My Philosophy
              </h3>
              <div className="space-y-6">
                <p 
                  className="text-base lg:text-lg" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#6b6058',
                    lineHeight: '1.9',
                    textAlign: 'justify'
                  }}
                >
                  Privately, I am a perfectionist, and I treat all of my clients as I would want to be treated on the other side of the chair—ensuring every treatment is done with the utmost care and attention to detail.
                </p>
                <p 
                  className="text-base lg:text-lg" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#6b6058',
                    lineHeight: '1.9',
                    textAlign: 'justify'
                  }}
                >
                  Whether it's enhancing your natural beauty or providing customized skincare solutions, my goal is to make you feel like the best version of yourself.
                </p>
              </div>
            </motion.div>

          </div>

          {/* CTA Button */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.button
              className="px-12 py-5 rounded-full"
              style={{ 
                backgroundColor: '#c9a88a',
                border: '1px solid #c9a88a',
                fontFamily: "'Montserrat', sans-serif",
                color: '#ffffff',
                fontWeight: 500,
                fontSize: '14px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                boxShadow: '0 4px 12px rgba(201, 168, 138, 0.15)'
              }}
              whileHover={{ 
                y: -8,
                boxShadow: '0 16px 40px rgba(201, 168, 138, 0.3)'
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Book Your Consultation
            </motion.button>
          </motion.div>

        </div>
      </section>
    </>
  );
}