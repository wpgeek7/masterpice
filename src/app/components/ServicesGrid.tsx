import { motion } from 'motion/react';
import { Sparkles, Paintbrush, RefreshCw, Heart } from 'lucide-react';

export function ServicesGrid() {
  const services = [
    {
      icon: Paintbrush,
      title: "Microblading",
      description: "Hand-drawn hair strokes for natural, fuller brows",
      price: "From $450",
      image: "https://images.unsplash.com/photo-1620508467736-0140acd17ce4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb2JsYWRpbmclMjBleWVicm93cyUyMGJlYXV0e-xlwxfHx8fDE3Njc4NDc4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Sparkles,
      title: "Powder Brows",
      description: "Soft, powdered effect for a makeup look",
      price: "From $500",
      image: "https://images.unsplash.com/photo-1602573991396-fb69ee6d7a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV5ZWJyb3clMjBtYWtldXB8ZW58MXx8fHwxNzY3ODU2MDcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Heart,
      title: "Combination Brows",
      description: "Perfect blend of microblading and shading",
      price: "From $550",
      image: "https://images.unsplash.com/photo-1712482937676-398342a92e81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmVhdXR5JTIwdHJlYXRtZW50fGVufDF8fHx8MTc2Nzg1NjA3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: RefreshCw,
      title: "Touch-Ups",
      description: "Maintain your perfect brows",
      price: "From $200",
      image: "https://images.unsplash.com/photo-1605980626247-eb3a2f10ec8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMHNwYXxlbnwxfHx8fDE3Njc3NjkyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  return (
    <section id="services" className="py-24 bg-black text-white relative overflow-hidden" style={{ position: 'relative' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 text-sm tracking-[0.3em] text-amber-400 uppercase">
            Our Services
          </span>
          <h2 className="text-5xl md:text-6xl font-light mb-6">
            Premium
            <br />
            <span className="font-bold italic text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
              Brow Artistry
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative h-[500px] rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                {/* Icon */}
                <div className="flex justify-end">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-gradient-to-br group-hover:from-amber-400 group-hover:to-rose-400 transition-all duration-500">
                    <service.icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Bottom Content */}
                <div>
                  <h3 className="text-3xl font-light mb-2 group-hover:translate-x-2 transition-transform duration-500">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 mb-4 group-hover:translate-x-2 transition-transform duration-500 delay-75">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between group-hover:translate-x-2 transition-transform duration-500 delay-100">
                    <span className="text-2xl font-light text-amber-400">{service.price}</span>
                    <button className="px-5 py-2 border border-white/30 rounded-full text-sm tracking-wider hover:bg-white hover:text-black transition-all">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 border-2 border-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}