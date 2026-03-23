import { motion } from 'motion/react';

export function Professionals() {
  const professionals = [
    {
      image: "https://images.unsplash.com/photo-1647957864251-255a78d97850?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2UlMjBwb3J0cmFpdCUyMGJlYXV0eXxlbnwxfHx8fDE3Njc4NTY4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      name: "Sarah Anderson"
    },
    {
      image: "https://images.unsplash.com/photo-1701286502003-0a2e4ba3962b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2Zlc3Npb25hbCUyMHdoaXRlJTIwY29hdHxlbnwxfHx8fDE3Njc4NTY4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      name: "Emily Chen"
    }
  ];

  return (
    <section className="py-32 bg-white" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[70px] md:text-[80px] font-light text-[#A9814B] mb-10 leading-[1.1]">
              Our<br />professionals
            </h2>
            <p className="text-base text-gray-600 leading-relaxed mb-8">
              Meet our team of certified and licensed microblading artists. 
              Each professional brings years of experience, specialized training, 
              and an artistic eye to create your perfect brows.
            </p>
            <p className="text-base text-gray-600 leading-relaxed">
              Our commitment to excellence and ongoing education ensures you 
              receive the highest quality service and the most natural-looking results.
            </p>
          </motion.div>

          {/* Right Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-8"
          >
            {professionals.map((pro, index) => (
              <div key={pro.name} className="group">
                <div className="aspect-[3/4] overflow-hidden mb-4">
                  <img
                    src={pro.image}
                    alt={pro.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-base font-light text-[#A9814B]">{pro.name}</h3>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}