import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { BookingFormPopup } from '@/app/components/BookingFormPopup';
import logoImage from 'figma:asset/54406c1222f99dc6689e397d0608fb3a79b7569e.png';
import heroImage from 'figma:asset/d3da3facd252df7810432a8b78d56307271e6dfc.png';
import welcomeGraphic from 'figma:asset/4e5268adf1020cf678bd15ac554dc266afc29f36.png';
import welcomeTextImage from 'figma:asset/66432a2f134dc7d8bc98e5839beda46af5e2f74f.png';

export function WelcomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  // Track scroll progress of the hero section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
    layoutEffect: false
  });
  
  // Content parallax
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"], { ease: (t) => t });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);
  
  // Image parallax - Enhanced with more dramatic effects
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"], { ease: (t) => t });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.6, 0.3]);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen min-h-[700px] overflow-hidden bg-[#f5f2ef]"
      style={{ position: 'relative' }}
    >
      
      {/* Full Width Hero Image Background */}
      <div className="absolute inset-0 w-full h-full hidden lg:block">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 1.4, 
            delay: 0.2,
            ease: [0.19, 1.0, 0.22, 1.0]
          }}
          className="absolute inset-0 w-full h-full"
          style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
        >
          <div className="absolute inset-0 w-full h-full" style={{ transform: 'translateX(25%)' }}>
            <img
              src={heroImage}
              alt="Masterpiece Beauty Professional"
              className="w-full h-full object-cover"
              style={{
                imageRendering: 'high-quality',
                objectPosition: '75% 10%'
              }}
            />
            {/* Gradient Overlay - Seamlessly integrated with image */}
            <div 
              className="absolute inset-0 pointer-events-none" 
              style={{
                background: 'linear-gradient(to right, rgba(245, 242, 239, 0.85) 0%, rgba(245, 242, 239, 0.5) 15%, rgba(245, 242, 239, 0.15) 30%, rgba(245, 242, 239, 0.05) 40%, transparent 50%)'
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 w-full h-full flex flex-col lg:flex-row">
        
        {/* Mobile - Full Screen Background Image */}
        <div className="absolute inset-0 w-full h-full lg:hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.0, 
              delay: 0.3,
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="w-full h-full"
          >
            <img
              src={heroImage}
              alt="Masterpiece Beauty Professional"
              className="w-full h-full object-cover"
              style={{
                imageRendering: 'high-quality',
                objectPosition: 'center center'
              }}
            />
          </motion.div>
          
          {/* Mobile Content Overlay - Starts from welcome text area to bottom */}
          <div 
            className="absolute left-0 right-0 top-0 bottom-0 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, transparent 0%, transparent 25%, rgba(245, 242, 239, 0.3) 35%, rgba(245, 242, 239, 0.6) 45%, rgba(245, 242, 239, 0.85) 60%, rgba(245, 242, 239, 0.95) 75%, rgba(245, 242, 239, 1) 85%)'
            }}
          />
        </div>
        
        {/* Content - Overlaid on image for mobile, side-by-side for desktop */}
        <motion.div 
          className="relative w-full lg:w-1/2 h-full flex flex-col items-center justify-end lg:justify-center px-6 md:px-12 lg:px-16 pb-8 lg:pb-0 lg:py-16 z-10"
          style={{ 
            y: contentY,
            opacity: contentOpacity
          }}
        >
          {/* Content Wrapper - relative positioning for z-index */}
          <div className="relative z-10 flex flex-col items-center w-full">
          
          {/* Welcome Graphic Image - Above Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ 
              duration: 1.0, 
              delay: 0.3,
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="text-center mb-4 lg:mb-8"
          >
            <motion.img 
              src={welcomeTextImage}
              alt="Welcome"
              className="w-[200px] sm:w-[240px] md:w-[280px] lg:w-[320px] h-auto mx-auto"
              style={{
                imageRendering: 'high-quality'
              }}
              animate={{
                y: [0, -8, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5
              }}
            />
          </motion.div>

          {/* TO Text */}
          <motion.p 
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            animate={{ opacity: 1, letterSpacing: '0.15em' }}
            transition={{ 
              duration: 1.2, 
              delay: 0.6,
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[0.15em] font-light uppercase mb-4 lg:mb-8"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              color: '#000000'
            }}
          >
            TO
          </motion.p>

          {/* Logo Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ 
              duration: 1.2, 
              delay: 0.6,
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="relative"
          >
            {/* Subtle Glow Behind Logo */}
            <div 
              className="absolute inset-0 blur-2xl pointer-events-none" 
              style={{
                background: 'radial-gradient(circle, rgba(201, 168, 138, 0.4) 0%, rgba(212, 175, 122, 0.3) 50%, rgba(245, 242, 239, 0) 70%)',
                transform: 'scale(1.2)',
                opacity: 0.3
              }}
            />
            
            <div className="w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] relative z-10">
              <motion.img 
                src={logoImage} 
                alt="Masterpiece Logo" 
                className="w-full h-auto"
                style={{
                  imageRendering: 'high-quality'
                }}
                animate={{
                  y: [0, -5, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              />
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.0, 
              delay: 1.0,
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="text-center mt-6 lg:mt-12 text-base sm:text-lg md:text-xl max-w-md"
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#6b5f58',
              letterSpacing: '0.05em'
            }}
          >
            Where Beauty Meets Artistry
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.0, 
              delay: 1.2,
              ease: [0.19, 1.0, 0.22, 1.0]
            }}
            className="mt-6 lg:mt-10 mb-8"
          >
            <motion.button
              whileHover={{ 
                scale: 1.02,
                y: -4
              }}
              whileTap={{ scale: 0.98 }}
              transition={{
                duration: 0.3,
                ease: [0.19, 1.0, 0.22, 1.0]
              }}
              className="px-10 py-4 text-sm tracking-[0.15em] uppercase font-medium rounded-full"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                backgroundColor: '#c9a88a',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.15em'
              }}
              onClick={() => setIsBookingOpen(true)}
            >
              Book Now
            </motion.button>
          </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Booking Form Popup */}
      <BookingFormPopup
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </section>
  );
}