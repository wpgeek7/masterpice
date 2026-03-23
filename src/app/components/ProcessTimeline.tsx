import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function ProcessTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const steps = [
    {
      number: "01",
      title: "Consultation",
      description: "We begin with an in-depth consultation to understand your vision, discuss your desired brow shape, analyze your facial features, and answer all your questions.",
      duration: "30 minutes"
    },
    {
      number: "02",
      title: "Custom Design",
      description: "Using precise measurements and symmetry techniques, we map out your perfect brow shape. We'll adjust until you're completely satisfied with the design.",
      duration: "20 minutes"
    },
    {
      number: "03",
      title: "Numbing",
      description: "A topical anesthetic is applied to ensure your complete comfort throughout the procedure. We want you to relax and enjoy the transformation.",
      duration: "15 minutes"
    },
    {
      number: "04",
      title: "Microblading",
      description: "With meticulous precision, our certified artist creates individual hair-like strokes using premium pigments custom-matched to your natural brow color.",
      duration: "90 minutes"
    },
    {
      number: "05",
      title: "Aftercare",
      description: "You'll receive detailed aftercare instructions and premium healing products to ensure optimal results and longevity of your new brows.",
      duration: "Ongoing"
    },
    {
      number: "06",
      title: "Perfection Session",
      description: "A follow-up appointment 6-8 weeks later allows us to make any adjustments, add density where needed, and ensure your brows are absolutely perfect.",
      duration: "60 minutes"
    }
  ];

  return (
    <section id="process" ref={ref} className="relative py-32 bg-white" style={{ position: 'relative' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <span className="inline-block mb-4 text-sm tracking-[0.3em] text-amber-600 uppercase">
            The Journey
          </span>
          <h2 className="text-5xl md:text-6xl font-light mb-6">
            Our Meticulous
            <br />
            <span className="font-bold italic">Six-Step Process</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 hidden lg:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-amber-400 to-rose-400"
            />
          </div>

          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center ${index % 2 === 0 ? 'lg:order-2' : ''}`}>
                        <span className="text-white text-xl font-bold">{step.number}</span>
                      </div>
                      <div className={index % 2 === 0 ? 'lg:text-right lg:flex-1' : 'flex-1'}>
                        <h3 className="text-2xl font-light mb-1">{step.title}</h3>
                        <span className="text-sm text-amber-600 tracking-wider">{step.duration}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Spacer for timeline (hidden on mobile) */}
                <div className="hidden lg:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}