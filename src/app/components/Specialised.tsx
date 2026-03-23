import { motion } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';

export function Specialised() {
  const specialties = [
    {
      icon: Sparkles,
      title: "Microblading",
      description: "Hand-drawn individual strokes for natural-looking fullness"
    },
    {
      icon: Heart,
      title: "Powder Brows",
      description: "Soft, powdered effect for a makeup-like finish"
    },
    {
      icon: Star,
      title: "Combination",
      description: "Perfect blend of microblading and shading techniques"
    }
  ];

  return (
    <section className="py-32 bg-[#f8f6f3]" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1701286502003-0a2e4ba3962b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2Zlc3Npb25hbCUyMHdoaXRlJTIwY29hdHxlbnwxfHx8fDE3Njc4NTY4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[70px] md:text-[80px] font-light text-[#A9814B] mb-20 leading-[1.1]">
              Specialised<br />in the field of
            </h2>

            <div className="space-y-12">
              {specialties.map((specialty, index) => (
                <motion.div
                  key={specialty.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 border-2 border-[#c9a88a] flex items-center justify-center">
                      <specialty.icon className="w-6 h-6 text-[#c9a88a]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-normal mb-2 text-[#A9814B]">{specialty.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{specialty.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}