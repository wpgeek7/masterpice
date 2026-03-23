import { motion } from 'motion/react';
import { Sparkles, Heart, Award, Users } from 'lucide-react';

const philosophies = [
  {
    icon: Sparkles,
    title: 'Artistry First',
    description: 'Every treatment is a masterpiece, crafted with precision and an eye for detail that honors your unique beauty.'
  },
  {
    icon: Heart,
    title: 'Client-Centered Care',
    description: 'Your comfort, confidence, and satisfaction are at the heart of everything we do, from consultation to aftercare.'
  },
  {
    icon: Award,
    title: 'Excellence & Innovation',
    description: 'We combine proven techniques with cutting-edge advancements to deliver results that set industry standards.'
  },
  {
    icon: Users,
    title: 'Empowerment Through Beauty',
    description: 'We believe beauty is transformative—helping you feel confident, radiant, and authentically yourself every day.'
  }
];

export function OurPhilosophy() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.p 
            className="text-[10px] uppercase tracking-[0.3em] mb-6" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#c9a88a',
              fontWeight: 400
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            [ OUR PHILOSOPHY ]
          </motion.p>
          
          <motion.h2 
            className="text-4xl lg:text-5xl xl:text-6xl mb-6" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '-0.01em',
              lineHeight: '1.2'
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            The <span style={{ color: '#c9a88a' }}>principles</span> that guide us
          </motion.h2>

          <motion.p 
            className="text-base lg:text-lg max-w-3xl mx-auto" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              color: '#6b6058',
              lineHeight: '1.8'
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            Our approach to beauty is rooted in dedication, integrity, and a genuine passion for helping you look and feel your absolute best.
          </motion.p>
        </div>

        {/* Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {philosophies.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.7, 
                  ease: [0.16, 1, 0.3, 1],
                  delay: index * 0.1 
                }}
              >
                <div 
                  className="relative h-full p-8 lg:p-10 rounded-lg overflow-hidden transition-all duration-500"
                  style={{ backgroundColor: '#faf8f6' }}
                >
                  {/* Subtle Gradient Overlay on Hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                    style={{
                      background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 100%)'
                    }}
                  />

                  {/* Icon */}
                  <motion.div 
                    className="relative mb-6 inline-flex items-center justify-center w-14 h-14 rounded-full"
                    style={{ backgroundColor: '#ffffff' }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Icon 
                      className="w-6 h-6" 
                      style={{ color: '#c9a88a', strokeWidth: 1.5 }} 
                    />
                  </motion.div>

                  {/* Content */}
                  <div className="relative">
                    <h3 
                      className="text-2xl lg:text-3xl mb-4" 
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif", 
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {item.title}
                    </h3>
                    <p 
                      className="text-base leading-relaxed" 
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 300,
                        color: '#6b6058',
                        lineHeight: '1.8'
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Decorative Border - Always Visible */}
                  <div 
                    className="absolute bottom-0 left-8 right-8 h-[1px] transition-opacity duration-500"
                    style={{ backgroundColor: '#d4af7a', opacity: 0.3 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <motion.div
          className="mt-16 lg:mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          <div 
            className="inline-block px-8 py-6 rounded-lg"
            style={{ backgroundColor: '#ffffff' }}
          >
            <p 
              className="text-lg lg:text-xl" 
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                color: '#2b2520',
                letterSpacing: '0.01em',
                lineHeight: '1.6'
              }}
            >
              "Your transformation is our <span style={{ color: '#c9a88a' }}>commitment</span>, your confidence is our <span style={{ color: '#c9a88a' }}>reward</span>."
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}