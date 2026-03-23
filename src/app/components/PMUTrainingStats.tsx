import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

const stats = [
  {
    number: 500,
    suffix: '+',
    label: 'Students Trained',
    description: 'Certified PMU artists worldwide'
  },
  {
    number: 98,
    suffix: '%',
    label: 'Success Rate',
    description: 'Students pass certification'
  },
  {
    number: 15,
    suffix: '+',
    label: 'Years Experience',
    description: 'Teaching permanent makeup'
  },
  {
    number: 12,
    suffix: '',
    label: 'Week Program',
    description: 'Comprehensive training curriculum'
  }
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const springCount = useSpring(count, { damping: 50, stiffness: 100 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isInView]);

  useEffect(() => {
    if (isInView) {
      const controls = count.set(target);
      return () => controls;
    }
  }, [isInView, target, count]);

  return (
    <div ref={ref}>
      <motion.span
        style={{ 
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(48px, 10vw, 80px)',
          fontWeight: 600,
          color: '#2b2520'
        }}
      >
        {useTransform(springCount, (latest) => Math.round(latest)).get()}
      </motion.span>
      <span
        style={{ 
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 'clamp(48px, 10vw, 80px)',
          fontWeight: 600,
          color: '#c9a88a'
        }}
      >
        {suffix}
      </span>
    </div>
  );
}

export function PMUTrainingStats() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          background: 'radial-gradient(circle at 30% 50%, #d4af7a 0%, transparent 50%), radial-gradient(circle at 70% 50%, #c9a88a 0%, transparent 50%)'
        }}
      />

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
            [ OUR ACHIEVEMENTS ]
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
            Training Excellence by the Numbers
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
            Our commitment to education has created a community of skilled,<br />
            confident, and successful permanent makeup artists.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="relative text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Decorative Circle Background */}
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-32 h-32 rounded-full opacity-10"
                style={{ 
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 100%)',
                  filter: 'blur(30px)'
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.1, 0.15, 0.1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
              />

              {/* Content Container */}
              <motion.div
                className="relative p-8 rounded-2xl"
                style={{ 
                  backgroundColor: 'rgba(245, 242, 239, 0.5)',
                  border: '1px solid rgba(201, 168, 138, 0.1)'
                }}
                whileHover={{ 
                  y: -8,
                  backgroundColor: 'rgb(245 242 239 / 0.8)',
                  borderColor: 'rgb(201 168 138 / 0.3)',
                  boxShadow: '0 12px 40px rgb(201 168 138 / 0.15)'
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Number */}
                <div className="mb-4">
                  <Counter target={stat.number} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <h3 
                  className="text-base lg:text-lg mb-2 uppercase tracking-wider"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    color: '#2b2520',
                    letterSpacing: '0.1em'
                  }}
                >
                  {stat.label}
                </h3>

                {/* Description */}
                <p 
                  className="text-sm"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#6b6058',
                    lineHeight: '1.6'
                  }}
                >
                  {stat.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div 
            className="inline-block px-8 py-4 rounded-full"
            style={{ 
              backgroundColor: 'rgba(201, 168, 138, 0.1)',
              border: '1px solid rgba(201, 168, 138, 0.2)'
            }}
          >
            <p 
              className="text-sm lg:text-base"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                color: '#2b2520',
                letterSpacing: '0.02em'
              }}
            >
              Join hundreds of successful graduates who are transforming lives through permanent makeup
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}