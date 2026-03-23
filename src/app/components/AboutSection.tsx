import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section id="about" ref={ref} className="relative py-32 lg:py-40 bg-[#fafafa] overflow-hidden" style={{ position: 'relative' }}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Image */}
          <motion.div 
            className="lg:col-span-6 relative h-[600px] lg:h-[700px] overflow-hidden"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1633524417707-2e2ee0c544be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjb25zdWx0YXRpb24lMjBzdHVkaW98ZW58MXx8fHwxNzY3ODY1OTEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="About Masterpiece"
              className="w-full h-full object-cover"
              style={{ y: imageY }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p 
              className="text-[10px] uppercase tracking-[0.4em] mb-8" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                color: '#c9a88a',
                fontWeight: 500
              }}
            >
              About Agnieszka
            </p>
            <h2 
              className="text-5xl lg:text-6xl mb-10" 
              style={{ 
                fontFamily: "'Cormorant Garamond', serif", 
                fontWeight: 300, 
                lineHeight: 1.1,
                color: '#1a1a1a'
              }}
            >
              Where artistry meets precision & passion
            </h2>
            
            <div className="space-y-8">
              <p 
                className="text-lg leading-relaxed" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif", 
                  fontWeight: 300,
                  color: '#666',
                  lineHeight: 1.8
                }}
              >
                Agnieszka's journey in the beauty industry began with a profound passion for helping people discover confidence in their own skin. With years of dedicated practice and an unwavering commitment to excellence, she has built Masterpiece into a sanctuary where artistry, precision, and personalized care come together.
              </p>
              
              <p 
                className="text-lg leading-relaxed" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif", 
                  fontWeight: 300,
                  color: '#666',
                  lineHeight: 1.8
                }}
              >
                Trained in advanced permanent makeup techniques and committed to continuous education, Agnieszka combines medical-grade precision with artistic vision to create natural, stunning results. Each client receives her undivided attention and personalized care, ensuring their unique features are enhanced while maintaining the highest standards of safety and hygiene.
              </p>

              <p 
                className="text-lg leading-relaxed" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif", 
                  fontWeight: 300,
                  color: '#666',
                  lineHeight: 1.8
                }}
              >
                Her approach is rooted in understanding each client's vision and bringing it to life with skill, care, and meticulous attention to detail. Whether it's permanent makeup, advanced skincare, or rejuvenating treatments, your confidence and satisfaction remain at the heart of everything Agnieszka does.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}