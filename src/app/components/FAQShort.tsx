import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Pain level?',
    answer: 'Most clients report minimal discomfort. We use a topical numbing cream before and during the procedure. Many describe the sensation as light scratching or pressure. Your comfort is our priority throughout the entire session.'
  },
  {
    question: 'How long does it last?',
    answer: 'Permanent makeup typically lasts 1–3 years, depending on skin type, lifestyle, and sun exposure. Oily skin may fade faster, while drier skin retains pigment longer. Annual touch-ups help maintain optimal color and shape.'
  },
  {
    question: 'Who is not eligible?',
    answer: 'Contraindications include pregnancy, breastfeeding, active skin infections, certain medications (like blood thinners), keloid scarring, and some medical conditions. We provide a comprehensive questionnaire during consultation to ensure your safety.'
  },
  {
    question: 'Touch-up timing?',
    answer: 'Your first touch-up is scheduled 4–8 weeks after the initial session. This allows proper healing and reveals how your skin accepted the pigment. Touch-ups perfect the shape, density, and color for your ideal final result.'
  }
];

export function FAQShort() {
  const ref = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} className="relative py-24 lg:py-32" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="text-[10px] uppercase tracking-[0.5em] mb-4" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#a39a93',
              fontWeight: 400
            }}
          >
            [ COMMON QUESTIONS ]
          </p>
          <h2 
            className="text-5xl lg:text-6xl" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '0.02em'
            }}
          >
            FAQ
          </h2>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white overflow-hidden rounded-lg"
              style={{ 
                border: '1px solid rgba(201, 168, 138, 0.5)'
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1] 
              }}
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <h3 
                  className="text-xl lg:text-2xl pr-8"
                  style={{ 
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 600,
                    color: '#2b2520'
                  }}
                >
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ChevronDown 
                    className="w-5 h-5 flex-shrink-0" 
                    style={{ color: '#c9a88a' }}
                    strokeWidth={2}
                  />
                </motion.div>
              </button>

              {/* Answer */}
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6">
                  <p 
                    className="text-base leading-relaxed"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b635c',
                      fontWeight: 300
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}