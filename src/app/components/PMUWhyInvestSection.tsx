import { motion } from 'motion/react';
import { Clock, Star, Sparkles, Shield, Heart, Wallet } from 'lucide-react';

export function PMUWhyInvestSection() {
  const benefits = [
    { 
      icon: Clock, 
      title: 'Save Time', 
      desc: 'Cut down your daily routine and enjoy more time for what truly matters.' 
    },
    { 
      icon: Star, 
      title: 'Always Look Your Best', 
      desc: 'No more smudging, fading, or reapplying throughout the day.' 
    },
    { 
      icon: Sparkles, 
      title: 'Customized for You', 
      desc: 'Every treatment is tailored to enhance your natural beauty.' 
    },
    { 
      icon: Shield, 
      title: 'Safe & Gentle', 
      desc: 'I use the latest techniques designed for skin health and long-lasting, beautiful results.' 
    },
    { 
      icon: Heart, 
      title: 'Confidence Every Day', 
      desc: 'Wake up feeling put together, ready to take on the world.' 
    },
    { 
      icon: Wallet, 
      title: 'Affordable in the Long Run', 
      desc: 'Save money on cosmetics and frequent touch-ups—one treatment lasts for years with minimal maintenance.' 
    }
  ];

  return (
    <section 
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ 
        backgroundColor: '#faf8f6',
        position: 'relative'
      }}
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ 
        backgroundImage: 'radial-gradient(circle, #c9a88a 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />
      
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.19, 1.0, 0.22, 1.0] }}
        >
          <h2
            className="text-4xl lg:text-5xl mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#2c2523',
              fontWeight: 600,
              letterSpacing: '0.01em'
            }}
          >
            Why Invest in Permanent Makeup?
          </h2>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-[1200px] mx-auto">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.1 + (index * 0.1),
                  ease: [0.19, 1.0, 0.22, 1.0]
                }}
                className="flex flex-col items-start gap-4"
              >
                {/* Icon */}
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(201, 168, 138, 0.1)' }}
                >
                  <IconComponent className="w-6 h-6" style={{ color: '#c9a88a' }} />
                </div>
                
                {/* Content */}
                <div>
                  <h4
                    className="text-lg lg:text-xl mb-2"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#2c2523',
                      fontWeight: 600
                    }}
                  >
                    {benefit.title}
                  </h4>
                  <p
                    className="text-sm lg:text-base leading-[1.7]"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b5f58',
                      fontWeight: 400
                    }}
                  >
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
