import { motion } from 'motion/react';

export function ValuesQuote() {
  return (
    <section className="py-40 bg-white" style={{ position: 'relative' }}>
      <div className="max-w-[900px] mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-12">
            <div className="w-32 h-px bg-[#c9a88a] mx-auto" />
          </div>
          
          <h2 className="text-[70px] md:text-[80px] font-light text-[#A9814B] mb-12 leading-[1.1]">
            Our values<br />shape us
          </h2>
          
          <p className="text-base text-gray-600 leading-relaxed italic max-w-2xl mx-auto">
            "We believe in enhancing natural beauty through meticulous artistry, 
            premium quality, and personalized care. Every client deserves to feel 
            confident and beautiful in their own skin."
          </p>

          <div className="mt-12">
            <div className="w-32 h-px bg-[#c9a88a] mx-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}