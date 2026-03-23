import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Clock, Palette, Calendar } from 'lucide-react';

const milestones = [
  {
    icon: Clock,
    number: '01',
    title: 'Initial Healing',
    timeline: '7–14 days',
    period: 'Week 1-2',
    description: 'Brows will appear darker and bolder. Light scabbing and flaking are normal as your skin begins to heal.',
    details: ['Avoid water contact', 'Apply healing balm', 'No makeup']
  },
  {
    icon: Palette,
    number: '02',
    title: 'Color Settlement',
    timeline: '~4 weeks',
    period: 'Week 3-4',
    description: 'True pigment color emerges as healing completes. Brows soften to their intended shade and final shape.',
    details: ['Color stabilizes', 'Resume normal routine', 'Assess results']
  },
  {
    icon: Calendar,
    number: '03',
    title: 'Perfection Touch-Up',
    timeline: '4–8 weeks',
    period: 'Week 4-8',
    description: 'Fine-tune session to enhance density, adjust shape, and ensure long-lasting perfection.',
    details: ['Refine shape', 'Add density', 'Perfect symmetry']
  }
];

export function HealingAftercare() {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.9"],
    layoutEffect: false
  });

  const progressWidth = useTransform(scrollYProgress, [0.3, 0.8], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-14 lg:mb-16"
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
            [ RECOVERY TIMELINE ]
          </p>
          <h2 
            className="text-5xl lg:text-6xl mb-6" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '0.02em'
            }}
          >
            Healing + Aftercare
          </h2>
          <p
            className="text-base max-w-2xl mx-auto"
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              color: '#6b635c',
              fontWeight: 300,
              lineHeight: '1.8'
            }}
          >
            Your journey to perfect brows—a carefully designed healing process
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-6xl mx-auto">
          
          {/* Milestones Grid */}
          <div className="grid md:grid-cols-3 gap-16 lg:gap-8">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <motion.div
                  key={milestone.title}
                  className="relative"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.2,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                >
                  {/* Number Label */}
                  <motion.div
                    className="text-center mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.2, duration: 0.6 }}
                  >
                    <span
                      className="text-sm"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#c9a88a',
                        fontWeight: 700,
                        letterSpacing: '0.2em'
                      }}
                    >
                      {milestone.number}
                    </span>
                  </motion.div>

                  {/* Icon with gradient background */}
                  <motion.div 
                    className="flex justify-center mb-8"
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.7, 
                      delay: index * 0.2 + 0.3,
                      ease: [0.16, 1, 0.3, 1] 
                    }}
                  >
                    <div className="relative">
                      {/* Outer glow ring */}
                      <div 
                        className="absolute inset-0 rounded-full opacity-20"
                        style={{ 
                          background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                          filter: 'blur(12px)',
                          transform: 'scale(1.3)'
                        }}
                      />
                      {/* Main icon circle */}
                      <div 
                        className="relative w-24 h-24 rounded-full flex items-center justify-center"
                        style={{ 
                          background: 'linear-gradient(135deg, rgba(212, 175, 122, 0.1) 0%, rgba(201, 168, 138, 0.15) 50%, rgba(169, 129, 75, 0.1) 100%)',
                          border: '2px solid rgba(201, 168, 138, 0.3)'
                        }}
                      >
                        <Icon 
                          className="w-10 h-10" 
                          style={{ color: '#c9a88a' }}
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Content Card */}
                  <div className="text-center bg-white rounded-lg p-8 shadow-sm border border-gray-100">
                    {/* Period Badge */}
                    <div className="inline-block mb-4">
                      <span
                        className="text-xs px-4 py-1.5 rounded-full"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#A9814B',
                          fontWeight: 600,
                          letterSpacing: '0.1em',
                          backgroundColor: 'rgba(201, 168, 138, 0.08)'
                        }}
                      >
                        {milestone.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 
                      className="text-3xl mb-3"
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '0.01em'
                      }}
                    >
                      {milestone.title}
                    </h3>

                    {/* Timeline Duration */}
                    <p 
                      className="text-2xl mb-5"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#c9a88a',
                        fontWeight: 600,
                        letterSpacing: '0.02em'
                      }}
                    >
                      {milestone.timeline}
                    </p>

                    {/* Description */}
                    <p 
                      className="text-sm mb-6 leading-relaxed"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#6b635c',
                        fontWeight: 300,
                        lineHeight: '1.8'
                      }}
                    >
                      {milestone.description}
                    </p>

                    {/* Details List */}
                    <div className="pt-5 border-t border-gray-100">
                      <ul className="space-y-2.5">
                        {milestone.details.map((detail, detailIndex) => (
                          <motion.li
                            key={detailIndex}
                            className="flex items-center justify-center gap-2"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ 
                              delay: index * 0.2 + 0.4 + detailIndex * 0.1,
                              duration: 0.5
                            }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: '#c9a88a' }}
                            />
                            <span
                              className="text-xs"
                              style={{ 
                                fontFamily: "'Montserrat', sans-serif",
                                color: '#8b7f77',
                                fontWeight: 400
                              }}
                            >
                              {detail}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.button
            className="group relative px-14 py-5 rounded-full overflow-hidden"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#ffffff',
              border: '1px solid #c9a88a',
              backgroundColor: '#c9a88a',
              boxShadow: '0 4px 12px rgba(201, 168, 138, 0.15)'
            }}
            whileHover={{ 
              y: -8,
              boxShadow: '0 16px 40px rgba(201, 168, 138, 0.3)'
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            AFTERCARE GUIDE
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}