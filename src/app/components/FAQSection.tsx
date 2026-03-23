import { motion } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How long does permanent makeup last?',
    answer: 'Permanent makeup typically lasts 1-3 years depending on your skin type, lifestyle, and the specific treatment. Touch-ups are recommended to maintain optimal results.'
  },
  {
    question: 'Is the procedure painful?',
    answer: 'We use topical numbing cream to minimize discomfort. Most clients describe the sensation as mild to moderate, similar to eyebrow threading or tweezing.'
  },
  {
    question: 'How long is the healing process?',
    answer: 'Initial healing takes 7-10 days, with complete healing occurring in 4-6 weeks. During this time, the color will soften and settle into its true tone.'
  },
  {
    question: 'What is the aftercare like?',
    answer: 'Aftercare is simple but important. Keep the area clean and dry, avoid picking or scratching, and follow our detailed aftercare instructions. We provide everything you need.'
  }
];

export function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-32 lg:py-40" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* FAQ Section */}
        <div>
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p 
              className="text-[10px] uppercase tracking-[0.4em] mb-6" 
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                color: '#c9a88a',
                fontWeight: 500
              }}
            >
              Frequently Asked Questions
            </p>
            <h2 
              className="text-5xl lg:text-7xl" 
              style={{ 
                fontFamily: "'Cormorant Garamond', serif", 
                fontWeight: 600,
                color: '#1a1a1a',
                letterSpacing: '-0.02em'
              }}
            >
              Your questions answered
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between group hover:bg-gray-50 transition-colors duration-300"
                >
                  <h3 
                    className="text-xl lg:text-2xl text-left pr-4" 
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: 300,
                      color: '#1a1a1a'
                    }}
                  >
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openFAQ === index ? (
                      <Minus className="w-5 h-5" style={{ color: '#c9a88a' }} />
                    ) : (
                      <Plus className="w-5 h-5" style={{ color: '#c9a88a' }} />
                    )}
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openFAQ === index ? 'auto' : 0,
                    opacity: openFAQ === index ? 1 : 0
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6">
                    <p 
                      className="text-base leading-relaxed" 
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif", 
                        fontWeight: 300,
                        color: '#666',
                        lineHeight: 1.8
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
      </div>
    </section>
  );
}