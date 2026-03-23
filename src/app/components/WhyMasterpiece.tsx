import { motion, useTransform, useScroll } from 'motion/react';
import { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    title: 'Custom mapping',
    description: 'Tailored to your unique facial structure'
  },
  {
    title: 'Symmetry correction',
    description: 'Precision alignment for balanced beauty'
  },
  {
    title: 'Safe pigments',
    description: 'Premium, hypoallergenic formulations'
  },
  {
    title: 'Gentle technique',
    description: 'Minimal discomfort, maximum care'
  },
  {
    title: 'Detailed aftercare',
    description: 'Complete support throughout healing'
  }
];

export function WhyMasterpiece() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, layoutEffect: false });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-white" style={{ position: 'relative' }}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="text-[10px] uppercase tracking-[0.5em] mb-4" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#a39a93',
              fontWeight: 400
            }}
          >
            [ WHY CHOOSE US ]
          </p>
          <h2 
            className="text-5xl lg:text-6xl" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '0.02em'
            }}
          >
            Why Masterpiece
          </h2>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12 lg:gap-y-16 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1] 
              }}
            >
              {/* Icon */}
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1 + 0.2,
                  ease: [0.16, 1, 0.3, 1] 
                }}
              >
                <CheckCircle2 
                  className="w-8 h-8" 
                  style={{ color: '#c9a88a' }}
                  strokeWidth={1.5}
                />
              </motion.div>

              {/* Title */}
              <h3 
                className="text-2xl mb-3"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  color: '#2b2520',
                  letterSpacing: '0.01em'
                }}
              >
                {reason.title}
              </h3>

              {/* Description */}
              <p 
                className="text-base leading-relaxed"
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#6b635c',
                  fontWeight: 300
                }}
              >
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}