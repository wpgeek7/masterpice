import { motion, useTransform, useScroll, useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Palette, Sparkles, Heart } from 'lucide-react';

export function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const steps = [
    {
      icon: Calendar,
      number: "01",
      title: "Consultation",
      description: "We discuss your desired shape, color, and answer all your questions"
    },
    {
      icon: Palette,
      number: "02",
      title: "Design & Mapping",
      description: "Custom brow design tailored to your facial features and preferences"
    },
    {
      icon: Sparkles,
      number: "03",
      title: "Microblading",
      description: "Precise application of individual hair strokes using specialized tools"
    },
    {
      icon: Heart,
      number: "04",
      title: "Touch-Up",
      description: "Follow-up session after 6-8 weeks to perfect and enhance results"
    }
  ];

  return (
    <section ref={ref} className="relative py-24 px-6 bg-gradient-to-b from-gray-50 to-white" style={{ position: 'relative' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500">Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your journey to perfect brows in four simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                {/* Number Badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center text-white font-bold shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Icon */}
                <div className="mt-8 mb-6 flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-amber-600" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>

              {/* Connecting Line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-amber-300 to-rose-300 -z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}