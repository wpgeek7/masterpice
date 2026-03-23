import { motion } from 'motion/react';
import { PrimaryButton } from './ui/PrimaryButton';

export function CTAButtons() {
  return (
    <section className="py-24 bg-[#e5dbd0]" style={{ position: 'relative' }}>
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <PrimaryButton variant="filled">
            Book Appointment
          </PrimaryButton>
          <PrimaryButton variant="outline">
            View Services
          </PrimaryButton>
        </motion.div>
      </div>
    </section>
  );
}