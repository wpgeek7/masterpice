import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function BrowseClips() {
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
            <h2 className="text-[80px] md:text-[90px] font-light text-[#A9814B] mb-10 leading-[0.9]">
              Or browse<br />Clips?
            </h2>
            <p className="text-base text-gray-600 leading-relaxed mb-10 max-w-md">
              Explore our comprehensive collection of before and after transformations. 
              See real results from our certified microblading artists and discover 
              the perfect brow style for your unique features.
            </p>
            <button className="inline-flex items-center gap-3 text-[#c9a88a] hover:text-[#A9814B] hover:gap-4 transition-all duration-300 group text-xs tracking-[0.15em] uppercase">
              <span>Explore Gallery</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1547626279-671ad06bbb45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwbWljcm9ibGFkaW5nJTIwY2xvc2V8ZW58MXx8fHwxNzY3ODU2ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Eyebrow treatment"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}