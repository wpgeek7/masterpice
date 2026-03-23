import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function HeroMien() {
  return (
    <section className="pt-24 pb-20 bg-white" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[120px] md:text-[140px] font-light text-gray-900 mb-10 tracking-tight leading-[0.9]">
              Mien<br />Studio
            </h1>
            <p className="text-base text-gray-600 mb-10 max-w-md leading-relaxed">
              Premium microblading and beauty treatments for naturally beautiful, perfectly shaped eyebrows.
            </p>
            <button className="px-10 py-4 bg-[#c9a88a] text-white text-xs tracking-[0.15em] hover:bg-[#b89779] transition-colors uppercase">
              Book Appointment
            </button>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1647957864251-255a78d97850?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2UlMjBwb3J0cmFpdCUyMGJlYXV0eXxlbnwxfHx8fDE3Njc4NTY4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Mien Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}