import { motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';

export function PMUImportantNotice() {
  return (
    <section 
      className="relative py-16 lg:py-20 overflow-hidden" 
      style={{ backgroundColor: '#ffffff', position: 'relative' }}
    >
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(201, 168, 138, 0.08) 0%, rgba(212, 175, 122, 0.12) 100%)',
            border: '2px solid rgba(201, 168, 138, 0.25)',
            boxShadow: '0 8px 32px rgba(201, 168, 138, 0.15)'
          }}
        >
          {/* Decorative Elements */}
          <div 
            className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{ 
              background: 'radial-gradient(circle, #c9a88a 0%, transparent 70%)',
              transform: 'translate(30%, -30%)'
            }}
          />
          <div 
            className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-20"
            style={{ 
              background: 'radial-gradient(circle, #d4af7a 0%, transparent 70%)',
              transform: 'translate(-30%, 30%)'
            }}
          />

          <div className="relative p-6 md:p-8 lg:p-12">
            {/* Icon & Header */}
            <div className="flex items-start gap-3 md:gap-4 mb-6">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#c9a88a' }}
              >
                <AlertCircle className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </motion.div>

              <div className="flex-1 min-w-0">
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xl md:text-2xl lg:text-3xl mb-2"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 600,
                    color: '#2b2520',
                    letterSpacing: '-0.01em'
                  }}
                >
                  IMPORTANT!
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm md:text-base lg:text-lg"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    color: '#c9a88a',
                    letterSpacing: '0.02em'
                  }}
                >
                  New Clients with Previous Permanent Makeup Done Elsewhere
                </motion.p>
              </div>
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 md:space-y-5"
            >
              <p
                className="text-sm md:text-base lg:text-lg leading-relaxed"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#6b5f58',
                  lineHeight: '1.8'
                }}
              >
                If you have had permanent makeup applied by another artist or salon, please send a clear photo of your previous work before scheduling an appointment. We must approve the photo prior to booking.
              </p>

              <div 
                className="p-4 md:p-5 lg:p-6 rounded-xl"
                style={{
                  backgroundColor: 'rgba(201, 168, 138, 0.15)',
                  border: '1px solid rgba(201, 168, 138, 0.3)'
                }}
              >
                <p
                  className="text-sm md:text-base lg:text-lg leading-relaxed"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#2b2520',
                    lineHeight: '1.8',
                    fontWeight: 500
                  }}
                >
                  Please note that refreshing old permanent makeup from another salon is considered a <span style={{ fontWeight: 600, color: '#c9a88a' }}>new treatment</span>, not a color boost. If you select the wrong category, the treatment will not be performed, and the deposit will be non-refundable.
                </p>
              </div>

              <p
                className="text-sm md:text-base lg:text-lg pt-2 md:pt-3"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#6b5f58',
                  lineHeight: '1.8',
                  fontStyle: 'italic'
                }}
              >
                We appreciate your understanding and cooperation. Thank you for choosing Masterpiece Permanent Makeup & Aesthetics!
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}