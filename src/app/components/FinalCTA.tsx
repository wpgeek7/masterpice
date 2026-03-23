import { motion } from 'motion/react';
import { Calendar, MessageCircle } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';

export function FinalCTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">        
        {/* Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#6b635c',
              fontWeight: 300
            }}
          >
            Book your appointment or schedule a consultation to discuss your vision
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <PrimaryButton variant="filled" icon={<Calendar className="w-4 h-4" />}>
            BOOK NOW
          </PrimaryButton>

          <PrimaryButton variant="outline" icon={<MessageCircle className="w-4 h-4" />}>
            CONSULT NOW
          </PrimaryButton>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p 
            className="text-sm"
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#a39a93',
              fontWeight: 300
            }}
          >
            Same-day consultations available • Flexible scheduling
          </p>
        </motion.div>

      </div>
    </section>
  );
}