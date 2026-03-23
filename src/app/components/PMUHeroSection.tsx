import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { PrimaryButton } from './ui/PrimaryButton';

export function PMUHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
    layoutEffect: false
  });

  // Smooth zoom-out parallax effect
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden" style={{ position: 'relative' }}>
      {/* Image Background with Parallax */}
      <motion.div 
        className="absolute inset-0"
        style={{ scale }}
      >
        <img
          src="https://images.unsplash.com/photo-1653130029149-9109b115ab9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBhcnRpc3QlMjBwcm9mZXNzaW9uYWwlMjBzYWxvbnxlbnwxfHx8fDE3Njg5ODkwMjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Professional makeup artist at work"
          className="w-full h-full object-cover"
          style={{ objectFit: 'cover' }}
        />
        
        {/* Elegant Overlays */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl w-full mx-auto">
          
          {/* Left Content */}
          <div className="max-w-2xl">
            
            {/* Overline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <span 
                className="text-xs uppercase tracking-[0.3em]"
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#ffffff',
                  fontWeight: 500,
                  letterSpacing: '0.3em'
                }}
              >
                PERMANENT MAKEUP ARTISTRY
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-12"
              style={{ 
                fontFamily: "'Poppins', sans-serif", 
                fontWeight: 700,
                color: '#ffffff',
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                lineHeight: '1.1',
                letterSpacing: '-0.01em'
              }}
            >
              Effortless Beauty,<br />
              Every Morning
            </motion.h1>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <PrimaryButton href="#pmu-services">
                EXPLORE SERVICES
              </PrimaryButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}