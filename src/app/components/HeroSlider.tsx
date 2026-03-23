import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1633465631144-aa321b66d44a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwbWljcm9ibGFkaW5nJTIwYmVhdXR5fGVufDF8fHx8MTc2Nzg1Nzk2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Mien Studio"
    }
  ];

  const totalSlides = 3;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <section className="relative h-[700px] bg-gradient-to-br from-[#f5ede4] to-[#e8ddd1] overflow-hidden" style={{ position: 'relative' }}>
      {/* Slider Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 overflow-hidden">
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: "linear" }}
              src={slides[0].image}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Overlay - Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#c9a88a]/10 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Text Content - Right Side */}
      <div className="absolute inset-0 flex items-center justify-end">
        <div className="text-right pr-20 md:pr-32 max-w-2xl">
          {/* Small decorative line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 80, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[1px] bg-white/60 ml-auto mb-6"
          />
          
          <motion.h1
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white text-[110px] leading-[0.95] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
          >
            Mien<br />Studio
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/90 text-sm tracking-[0.2em] mb-10 font-light"
          >
            BEAUTY IN EVERY DETAIL
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ 
              y: -4,
              backgroundColor: '#A9814B',
              boxShadow: '0 12px 32px rgba(201, 168, 138, 0.4)'
            }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#c9a88a] text-white px-14 py-4 rounded-full text-[11px] tracking-[0.2em] transition-all duration-300 font-medium"
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 500
            }}
          >
            BOOK APPOINTMENT
          </motion.button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <motion.button
        whileHover={{ scale: 1.1, x: -5 }}
        onClick={prevSlide}
        className="absolute left-10 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-all duration-300 backdrop-blur-sm bg-white/5 p-3 rounded-full"
      >
        <ChevronLeft className="w-8 h-8" strokeWidth={1.5} />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1, x: 5 }}
        onClick={nextSlide}
        className="absolute right-10 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-all duration-300 backdrop-blur-sm bg-white/5 p-3 rounded-full"
      >
        <ChevronRight className="w-8 h-8" strokeWidth={1.5} />
      </motion.button>

      {/* Dots Navigation */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentSlide(index)}
            whileHover={{ scale: 1.2 }}
            className={`rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white w-10 h-2' 
                : 'bg-white/40 hover:bg-white/60 w-2 h-2'
            }`}
          />
        ))}
      </div>
    </section>
  );
}