import { motion } from 'motion/react';
import { Award, Shield, Clock } from 'lucide-react';

export function FeaturesRow() {
  const features = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Certified professionals using only the finest materials and techniques"
    },
    {
      icon: Shield,
      title: "Safe & Hygienic",
      description: "FDA-approved pigments and sterile equipment for your peace of mind"
    },
    {
      icon: Clock,
      title: "Long-lasting Results",
      description: "Beautiful brows that last 1-3 years with proper care and maintenance"
    }
  ];

  return (
    <section className="py-24 bg-[#f8f6f3]" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 mb-8 border-2 border-[#c9a88a]">
                <feature.icon className="w-8 h-8 text-[#c9a88a]" />
              </div>
              <h3 className="text-lg font-normal mb-4 text-gray-900">{feature.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}