import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const faqs = [
  {
    question: 'What is Permanent Makeup?',
    answer: 'Permanent makeup is a cosmetic tattooing technique that deposits pigment into the skin to enhance or recreate the appearance of eyebrows, eyeliner, lips, and other areas. Using a specialized machine, tiny particles of color are implanted into the dermal layer of the skin, resulting in a long-lasting enhancement.'
  },
  {
    question: 'How is Permanent Makeup Done?',
    answer: 'A small, tattoo machine-like device is used to deposit pigment into the skin during the procedure. Most clients experience only a vibrating sensation with mild pin-pricks. The entire process typically takes between 2.5 to 3 hours, including consultation, paperwork, the procedure itself, aftercare instructions, and photos.'
  },
  {
    question: 'Am I a Good Candidate for Permanent Makeup?',
    answer: 'Permanent makeup is excellent for those who want long-lasting makeup, have allergies to traditional cosmetics, struggle with makeup application due to poor vision or medical conditions, experience hair loss from alopecia or chemotherapy, lead busy lifestyles, participate in sports, or desire a youthful appearance. However, it may not be suitable if you are pregnant/nursing, have diabetes or conditions affecting healing, or are prone to keloid scarring. A consultation is recommended to assess your suitability.'
  },
  {
    question: 'How long does permanent makeup last?',
    answer: 'While permanent makeup is long-lasting, it gradually fades over time. Longevity depends on pigment color (lighter fades faster), skin type (oily skin fades quicker), lifestyle (sun exposure, saunas, swimming affect results), and medical conditions & medications. To maintain optimal results, touch-ups are recommended every 12 months.'
  },
  {
    question: 'Is the procedure safe?',
    answer: 'Yes, we follow the highest hygiene and safety standards. We use only single-use, disposable needles and supplies, ensuring a completely sterile procedure. Treatment areas are thoroughly disinfected before and after each session.'
  },
  {
    question: 'Is the procedure painful?',
    answer: 'Pain tolerance varies from person to person, but most clients find the procedure very tolerable. Note: Undergoing the procedure during menstruation may increase sensitivity and likelihood of minor bleeding, which can affect pigment retention. Clients with fibromyalgia may also experience heightened sensitivity.'
  },
  {
    question: 'What is a Touch-Up?',
    answer: 'A touch-up is a follow-up session performed 4-8 weeks after the initial procedure. It helps fill in any areas that may have faded and ensures the best possible color and shape. Some clients may require additional touch-ups, depending on how their skin retains pigment.'
  },
  {
    question: 'What should I expect after the treatment?',
    answer: 'Immediately after, permanent makeup may appear darker than expected. This gradually lightens during healing. Eyebrows: Mild redness and tenderness are common; keep moisturized. Eyeliner: Swelling may last up to 3 days. Lips: Will appear intense at first, with peeling within 3-6 days; final color develops over 1-2 months. Each individual heals differently.'
  },
  {
    question: 'How will my permanent makeup look in the future?',
    answer: 'During the appointment, we analyze skin undertones to predict how the pigment will fade and custom-blend colors for natural results. Over time, pigment softens. To prolong results: limit sun exposure, use sunscreen on the treated area, and avoid chemical peels and harsh skincare products over the tattooed area.'
  },
  {
    question: 'When should I get a touch-up?',
    answer: 'A perfection session should be scheduled 4-8 weeks after the initial procedure. After healing, results typically last about a year before a color boost is needed. Clients with very oily skin may require touch-ups sooner. A good indicator for a touch-up is when you start filling in the area more often with regular makeup.'
  },
  {
    question: 'What if I decide to change my makeup later?',
    answer: 'Permanent makeup is designed to enhance natural features in a way that complements facial structure. However, regular makeup can still be applied over permanent makeup if desired.'
  }
];

export function PMUFAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.19, 1.0, 0.22, 1.0] }}
          className="text-center mb-16 lg:mb-20"
        >
          {/* Overline */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div 
              className="h-[1px] w-12" 
              style={{ backgroundColor: '#c9a88a' }}
            />
            <p
              className="text-xs uppercase tracking-[0.2em]"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: '#c9a88a',
                fontWeight: 600
              }}
            >
              Common Questions
            </p>
            <div 
              className="h-[1px] w-12" 
              style={{ backgroundColor: '#c9a88a' }}
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
            className="text-4xl md:text-5xl lg:text-6xl mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#2c2523',
              fontWeight: 600,
              lineHeight: '1.2',
              letterSpacing: '-0.02em'
            }}
          >
            Frequently Asked{' '}
            <span style={{ color: '#c9a88a', fontStyle: 'italic' }}>Questions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.19, 1.0, 0.22, 1.0] }}
            className="text-base lg:text-lg max-w-2xl mx-auto"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: '#6b5f58',
              lineHeight: '1.8'
            }}
          >
            Everything you need to know about our permanent makeup services
          </motion.p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: 0.4 + (index * 0.05),
                ease: [0.19, 1.0, 0.22, 1.0]
              }}
              className="bg-white rounded-xl overflow-hidden"
              style={{
                boxShadow: expandedIndex === index 
                  ? '0 8px 30px rgba(0,0,0,0.08)' 
                  : '0 2px 10px rgba(0,0,0,0.04)',
                transition: 'box-shadow 0.3s ease'
              }}
            >
              {/* Question */}
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-6 lg:px-8 py-6 lg:py-7 flex items-center justify-between gap-6"
                whileHover={{ backgroundColor: 'rgba(201, 168, 138, 0.03)' }}
                transition={{ duration: 0.3 }}
              >
                <span
                  className="text-base lg:text-lg flex-1"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#2c2523',
                    fontWeight: 500,
                    lineHeight: '1.5'
                  }}
                >
                  {faq.question}
                </span>

                {/* Icon */}
                <motion.div
                  animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
                  className="flex-shrink-0 w-6 h-6 flex items-center justify-center"
                >
                  <svg
                    width="14"
                    height="8"
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#c9a88a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </motion.button>

              {/* Answer */}
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      ease: [0.19, 1.0, 0.22, 1.0]
                    }}
                    className="overflow-hidden"
                  >
                    <div 
                      className="px-6 lg:px-8 pb-6 lg:pb-7 pt-2"
                      style={{
                        borderTop: '1px solid rgba(201, 168, 138, 0.1)'
                      }}
                    >
                      <p
                        className="text-sm lg:text-base"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#6b5f58',
                          lineHeight: '1.8'
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.19, 1.0, 0.22, 1.0] }}
          className="text-center mt-16 lg:mt-20"
        >
          <p
            className="text-base lg:text-lg mb-6"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: '#6b5f58',
              lineHeight: '1.8'
            }}
          >
            Still have questions? We're here to help.
          </p>
          
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
            className="inline-block px-10 py-4 text-sm uppercase tracking-[0.15em] rounded-full"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 500,
              backgroundColor: '#c9a88a',
              color: '#ffffff',
              cursor: 'pointer'
            }}
          >
            Contact Us
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}