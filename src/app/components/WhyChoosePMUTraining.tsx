import { motion } from 'motion/react';
import { Award, Users, Sparkles, BookOpen, TrendingUp, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const benefits = [
  {
    icon: Award,
    title: 'Internationally Recognized',
    description: 'Receive a globally recognized certification that opens doors to opportunities worldwide.',
    color: '#d4af7a'
  },
  {
    icon: Users,
    title: 'Small Class Sizes',
    description: 'Maximum 6 students per class ensures personalized attention and hands-on guidance.',
    color: '#c9a88a'
  },
  {
    icon: Sparkles,
    title: 'Live Model Practice',
    description: 'Work with real clients under expert supervision to build confidence before you launch.',
    color: '#A9814B'
  },
  {
    icon: BookOpen,
    title: 'Comprehensive Kit',
    description: 'Premium training kit included with professional tools, pigments, and supplies worth $2,000+.',
    color: '#d4af7a'
  },
  {
    icon: TrendingUp,
    title: 'Business Support',
    description: 'Learn marketing, pricing, client management, and how to build a profitable PMU business.',
    color: '#c9a88a'
  },
  {
    icon: Heart,
    title: 'Lifetime Mentorship',
    description: 'Ongoing support after graduation with access to our private community and resources.',
    color: '#A9814B'
  }
];

export function WhyChoosePMUTraining() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-[0.03]"
          style={{ 
            background: 'radial-gradient(circle, #d4af7a 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.05, 0.03]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-[0.03]"
          style={{ 
            background: 'radial-gradient(circle, #c9a88a 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.05, 0.03]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="text-[10px] uppercase tracking-[0.5em] mb-6" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#a39a93',
              fontWeight: 400
            }}
          >
            [ PMU SCHOOL ]
          </p>
          <h2 
            className="text-5xl lg:text-7xl mb-6" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '0.01em'
            }}
          >
            The Masterpiece Difference
          </h2>
          <p 
            className="text-base lg:text-lg max-w-3xl mx-auto" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              color: '#6b6058',
              lineHeight: '1.8'
            }}
          >
            We don't just teach techniques—we mentor artists. Our training program<br />
            is designed to set you up for long-term success in the PMU industry.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="relative h-full p-8 rounded-2xl group cursor-pointer"
                  style={{ 
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(201, 168, 138, 0.35)'
                  }}
                  whileHover={{ 
                    y: -8,
                    backgroundColor: '#ffffff',
                    borderColor: '#c9a88a',
                    boxShadow: '0 12px 40px rgb(201 168 138 / 0.2)'
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Icon Circle */}
                  <motion.div
                    className="mb-6 w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ 
                      backgroundColor: `${benefit.color}15`
                    }}
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: `${benefit.color}25`
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon 
                      className="w-7 h-7" 
                      style={{ color: benefit.color }}
                      strokeWidth={1.5}
                    />
                  </motion.div>

                  {/* Title */}
                  <h3 
                    className="text-2xl lg:text-3xl mb-4 group-hover:text-[#c9a88a] transition-colors duration-300"
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 600,
                      color: '#2b2520',
                      letterSpacing: '0.01em'
                    }}
                  >
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p 
                    className="text-base"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 300,
                      color: '#6b6058',
                      lineHeight: '1.8'
                    }}
                  >
                    {benefit.description}
                  </p>

                  {/* Decorative Corner Accent */}
                  <motion.div
                    className="absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-0 group-hover:opacity-100"
                    style={{ 
                      background: `linear-gradient(225deg, ${benefit.color}10 0%, transparent 70%)`
                    }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16 lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link to="/contact">
            <motion.button
              className="group inline-flex items-center gap-3 px-10 py-4 rounded-full"
              style={{ 
                backgroundColor: '#c9a88a',
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 500,
                fontSize: '14px',
                letterSpacing: '0.08em',
                color: '#fff',
                textTransform: 'uppercase'
              }}
              whileHover={{ 
                backgroundColor: '#A9814B',
                y: -4,
                boxShadow: '0 12px 32px rgba(201, 168, 138, 0.4)'
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              Enroll in Training
              <motion.div
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <ArrowRight className="w-5 h-5" strokeWidth={2} />
              </motion.div>
            </motion.button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}