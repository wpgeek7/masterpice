import { motion } from 'motion/react';

export function AwardsSection() {
  return (
    <section className="py-32 bg-[#f8f6f3]" style={{ position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[60px] md:text-[70px] font-light text-[#A9814B] mb-10 leading-[1.1]">
              More than<br />4,500 awards<br />given in a year
            </h2>
            <p className="text-base text-gray-600 leading-relaxed mb-10">
              Our dedication to excellence has earned us recognition as one of 
              the premier microblading studios. We're proud to have transformed 
              thousands of clients' confidence through our artistry.
            </p>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-px bg-[#c9a88a]" />
                <span className="text-sm text-[#A9814B] font-normal">Best Beauty Studio 2025</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-px bg-[#c9a88a]" />
                <span className="text-sm text-[#A9814B] font-normal">Excellence in Microblading</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-px bg-[#c9a88a]" />
                <span className="text-sm text-[#A9814B] font-normal">Client Choice Award</span>
              </div>
            </div>
          </motion.div>

          {/* Right Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-8"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1547626279-671ad06bbb45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwbWljcm9ibGFkaW5nJTIwY2xvc2V8ZW58MXx8fHwxNzY3ODU2ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Detail"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1585261940669-fc2a2e770ad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWUlMjBtYWtldXAlMjBjbG9zZXVwfGVufDF8fHx8MTc2Nzg1Njg2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Eye detail"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}