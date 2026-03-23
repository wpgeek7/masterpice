import { motion, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { SectionLabel } from './SectionLabel';

const testimonials = [
  {
    id: 1,
    text: "Masterpiece completely transformed my morning routine. My brows look naturally full and perfectly shaped every single day. I couldn't be happier!",
    author: "Sarah M.",
    service: "Powder Brows",
    rating: 5
  },
  {
    id: 2,
    text: "The attention to detail was incredible. Every step was explained, and the results exceeded my expectations. My lips have never looked better.",
    author: "Jessica R.",
    service: "Lip Blush",
    rating: 5
  },
  {
    id: 3,
    text: "I was nervous at first, but the team made me feel so comfortable. The healing process was smooth, and now I wake up with perfect brows.",
    author: "Amanda K.",
    service: "Ombré Brows",
    rating: 5
  },
  {
    id: 4,
    text: "Professional, clean, and absolutely stunning results. I get compliments on my eyeliner every day. Best decision I've made for myself!",
    author: "Michelle L.",
    service: "Permanent Eyeliner",
    rating: 5
  }
];

export function TestimonialsSection({ backgroundColor = '#faf8f6' }: { backgroundColor?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate testimonials every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor, position: 'relative' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ 
        backgroundImage: 'radial-gradient(circle, #c9a88a 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />
      
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionLabel text="CLIENT LOVE" />
          
          <h2 
            className="text-4xl lg:text-5xl mb-4" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '-0.02em'
            }}
          >
            Words From Our Clients
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-3xl mx-auto min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="text-center px-6 lg:px-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Quote Icon */}
              <motion.div 
                className="flex justify-center mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Google Logo */}
                <div className="flex items-center gap-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
              </motion.div>

              {/* Star Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star 
                    key={i}
                    className="w-5 h-5" 
                    fill="#c9a88a"
                    style={{ color: '#c9a88a' }}
                    strokeWidth={0}
                  />
                ))}
              </div>

              {/* Quote Text */}
              <p 
                className="text-xl lg:text-2xl mb-10 leading-relaxed italic"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  color: '#2b2520',
                  fontWeight: 400
                }}
              >
                "{testimonials[currentIndex].text}"
              </p>

              {/* Author */}
              <div>
                <p 
                  className="text-base mb-1"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#2b2520',
                    fontWeight: 500
                  }}
                >
                  {testimonials[currentIndex].author}
                </p>
                <p 
                  className="text-sm"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#c9a88a',
                    fontWeight: 400
                  }}
                >
                  {testimonials[currentIndex].service}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className="group relative"
            >
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: currentIndex === index ? '#c9a88a' : '#e0d5c7'
                }}
                animate={{
                  scale: currentIndex === index ? 1.3 : 1
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}