import { motion } from 'motion/react';
import { useRef } from 'react';

const features = [
  {
    position: 'left-1',
    label: 'Custom Mapping',
    image: 'https://images.unsplash.com/photo-1502043150060-b01aa3030556?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwbWFwcGluZyUyMHBlbmNpbCUyMG1lYXN1cmluZ3xlbnwxfHx8fDE3Njc4NzM4NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    labelPosition: 'above'
  },
  {
    position: 'left-2',
    label: 'Symmetry Correction',
    image: 'https://images.unsplash.com/photo-1615848266524-c1e03af5f4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmZWN0JTIwZXllYnJvd3MlMjBzeW1tZXRyeSUyMGZhY2V8ZW58MXx8fHwxNzY3ODczODU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    labelPosition: 'above'
  },
  {
    position: 'center',
    label: 'Natural & Safe Results',
    image: 'https://images.unsplash.com/photo-1638726225350-862b392257d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwZXllYnJvd3MlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc2Nzg3Mzg2MHww&ixlib=rb-4.1.0&q=80&w=1080',
    labelPosition: 'below'
  },
  {
    position: 'right-1',
    label: 'Gentle Technique',
    image: 'https://images.unsplash.com/photo-1761276297688-bc67f27c2577?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjBtYWNoaW5lJTIwZ2xvdmVzJTIwaGFuZHM8ZW58MXx8fHwxNzY3ODczODYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    labelPosition: 'above'
  },
  {
    position: 'right-2',
    label: 'Detailed Aftercare',
    image: 'https://images.unsplash.com/photo-1630398777649-cdfc7c5e8a24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGFmdGVyY2FyZSUyMHByb2R1Y3RzJTIwZmxhdGxheXxlbnwxfHx8fDE3Njc4NzM4NjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    labelPosition: 'above'
  }
];

// SVG Sparkle Pattern Component
const SparklePattern = () => (
  <svg 
    className="absolute inset-0 w-full h-full pointer-events-none" 
    style={{ opacity: 0.05 }}
  >
    <defs>
      <pattern id="sparkle-pattern-why" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
        <circle cx="30" cy="40" r="1.5" fill="#c9a88a" opacity="0.4" />
        <circle cx="150" cy="80" r="1" fill="#d4af7a" opacity="0.3" />
        <circle cx="90" cy="150" r="1.2" fill="#c9a88a" opacity="0.35" />
        <circle cx="180" cy="30" r="0.8" fill="#d4af7a" opacity="0.25" />
        <path d="M60 100 L61 102 L63 102 L61.5 103.5 L62 105.5 L60 104 L58 105.5 L58.5 103.5 L57 102 L59 102 Z" fill="#c9a88a" opacity="0.3" />
        <path d="M120 160 L121 162 L123 162 L121.5 163.5 L122 165.5 L120 164 L118 165.5 L118.5 163.5 L117 162 L119 162 Z" fill="#d4af7a" opacity="0.25" />
        <path d="M170 120 L171 122 L173 122 L171.5 123.5 L172 125.5 L170 124 L168 125.5 L168.5 123.5 L167 122 L169 122 Z" fill="#c9a88a" opacity="0.28" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#sparkle-pattern-why)" />
  </svg>
);

