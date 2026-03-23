import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Check } from 'lucide-react';

export function SplitSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  const features = [
    "Hand-drawn individual hair strokes",
    "Custom-matched pigment colors",
    "Natural, three-dimensional results",
    "Semi-permanent lasting 1-3 years",
    "Minimal discomfort & downtime",
    "FDA-approved pigments"
  ];

  return (
    <section id="about" ref={ref} className="relative py-32 bg-white overflow-hidden" style={{ position: 'relative' }}>
      <div className="max-w-7xl mx-auto px-6">'}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            style={{ y: imageY }}
            className="relative h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-rose-400/20 rounded-2xl transform rotate-3" />
            <div className="absolute inset-4 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1602573991396-fb69ee6d7a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV5ZWJyb3clMjBtYWtldXB8ZW58MXx8fHwxNzY3ODU2MDcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Microblading artistry"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-amber-400 to-rose-400 rounded-full blur-3xl opacity-30" />
            <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-gradient-to-br from-rose-400 to-amber-400 rounded-full blur-3xl opacity-30" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            style={{ y: textY }}
          >
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block mb-6 text-sm tracking-[0.3em] text-amber-600 uppercase">
                What is Microblading
              </span>
              
              <h2 className="text-5xl md:text-6xl font-light mb-6">
                A Cutting-Edge
                <br />
                <span className="font-bold italic">Art Form</span>
              </h2>
              
              <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-rose-400 mb-8" />
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Microblading is an innovative semi-permanent makeup technique that uses 
                a specialized hand-held tool with ultra-fine needles to create hair-like 
                strokes, depositing pigment into the skin to craft beautifully shaped, 
                natural-looking eyebrows.
              </p>

              <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                Our certified and licensed microblading artists combine technical precision 
                with artistic vision to enhance your natural features and create brows that 
                perfectly frame your face.
              </p>

              {/* Feature List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}