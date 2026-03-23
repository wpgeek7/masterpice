import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const pmuTreatments = [
  {
    name: 'POWDER BROWS',
    benefits: ['Soft Finish', 'Natural Definition', 'Long Lasting', 'Makeup Effect'],
    image: 'https://images.unsplash.com/photo-1704650312191-005ab02786f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dkZXIlMjBicm93cyUyMG1pY3JvYmxhZGluZ3xlbnwxfHx8fDE3NjgyMDkwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'OMBRÉ BROWS',
    benefits: ['Gradient Shading', 'Dimensional Look', 'Fuller Appearance', 'Soft Fade'],
    image: 'https://images.unsplash.com/photo-1644903751036-adeda377f28d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbWJyZSUyMGV5ZWJyb3dzJTIwcGVybWFuZW50fGVufDF8fHx8MTc2ODIwOTAyNXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'LIP BLUSH',
    benefits: ['Enhanced Color', 'Natural Fullness', 'Soft Definition', 'Youthful Glow'],
    image: 'https://images.unsplash.com/photo-1584143257538-919201cd4750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjBibHVzaCUyMHRhdHRvb3xlbnwxfHx8fDE3NjgyMDkwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'LIP NEUTRALIZATION',
    benefits: ['Color Correction', 'Even Tone', 'Restored Pigment', 'Dark Lip Solution'],
    image: 'https://images.unsplash.com/photo-1695634504014-494a9a07eaf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjB0aW50JTIwY29zbWV0aWN8ZW58MXx8fHwxNzY4MjA5MDI2fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'PERMANENT EYELINER',
    benefits: ['Lash Enhancement', 'Subtle Definition', 'Time Saving', 'Natural Look'],
    image: 'https://images.unsplash.com/photo-1521146764736-56c929d59c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVsaW5lciUyMHBlcm1hbmVudCUyMG1ha2V1cHxlbnwxfHx8fDE3NjgyMDkwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function PMUTreatmentsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="text-[10px] uppercase tracking-[0.5em] mb-6" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#a39a93',
              fontWeight: 400
            }}
          >
            [ SERVICE ]
          </p>
          <h2 
            className="text-5xl lg:text-7xl" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '0.01em'
            }}
          >
            OUR TREATMENTS
          </h2>
        </motion.div>

        {/* Treatments List */}
        <div className="relative max-w-[1000px] mx-auto">
          
          <div className="space-y-6">
            {pmuTreatments.map((treatment, index) => (
              <motion.div
                key={treatment.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <motion.div
                  className="flex items-center gap-6 lg:gap-8 py-8 border-b"
                  style={{ borderColor: 'rgba(201, 168, 138, 0.3)' }}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Treatment Name */}
                  <div className="flex-1">
                    <h3 
                      className="text-3xl lg:text-4xl tracking-wide mb-4 group-hover:text-[#c9a88a] transition-colors duration-300" 
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '0.02em'
                      }}
                    >
                      {treatment.name}
                    </h3>

                    {/* Benefit Pills */}
                    <div className="flex flex-wrap gap-3">
                      {treatment.benefits.map((benefit, idx) => (
                        <motion.div
                          key={idx}
                          className="px-5 py-2.5 rounded-full shadow-sm"
                          style={{
                            backgroundColor: '#f5f2ef',
                            fontFamily: "'Montserrat', sans-serif",
                            fontSize: '13px',
                            fontWeight: 400,
                            color: '#6b6058',
                            letterSpacing: '0.02em'
                          }}
                          whileHover={{
                            backgroundColor: '#e8e3dd',
                            scale: 1.02,
                            boxShadow: '0 2px 8px rgba(169, 129, 75, 0.15)'
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {benefit}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  <motion.div
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#f5f2ef' }}
                    whileHover={{
                      backgroundColor: '#c9a88a',
                      rotate: 45,
                      scale: 1.1
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ArrowUpRight 
                      className="w-5 h-5 group-hover:text-white transition-colors duration-300" 
                      style={{ color: '#a39a93' }}
                      strokeWidth={2}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>

      {/* Floating Hover Image - Follows Cursor */}
      {hoveredIndex !== null && (
        <motion.div
          className="fixed pointer-events-none z-50"
          style={{
            left: x,
            top: y,
            x: '-50%',
            y: '-50%'
          }}
          initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 7 }}
          exit={{ opacity: 0, scale: 0.85, rotate: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div 
            className="w-[180px] h-[240px] rounded-xl overflow-hidden"
            style={{
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.25)'
            }}
          >
            <img
              src={pmuTreatments[hoveredIndex].image}
              alt={pmuTreatments[hoveredIndex].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </motion.div>
      )}

    </section>
  );
}