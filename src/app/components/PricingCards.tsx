import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function PricingCards() {
  const services = [
    {
      title: "Microblading",
      price: "$450",
      features: [
        "Initial consultation",
        "Custom design",
        "2-hour session",
        "Touch-up included"
      ]
    },
    {
      title: "Powder Brows",
      price: "$500",
      features: [
        "Initial consultation",
        "Custom design",
        "2-hour session",
        "Touch-up included"
      ]
    },
    {
      title: "Combination",
      price: "$550",
      features: [
        "Initial consultation",
        "Custom design",
        "2.5-hour session",
        "Touch-up included"
      ]
    },
    {
      title: "Touch-Up",
      price: "$200",
      features: [
        "Annual maintenance",
        "Color refresh",
        "Shape refinement",
        "1-hour session"
      ]
    }
  ];

  return (
    <section className="py-32 bg-[#faf9f7]" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-[#A9814B] mb-4">
            Our Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg p-8 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-2xl font-light text-[#A9814B] mb-4">{service.title}</h3>
              <div className="text-4xl font-light text-[#A9814B] mb-8">{service.price}</div>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#c9a88a] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full mt-8 px-6 py-3 border-2 border-gray-300 text-gray-700 text-sm tracking-wider hover:border-[#A9814B] hover:bg-[#A9814B] hover:text-white transition-all duration-300">
                BOOK NOW
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}