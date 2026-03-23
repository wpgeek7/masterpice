import { motion, useTransform, useScroll, useInView } from 'motion/react';
import { useRef } from 'react';
import { Clock, Droplets, Sun, Smile, Zap, Shield } from 'lucide-react';

export function Benefits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  const benefits = [
    {
      icon: Clock,
      title: "Time-Saving",
      description: "Wake up with perfect brows every morning"
    },
    {
      icon: Droplets,
      title: "Waterproof",
      description: "Swim, shower, and sweat worry-free"
    },
    {
      icon: Sun,
      title: "Long-Lasting",
      description: "Beautiful results that last 1-3 years"
    },
    {
      icon: Smile,
      title: "Confidence Boost",
      description: "Feel gorgeous without daily makeup"
    },
    {
      icon: Zap,
      title: "Natural Look",
      description: "Hair-like strokes that look completely real"
    },
    {
      icon: Shield,
      title: "Safe & Tested",
      description: "FDA-approved pigments and techniques"
    }
  ];

  return (
    <section ref={ref} className="relative py-24 px-6 bg-gradient-to-b from-gray-50 via-white to-gray-50" style={{ position: 'relative' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500">Microblading?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the life-changing benefits of perfectly shaped eyebrows
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center mb-6">
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}