export function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ 
        backgroundColor: '#ffffff',
        position: 'relative'
      }}
    >
      {/* Background Sparkle Pattern */}
      <SparklePattern />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="uppercase mb-4" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '10px',
              color: '#9b8f85',
              fontWeight: 400,
              letterSpacing: '0.35em'
            }}
          >
            [ WHY CHOOSE US ]
          </p>
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontSize: 'clamp(32px, 8vw, 56px)',
              fontWeight: 600,
              color: '#3d3530',
              letterSpacing: '0.01em'
            }}
          >
            Precision meets passion in treatment
          </h2>
          <p 
            className="text-base lg:text-lg max-w-3xl mx-auto" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              color: '#6b6058',
              lineHeight: '1.8'
            }}
          >
            Artistry, expertise, and personalized care define our commitment to you.<br />
            Every service is crafted with meticulous attention to detail.
          </p>
        </motion.div>

        {/* Desktop 3-Column Layout */}
        <div className="hidden lg:flex items-start justify-center" style={{ gap: '32px' }}>
          
          {/* LEFT COLUMN - 2 images stacked */}
          <div className="flex flex-col" style={{ width: '240px', gap: '32px' }}>
            
            {/* Image 1: Custom Mapping */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-3" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '12px',
                  color: '#9b8f85',
                  fontWeight: 500,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[0].label} ]
              </p>
              <motion.div
                className="relative overflow-hidden group cursor-pointer"
                style={{ 
                  width: '240px',
                  height: '240px',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.img
                  src={features[0].image}
                  alt={features[0].label}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            </motion.div>

            {/* Image 2: Symmetry Correction */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-3" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '12px',
                  color: '#9b8f85',
                  fontWeight: 500,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[1].label} ]
              </p>
              <motion.div
                className="relative overflow-hidden group cursor-pointer"
                style={{ 
                  width: '240px',
                  height: '240px',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.img
                  src={features[1].image}
                  alt={features[1].label}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            </motion.div>
            
          </div>

          {/* CENTER COLUMN - 1 large hero image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="relative overflow-hidden group cursor-pointer"
              style={{ 
                width: '440px',
                height: '540px',
                borderRadius: '4px',
                boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)'
              }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.img
                src={features[2].image}
                alt={features[2].label}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.div>
            <p 
              className="uppercase text-center mt-3" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '12px',
                color: '#9b8f85',
                fontWeight: 500,
                letterSpacing: '0.18em'
              }}
            >
              [ {features[2].label} ]
            </p>
          </motion.div>

          {/* RIGHT COLUMN - 2 images stacked */}
          <div className="flex flex-col" style={{ width: '240px', gap: '32px' }}>
            
            {/* Image 4: Gentle Technique */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-3" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '12px',
                  color: '#9b8f85',
                  fontWeight: 500,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[3].label} ]
              </p>
              <motion.div
                className="relative overflow-hidden group cursor-pointer"
                style={{ 
                  width: '240px',
                  height: '240px',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.img
                  src={features[3].image}
                  alt={features[3].label}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            </motion.div>

            {/* Image 5: Detailed Aftercare */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-3" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '12px',
                  color: '#9b8f85',
                  fontWeight: 500,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[4].label} ]
              </p>
              <motion.div
                className="relative overflow-hidden group cursor-pointer"
                style={{ 
                  width: '240px',
                  height: '240px',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.img
                  src={features[4].image}
                  alt={features[4].label}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            </motion.div>
            
          </div>

        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden space-y-10">
          
          {/* Top Row - Custom Mapping & Symmetry Correction */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-2 text-center" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '9px',
                  color: '#9b8f85',
                  fontWeight: 400,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[0].label} ]
              </p>
              <div 
                className="relative overflow-hidden"
                style={{ 
                  aspectRatio: '1',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
              >
                <img
                  src={features[0].image}
                  alt={features[0].label}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-2 text-center" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '9px',
                  color: '#9b8f85',
                  fontWeight: 400,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[1].label} ]
              </p>
              <div 
                className="relative overflow-hidden"
                style={{ 
                  aspectRatio: '1',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
              >
                <img
                  src={features[1].image}
                  alt={features[1].label}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Center Image - Natural & Safe Results */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div 
              className="relative overflow-hidden mx-auto"
              style={{ 
                maxWidth: '440px',
                aspectRatio: '440/540',
                borderRadius: '4px',
                boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)'
              }}
            >
              <img
                src={features[2].image}
                alt={features[2].label}
                className="w-full h-full object-cover"
              />
            </div>
            <p 
              className="uppercase text-center mt-3" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '10px',
                color: '#9b8f85',
                fontWeight: 400,
                letterSpacing: '0.18em'
              }}
            >
              [ {features[2].label} ]
            </p>
          </motion.div>

          {/* Bottom Row - Gentle Technique & Detailed Aftercare */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-2 text-center" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '9px',
                  color: '#9b8f85',
                  fontWeight: 400,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[3].label} ]
              </p>
              <div 
                className="relative overflow-hidden"
                style={{ 
                  aspectRatio: '1',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
              >
                <img
                  src={features[3].image}
                  alt={features[3].label}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p 
                className="uppercase mb-2 text-center" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '9px',
                  color: '#9b8f85',
                  fontWeight: 400,
                  letterSpacing: '0.18em'
                }}
              >
                [ {features[4].label} ]
              </p>
              <div 
                className="relative overflow-hidden"
                style={{ 
                  aspectRatio: '1',
                  borderRadius: '4px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)'
                }}
              >
                <img
                  src={features[4].image}
                  alt={features[4].label}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}