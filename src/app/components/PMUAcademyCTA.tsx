import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { GraduationCap, Award, Users, TrendingUp } from 'lucide-react';

export function PMUAcademyCTA() {
  const features = [
    {
      icon: GraduationCap,
      title: 'Professional Training',
      description: 'Comprehensive curriculum covering all PMU techniques'
    },
    {
      icon: Award,
      title: 'Certification',
      description: 'Industry-recognized certification upon completion'
    },
    {
      icon: Users,
      title: 'Hands-on Learning',
      description: 'Work with live models under expert guidance'
    },
    {
      icon: TrendingUp,
      title: 'Career Support',
      description: 'Build your business with ongoing mentorship'
    }
  ];

  return (
    <section 
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ 
        backgroundColor: '#ffffff',
        position: 'relative'
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Overline */}
            <div className="flex items-center gap-4">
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
                Build Your Career
              </p>
            </div>

            {/* Heading */}
            <h2
              className="text-4xl lg:text-5xl xl:text-6xl"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: '#2c2523',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                lineHeight: '1.15'
              }}
            >
              Join Our{' '}
              <span style={{ 
                background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                PMU Academy
              </span>
            </h2>

            {/* Description */}
            <p
              className="text-base lg:text-lg leading-[1.8]"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: '#6b5f58',
                fontWeight: 400
              }}
            >
              Ready to turn your passion for beauty into a thriving career? Our Permanent Makeup Academy offers comprehensive training, hands-on experience, and industry certification to launch your success.
            </p>

            {/* CTA Button */}
            <Link to="/pmu-school">
              <motion.button
                className="px-12 py-5 rounded-full"
                style={{ 
                  backgroundColor: '#c9a88a',
                  border: '1px solid #c9a88a',
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#ffffff',
                  fontWeight: 500,
                  fontSize: '14px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  boxShadow: '0 4px 12px rgba(201, 168, 138, 0.15)'
                }}
                whileHover={{ 
                  y: -8,
                  boxShadow: '0 16px 40px rgba(201, 168, 138, 0.3)'
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                Learn More About Training
              </motion.button>
            </Link>
          </motion.div>

          {/* Right - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.2 + (index * 0.1),
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="flex flex-col gap-4 p-6 rounded-xl"
                  style={{ 
                    backgroundColor: '#faf8f6',
                    border: '1px solid rgba(201, 168, 138, 0.1)'
                  }}
                >
                  {/* Icon */}
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(201, 168, 138, 0.15)' }}
                  >
                    <IconComponent className="w-6 h-6" style={{ color: '#c9a88a' }} />
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h4
                      className="text-lg mb-2"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#2c2523',
                        fontWeight: 600
                      }}
                    >
                      {feature.title}
                    </h4>
                    <p
                      className="text-sm leading-[1.7]"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#6b5f58',
                        fontWeight: 400
                      }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
