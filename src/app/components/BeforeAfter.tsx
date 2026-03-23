import { motion, useScroll } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

const treatments = [
  {
    id: 0,
    name: 'Permanent Makeup',
    subheading: 'Wake up beautiful with enhanced features',
    beforeImage: 'https://images.unsplash.com/photo-1654403868650-b67027f3627f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJtYW5lbnQlMjBtYWtldXAlMjBiZWZvcmV8ZW58MXx8fHwxNzY4MDQyMzk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    afterImage: 'https://images.unsplash.com/photo-1645017324561-5de0e0739ec9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJtYW5lbnQlMjBtYWtldXAlMjBhZnRlcnxlbnwxfHx8fDE3NjgwNDIzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 1,
    name: 'Tattoo Removal',
    subheading: 'Safe and effective transformation',
    beforeImage: 'https://images.unsplash.com/photo-1707395293453-26231b245d51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjByZW1vdmFsJTIwYmVmb3JlfGVufDF8fHx8MTc2ODA0MjM5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    afterImage: 'https://images.unsplash.com/photo-1586005660198-47ec569c25ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjByZW1vdmFsJTIwYWZ0ZXJ8ZW58MXx8fHwxNzY4MDQyNDAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 2,
    name: 'Scar & Stretch Mark Reduction',
    subheading: 'Smoother, more confident skin',
    beforeImage: 'https://images.unsplash.com/photo-1618382521247-fef16f6c6b18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FyJTIwc2tpbiUyMGJlZm9yZXxlbnwxfHx8fDE3NjgwNDI0MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    afterImage: 'https://images.unsplash.com/photo-1751821195194-0bbc1caab446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGglMjBza2luJTIwYWZ0ZXJ8ZW58MXx8fHwxNzY4MDQyNDAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 3,
    name: 'Kobido Facial Lifting Massage',
    subheading: 'Authentic Japanese Lifting Technique',
    beforeImage: 'https://images.unsplash.com/photo-1759851684737-ac237a14bfbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ2luZyUyMHNraW4lMjB3cmlua2xlc3xlbnwxfHx8fDE3NjgwNDI0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    afterImage: 'https://images.unsplash.com/photo-1722350766824-f8520e9676ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBtYXNzYWdlJTIwYWZ0ZXJ8ZW58MXx8fHwxNjgwNDI0MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 4,
    name: 'Lash Lift & Brow Lamination',
    subheading: 'Effortless enhancement, lasting results',
    beforeImage: 'https://images.unsplash.com/photo-1701885881102-de58a9e6e0a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwbGFzaGVzJTIwYmVmb3JlfGVufDF8fHx8MTc2ODA0MjQwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    afterImage: 'https://images.unsplash.com/photo-1742627942419-9d1566312789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2x1bWUlMjBsYXNoZXMlMjBleWVzfGVufDF8fHx8MTc2ODA0MjQwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 5,
    name: 'Anti-aging Facials',
    subheading: 'Youthful radiance revealed',
    beforeImage: 'https://images.unsplash.com/photo-1758605456893-f4938d525855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpYW50JTIwc2tpbiUyMHRleHR1cmV8ZW58MXx8fHwxNjgwNDI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    afterImage: 'https://images.unsplash.com/photo-1629380150561-5fe77dab7fc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG93aW5nJTIwc2tpbiUyMGZhY2lhbHxlbnwxfHx8fDE3NjgwNDI0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionHeight, setSectionHeight] = useState(7200);

  // Desktop: Scroll-based progression through treatments
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
    layoutEffect: false
  });

  // Update active index based on scroll progress (desktop only)
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      // Ensure each treatment gets equal scroll time and last one shows fully
      // Map 0-1 progress to 0-5.999 to ensure index 5 is reached before section unpins
      const rawIndex = latest * (treatments.length);
      const index = Math.min(
        Math.floor(rawIndex),
        treatments.length - 1
      );
      setActiveIndex(index);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <>
      {/* DESKTOP VERSION - Scroll-based */}
      <section 
        ref={containerRef}
        className="hidden lg:block py-20 relative"
        style={{ height: `${sectionHeight}px`, backgroundColor: '#ffffff', position: 'relative' }}
      >
        {/* Sticky container that stays fixed while scrolling */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden py-24 lg:py-32">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">
            
            {/* Header */}
            <motion.div
              className="text-center mb-16"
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
                [ TRANSFORMATIONS ]
              </p>
              <h2 
                className="text-5xl lg:text-6xl mb-4" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif", 
                  fontWeight: 600,
                  color: '#2b2520',
                  letterSpacing: '0.02em'
                }}
              >
                Witness the artistry of transformation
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
                Every treatment tells a story of precision, care, and lasting transformation.<br />
                Discover the remarkable difference our expertise makes.
              </p>
            </motion.div>

            {/* Main Image Container */}
            <div className="relative w-full max-w-6xl mx-auto mb-12 lg:mb-16">
              {/* Image frame - Split Before/After */}
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/7', backgroundColor: '#e8dfd4', borderRadius: '8px' }}>
                
                {/* BEFORE Image (Left Half) */}
                <motion.div
                  key={`before-${activeIndex}`}
                  className="absolute top-0 left-0 bottom-0 w-1/2 overflow-hidden"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.img
                    src={treatments[activeIndex].beforeImage}
                    alt={`${treatments[activeIndex].name} - Before`}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      imageRendering: 'high-quality'
                    }}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </motion.div>

                {/* AFTER Image (Right Half) */}
                <motion.div
                  key={`after-${activeIndex}`}
                  className="absolute top-0 right-0 bottom-0 w-1/2 overflow-hidden"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.img
                    src={treatments[activeIndex].afterImage}
                    alt={`${treatments[activeIndex].name} - After`}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      imageRendering: 'high-quality'
                    }}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </motion.div>

                {/* Soft gradient overlay on edges */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/15 to-transparent" />
                  <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/15 to-transparent" />
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/10 to-transparent" />
                </div>

                {/* BEFORE label */}
                <div 
                  className="absolute top-6 left-6 px-4 py-2 text-xs tracking-[0.3em] z-10"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 500,
                    color: '#fff',
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '20px'
                  }}
                >
                  BEFORE
                </div>

                {/* AFTER label */}
                <div 
                  className="absolute top-6 right-6 px-4 py-2 text-xs tracking-[0.3em] z-10"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 500,
                    color: '#fff',
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '20px'
                  }}
                >
                  AFTER
                </div>

                {/* Micro shadow between split (subtle divider) */}
                <div 
                  className="absolute top-0 bottom-0 left-1/2 w-[2px] z-20"
                  style={{
                    background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.5) 80%, transparent)',
                    boxShadow: '0 0 20px rgba(0,0,0,0.6)'
                  }}
                />
              </div>

              {/* Progress bar */}
              <div className="absolute -bottom-8 left-0 right-0">
                <div className="h-[2px] bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full"
                    style={{ 
                      width: `${((activeIndex + 1) / treatments.length) * 100}%`,
                      backgroundColor: '#c9a88a'
                    }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

            {/* Treatment Navigation Bar */}
            <div className="flex flex-nowrap justify-center gap-3 lg:gap-6 max-w-6xl mx-auto">
              {treatments.map((treatment, index) => (
                <div
                  key={treatment.id}
                  className="relative px-2 lg:px-3 py-2 transition-all duration-500 whitespace-nowrap"
                >
                  <div className="text-center">
                    <span 
                      className="text-xs lg:text-sm tracking-wide transition-all duration-500 block"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: activeIndex === index ? 500 : 300,
                        color: activeIndex === index ? '#2b2520' : '#9b8f85'
                      }}
                    >
                      {treatment.name}
                    </span>
                  </div>
                  
                  {/* Active underline */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 w-full origin-left"
                    initial={false}
                    animate={{
                      backgroundColor: activeIndex === index ? '#c9a88a' : 'rgba(201, 168, 138, 0)',
                      scaleX: activeIndex === index ? 1 : 0
                    }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE VERSION - Horizontal Scroll */}
      <section 
        className="relative lg:hidden py-16 overflow-hidden"
        style={{ backgroundColor: '#faf8f6', position: 'relative' }}
      >
        <div className="max-w-[1600px] mx-auto px-6">
          
          {/* Header */}
          <motion.div
            className="text-center mb-12"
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
              [ TRANSFORMATIONS ]
            </p>
            <h2 
              className="text-4xl mb-4" 
              style={{ 
                fontFamily: "'Cormorant Garamond', serif", 
                fontWeight: 600,
                color: '#2b2520',
                letterSpacing: '0.02em'
              }}
            >
              Witness the artistry and transformation of beauty
            </h2>
            <p 
              className="text-sm max-w-2xl mx-auto px-4" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 300,
                color: '#6b6058',
                lineHeight: '1.6'
              }}
            >
              Every treatment tells a story of precision, care, and lasting results
            </p>
          </motion.div>

          {/* Horizontal Scroll Container */}
          <div 
            ref={scrollRef}
            className="overflow-x-auto overflow-y-hidden scrollbar-hide pb-8"
            style={{
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            <div className="flex gap-6" style={{ width: 'max-content' }}>
              {treatments.map((treatment, index) => (
                <motion.div
                  key={treatment.id}
                  className="flex-shrink-0"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ width: 'clamp(280px, 85vw, 600px)' }}
                >
                  {/* Treatment Name */}
                  <motion.h3 
                    className="text-lg mb-6 text-center"
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: 600,
                      color: '#2b2520',
                      letterSpacing: '0.02em'
                    }}
                    whileInView={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    {treatment.name}
                  </motion.h3>

                  {/* Split Image Container */}
                  <div 
                    className="relative w-full overflow-hidden" 
                    style={{ 
                      aspectRatio: '4/3',
                      backgroundColor: '#e8dfd4', 
                      borderRadius: '8px' 
                    }}
                  >
                    {/* BEFORE Image (Left Half) */}
                    <div className="absolute top-0 left-0 bottom-0 w-1/2 overflow-hidden">
                      <img
                        src={treatment.beforeImage}
                        alt={`${treatment.name} - Before`}
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ imageRendering: 'high-quality' }}
                      />
                    </div>

                    {/* AFTER Image (Right Half) */}
                    <div className="absolute top-0 right-0 bottom-0 w-1/2 overflow-hidden">
                      <img
                        src={treatment.afterImage}
                        alt={`${treatment.name} - After`}
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ imageRendering: 'high-quality' }}
                      />
                    </div>

                    {/* Soft gradient overlays */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent" />
                      <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/10 to-transparent" />
                      <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-black/8 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/8 to-transparent" />
                    </div>

                    {/* BEFORE label */}
                    <div 
                      className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.25em] z-10"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 500,
                        color: '#fff',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(8px)',
                        borderRadius: '20px'
                      }}
                    >
                      BEFORE
                    </div>

                    {/* AFTER label */}
                    <div 
                      className="absolute top-3 right-3 px-2.5 py-1 text-[9px] tracking-[0.25em] z-10"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 500,
                        color: '#fff',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(8px)',
                        borderRadius: '20px'
                      }}
                    >
                      AFTER
                    </div>

                    {/* Center divider */}
                    <div 
                      className="absolute top-0 bottom-0 left-1/2 w-[2px] z-20"
                      style={{
                        background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.5) 80%, transparent)',
                        boxShadow: '0 0 20px rgba(0,0,0,0.6)'
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-8 text-center">
            <p 
              className="text-[10px] uppercase tracking-[0.3em]" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                color: '#a39a93',
                fontWeight: 400
              }}
            >
              ← Scroll to explore →
            </p>
          </div>
        </div>

        {/* Custom scrollbar hide */}
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </section>
    </>
  );
}