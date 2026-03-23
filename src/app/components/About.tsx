import { motion, useTransform, useScroll, useInView } from 'motion/react';
import { useRef } from 'react';
import { Sparkles, Award, Heart } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  const features = [
    {
      icon: Sparkles,
      title: "Natural Results",
      description: "Individual hair strokes that blend seamlessly with your natural brows"
    },
    {
      icon: Award,
      title: "Certified Artists",
      description: "Licensed professionals with years of specialized training"
    },
    {
      icon: Heart,
      title: "Safe & Hygienic",
      description: "Using the highest quality pigments and sterile equipment"
    }
  ];

  return (
    <section ref={ref} className="relative py-24 px-6 bg-gradient-to-b from-white to-gray-50" style={{ position: 'relative' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What is <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500">Microblading?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Microblading is a revolutionary semi-permanent makeup technique that uses a hand-held tool
            with ultra-fine needles to deposit pigment into the skin, creating realistic hair-like strokes
            that enhance and define your eyebrows.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1602573991396-fb69ee6d7a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV5ZWJyb3clMjBtYWtldXB8ZW58MXx8fHwxNzY3ODU2MDcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Microblading process"
              className="rounded-2xl shadow-2xl w-full"
              style={{ transform: `scale(${imageScale})` }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="flex gap-4 p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}