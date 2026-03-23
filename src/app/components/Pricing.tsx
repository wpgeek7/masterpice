import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';

export function Pricing() {
  const plans = [
    {
      name: "Microblading",
      tagline: "Classic Beauty",
      price: "450",
      description: "Perfect for achieving natural, hair-like strokes",
      features: [
        "Initial consultation & design",
        "2-hour session",
        "Custom color matching",
        "Premium pigments",
        "Aftercare kit included",
        "Follow-up touch-up (6-8 weeks)"
      ],
      popular: false
    },
    {
      name: "Combination Brows",
      tagline: "Most Popular",
      price: "550",
      description: "Best of both worlds - strokes and shading",
      features: [
        "Everything in Microblading",
        "Powder shading technique",
        "Extended 2.5-hour session",
        "Enhanced fullness",
        "Perfect for all skin types",
        "Longest-lasting results",
        "Priority booking"
      ],
      popular: true
    },
    {
      name: "Powder Brows",
      tagline: "Soft & Elegant",
      price: "500",
      description: "Soft, makeup-like finish for fuller brows",
      features: [
        "Initial consultation & design",
        "2-hour session",
        "Ombré effect option",
        "Premium pigments",
        "Aftercare kit included",
        "Follow-up touch-up (6-8 weeks)"
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-32 bg-gradient-to-b from-white to-gray-50" style={{ position: 'relative' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block mb-4 text-sm tracking-[0.3em] text-amber-600 uppercase">
            Investment
          </span>
          <h2 className="text-5xl md:text-6xl font-light mb-6">
            Transparent
            <br />
            <span className="font-bold italic">Pricing</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Quality artistry that lasts years, not months. All packages include a complimentary touch-up session.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-2xl scale-105'
                  : 'bg-white shadow-lg hover:shadow-2xl'
              } transition-all hover:-translate-y-2`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-6 py-2 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full text-white text-sm font-semibold flex items-center gap-2 shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    {plan.tagline}
                  </div>
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-8 pt-4">
                {!plan.popular && (
                  <span className="text-sm text-amber-600 tracking-wider">{plan.tagline}</span>
                )}
                <h3 className={`text-3xl font-light mt-2 mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                
                {/* Price */}
                <div className="mb-6">
                  <span className={`text-5xl font-bold ${plan.popular ? 'text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400' : 'text-gray-900'}`}>
                    ${plan.price}
                  </span>
                </div>

                {/* Button */}
                <button className={`w-full py-4 rounded-full font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-amber-400 to-rose-400 text-white hover:shadow-xl hover:scale-105'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}>
                  Book Now
                </button>
              </div>

              {/* Divider */}
              <div className={`h-px mb-8 ${plan.popular ? 'bg-white/20' : 'bg-gray-200'}`} />

              {/* Features */}
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      plan.popular
                        ? 'bg-gradient-to-br from-amber-400 to-rose-400'
                        : 'bg-amber-100'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-amber-600'}`} />
                    </div>
                    <span className={`text-sm ${plan.popular ? 'text-gray-200' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16 text-gray-600"
        >
          <p className="mb-4">Annual touch-ups recommended: $200-$250</p>
          <p className="text-sm">Financing options available • Flexible payment plans</p>
        </motion.div>
      </div>
    </section>
  );
}