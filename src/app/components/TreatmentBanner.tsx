import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function TreatmentBanner() {
  return (
    <section className="relative py-0 bg-white" style={{ position: 'relative' }}>
      <div className="max-w-full mx-auto">
        <div className="relative h-[700px] overflow-hidden">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1748355544303-14bc9763aabd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjBpbmplY3Rpb24lMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzY3ODU2ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Treatment"
            className="w-full h-full object-cover"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center"
          >
            <div className="max-w-[1400px] mx-auto px-8 w-full">
              <div className="max-w-xl">
                <h2 className="text-[70px] md:text-[80px] font-light text-white mb-12 leading-[1.1]">
                  Explore<br />treatments<br />& services now
                </h2>
                <button className="inline-flex items-center gap-3 px-10 py-4 bg-white text-gray-900 text-xs tracking-[0.15em] hover:bg-gray-100 transition-colors group uppercase">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}