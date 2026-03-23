import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SectionLabel } from './SectionLabel';

const pmuTreatments = [
  {
    name: 'POWDER BROWS',
    features: ['Soft Finish', 'Natural Definition', 'Long Lasting', 'Makeup Effect'],
    image: 'https://images.unsplash.com/photo-1704650312191-005ab02786f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dkZXIlMjBicm93cyUyMG1pY3JvYmxhZGluZ3xlbnwxfHx8fDE3NjgyMDkwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'OMBRÉ BROWS',
    features: ['Gradient Shading', 'Dimensional Look', 'Fuller Appearance', 'Soft Fade'],
    image: 'https://images.unsplash.com/photo-1644903751036-adeda377f28d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbWJyZSUyMGV5ZWJyb3dzJTIwcGVybWFuZW50fGVufDF8fHx8MTc2ODIwOTAyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'LIP BLUSH',
    features: ['Enhanced Color', 'Natural Fullness', 'Soft Definition', 'Youthful Glow'],
    image: 'https://images.unsplash.com/photo-1584143257538-919201cd4750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjBibHVzaCUyMHRhdHRvb3xlbnwxfHx8fDE3NjgyMDkwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'LIP NEUTRALIZATION',
    features: ['Color Correction', 'Even Tone', 'Restored Pigment', 'Dark Lip Solution'],
    image: 'https://images.unsplash.com/photo-1695634504014-494a9a07eaf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjB0aW50JTIwY29zbWV0aWN8ZW58MXx8fHwxNzY4MjA5MDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    name: 'PERMANENT EYELINER',
    features: ['Lash Enhancement', 'Subtle Definition', 'Time Saving', 'Natural Look'],
    image: 'https://images.unsplash.com/photo-1521146764736-56c929d59c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVsaW5lciUyMHBlcm1hbmVudCUyMG1ha2V1cHxlbnwxfHx8fDE3NjgyMDkwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function PMUServicesList() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionLabel text="OUR EXPERTISE" />
          
          <h2 
            className="text-5xl lg:text-6xl mb-6" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '-0.02em'
            }}
          >
            Signature PMU Treatments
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
            Discover our range of permanent makeup services, each designed with precision and artistry to enhance your natural beauty.
          </p>
        </motion.div>

        {/* Desktop: Side by Side Layout */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12 lg:items-start">
          
          {/* Left: Services List */}
          <div className="space-y-6">
            {pmuTreatments.map((treatment, index) => (
              <motion.div
                key={treatment.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="group cursor-pointer"
              >
                <motion.div
                  className="relative bg-white rounded-2xl p-6 lg:p-8 shadow-sm overflow-hidden"
                  animate={{
                    y: hoveredIndex === index ? -4 : 0,
                    boxShadow: hoveredIndex === index 
                      ? '0 20px 60px rgba(169, 129, 75, 0.15)' 
                      : '0 1px 3px rgba(0, 0, 0, 0.1)'
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Background gradient on hover */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(135deg, rgba(212, 175, 122, 0.03) 0%, rgba(201, 168, 138, 0.05) 100%)'
                    }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0
                    }}
                    transition={{ duration: 0.4 }}
                  />

                  <div className="relative flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
                    
                    {/* Service Name */}
                    <div className="lg:w-56 flex-shrink-0">
                      <h3 
                        className="text-2xl lg:text-3xl tracking-wide"
                        style={{ 
                          fontFamily: "'Cormorant Garamond', serif",
                          fontWeight: 600,
                          color: '#2b2520',
                          letterSpacing: '0.02em'
                        }}
                      >
                        {treatment.name}
                      </h3>
                    </div>

                    {/* Features */}
                    <div className="flex-1 flex flex-wrap items-center gap-3">
                      {treatment.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          className="px-5 py-2.5 rounded-full"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            fontSize: '13px',
                            fontWeight: 400,
                            color: '#5a534d',
                            letterSpacing: '0.02em'
                          }}
                          animate={{
                            backgroundColor: hoveredIndex === index ? '#d4ccc3' : '#e8e3dd',
                            scale: hoveredIndex === index ? 1.02 : 1
                          }}
                          transition={{ 
                            duration: 0.3, 
                            delay: idx * 0.05,
                            ease: [0.16, 1, 0.3, 1]
                          }}
                        >
                          {feature}
                        </motion.div>
                      ))}
                    </div>

                    {/* Arrow Icon */}
                    <motion.div
                      className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                      animate={{
                        backgroundColor: hoveredIndex === index ? '#c9a88a' : '#f5f2ef',
                        rotate: hoveredIndex === index ? 45 : 0
                      }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ArrowUpRight 
                        className="w-5 h-5" 
                        style={{ color: hoveredIndex === index ? '#ffffff' : '#a39a93' }}
                        strokeWidth={2}
                      />
                    </motion.div>

                  </div>

                  {/* Bottom accent line */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
                    style={{ 
                      background: 'linear-gradient(90deg, #d4af7a, #c9a88a, #A9814B)'
                    }}
                    animate={{
                      scaleX: hoveredIndex === index ? 1 : 0
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Right: Sticky Image Display */}
          <div className="sticky top-32 h-[600px]">
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white shadow-lg">
              {hoveredIndex !== null ? (
                <motion.img
                  key={hoveredIndex}
                  src={pmuTreatments[hoveredIndex].image}
                  alt={pmuTreatments[hoveredIndex].name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              ) : (
                <motion.div
                  className="w-full h-full flex items-center justify-center"
                  style={{ backgroundColor: '#faf8f6' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '24px',
                      color: '#a39a93',
                      fontWeight: 300,
                      letterSpacing: '0.05em'
                    }}
                  >
                    Hover to preview
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile: Stacked Layout */}
        <div className="lg:hidden space-y-6">
          {pmuTreatments.map((treatment, index) => (
            <motion.div
              key={treatment.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover="hover"
              className="group cursor-pointer"
            >
              <motion.div
                className="relative bg-white rounded-2xl p-6 lg:p-8 shadow-sm overflow-hidden"
                variants={{
                  hover: {
                    y: -4,
                    boxShadow: '0 20px 60px rgba(169, 129, 75, 0.15)'
                  }
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Background gradient on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(212, 175, 122, 0.03) 0%, rgba(201, 168, 138, 0.05) 100%)'
                  }}
                  variants={{
                    hover: { opacity: 1 }
                  }}
                  transition={{ duration: 0.4 }}
                />

                <div className="relative flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
                  
                  {/* Service Name */}
                  <div className="lg:w-72 flex-shrink-0">
                    <h3 
                      className="text-2xl lg:text-3xl tracking-wide"
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '0.02em'
                      }}
                    >
                      {treatment.name}
                    </h3>
                  </div>

                  {/* Features */}
                  <div className="flex-1 flex flex-wrap items-center gap-3">
                    {treatment.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        className="px-5 py-2.5 rounded-full"
                        style={{ 
                          backgroundColor: '#e8e3dd',
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: '13px',
                          fontWeight: 400,
                          color: '#5a534d',
                          letterSpacing: '0.02em'
                        }}
                        initial={{ opacity: 0.9 }}
                        variants={{
                          hover: {
                            backgroundColor: '#d4ccc3',
                            scale: 1.02
                          }
                        }}
                        transition={{ 
                          duration: 0.3, 
                          delay: idx * 0.05,
                          ease: [0.16, 1, 0.3, 1]
                        }}
                      >
                        {feature}
                      </motion.div>
                    ))}
                  </div>

                  {/* Arrow Icon */}
                  <motion.div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#f5f2ef' }}
                    variants={{
                      hover: {
                        backgroundColor: '#c9a88a',
                        rotate: 45
                      }
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <motion.div
                      variants={{
                        hover: {
                          color: '#ffffff'
                        }
                      }}
                    >
                      <ArrowUpRight 
                        className="w-5 h-5" 
                        style={{ color: '#a39a93' }}
                        strokeWidth={2}
                      />
                    </motion.div>
                  </motion.div>

                </div>

                {/* Bottom accent line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
                  style={{ 
                    background: 'linear-gradient(90deg, #d4af7a, #c9a88a, #A9814B)',
                    scaleX: 0
                  }}
                  variants={{
                    hover: { scaleX: 1 }
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}