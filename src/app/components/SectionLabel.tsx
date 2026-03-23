import { motion } from 'motion/react';

interface SectionLabelProps {
  text: string;
  delay?: number;
  showLeftLine?: boolean;
  showRightLine?: boolean;
}

export function SectionLabel({ text, delay = 0, showLeftLine = true, showRightLine = true }: SectionLabelProps) {
  return (
    <motion.div
      className="flex items-center justify-center gap-4 mb-6 lg:mb-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.0, delay, ease: [0.19, 1.0, 0.22, 1.0] }}
    >
      {/* Left Line */}
      {showLeftLine && (
        <motion.div 
          className="w-16 lg:w-20 h-[1px] flex-shrink-0"
          style={{ backgroundColor: '#c9a88a', transformOrigin: 'right' }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.2, ease: [0.19, 1.0, 0.22, 1.0] }}
        />
      )}
      
      {/* Text */}
      <motion.span
        className="text-[11px] lg:text-xs uppercase tracking-[0.3em] lg:tracking-[0.35em] whitespace-nowrap flex-shrink-0"
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 400,
          color: '#c9a88a',
          letterSpacing: '0.35em'
        }}
        initial={{ opacity: 0, letterSpacing: '0.5em' }}
        whileInView={{ opacity: 1, letterSpacing: '0.35em' }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, delay: delay + 0.3 }}
      >
        {text}
      </motion.span>

      {/* Right Line */}
      {showRightLine && (
        <motion.div 
          className="w-16 lg:w-20 h-[1px] flex-shrink-0"
          style={{ backgroundColor: '#c9a88a', transformOrigin: 'left' }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.2, ease: [0.19, 1.0, 0.22, 1.0] }}
        />
      )}
    </motion.div>
  );
}