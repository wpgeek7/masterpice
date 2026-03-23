import { motion } from 'motion/react';
import { Calendar, MessageCircle } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';

export function BookingCTA() {
  return (
    <section className="relative py-32 lg:py-40 bg-[#fafafa]" style={{ position: 'relative' }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="text-[10px] uppercase tracking-[0.4em] mb-8" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#c9a88a',
              fontWeight: 500
            }}
          >
            Ready to Begin?
          </p>
          
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl mb-12" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 300, 
              lineHeight: 1.2,
              color: '#1a1a1a'
            }}
          >
            Book your consultation
          </h2>

          <p 
            className="text-lg mb-16 max-w-2xl mx-auto" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif", 
              fontWeight: 300,
              color: '#666',
              lineHeight: 1.8
            }}
          >
            Start your journey to effortless beauty. Schedule a free consultation to discuss your goals and discover which treatment is perfect for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <PrimaryButton variant="filled" icon={<Calendar className="w-4 h-4" />}>
              Book Appointment
            </PrimaryButton>

            <PrimaryButton variant="outline" icon={<MessageCircle className="w-4 h-4" />}>
              Free Consultation
            </PrimaryButton>
          </div>

          <p 
            className="text-xs mt-12" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#999',
              fontWeight: 300
            }}
          >
            Flexible scheduling available • Free consultations • No obligation
          </p>
        </motion.div>
      </div>
    </section>
  );
}