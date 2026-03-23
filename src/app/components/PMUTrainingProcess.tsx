import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Users, Award, Sparkles, CheckCircle } from 'lucide-react';

const trainingSteps = [
  {
    step: '01',
    title: 'Fundamentals & Theory',
    description: 'Master color theory, skin anatomy, sanitation protocols, and permanent makeup foundations.',
    duration: 'Week 1-2',
    topics: ['Skin Anatomy', 'Color Theory', 'Sanitation & Safety', 'Tool Knowledge'],
    icon: BookOpen
  },
  {
    step: '02',
    title: 'Technique Training',
    description: 'Hands-on practice with microblading, powder brows, lip blush, and eyeliner techniques.',
    duration: 'Week 3-4',
    topics: ['Microblading Strokes', 'Powder Shading', 'Lip Techniques', 'Eyeliner Precision'],
    icon: Sparkles
  },
  {
    step: '03',
    title: 'Live Model Practice',
    description: 'Apply your skills on real clients under expert supervision and receive immediate feedback.',
    duration: 'Week 5-6',
    topics: ['Client Consultation', 'Design Mapping', 'Live Procedures', 'Aftercare Guidance'],
    icon: Users
  },
  {
    step: '04',
    title: 'Certification & Business',
    description: 'Final assessment, certification, and business training to launch your PMU career.',
    duration: 'Week 7-8',
    topics: ['Final Exam', 'Certification', 'Marketing Basics', 'Business Setup'],
    icon: GraduationCap
  }
];

export function PMUTrainingProcess() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ 
        backgroundImage: 'radial-gradient(circle, #c9a88a 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-24"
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
            [ TRAINING CURRICULUM ]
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
            Your Path to Mastery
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
            A comprehensive 8-week program designed to transform you from beginner<br />
            to certified PMU artist with confidence and expertise.
          </p>
        </motion.div>

        {/* Training Steps */}
        <div className="space-y-12 lg:space-y-16">
          {trainingSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  
                  {/* Left: Step Number & Icon */}
                  <div className="lg:col-span-3">
                    <div className="flex lg:flex-col items-center lg:items-start gap-6">
                      {/* Step Number */}
                      <motion.div
                        className="flex-shrink-0"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div 
                          className="w-20 h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center"
                          style={{ 
                            background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 100%)',
                            boxShadow: '0 4px 20px rgba(201, 168, 138, 0.3)'
                          }}
                        >
                          <span 
                            className="text-3xl lg:text-4xl"
                            style={{ 
                              fontFamily: "'Montserrat', sans-serif",
                              fontWeight: 600,
                              color: '#fff'
                            }}
                          >
                            {step.step}
                          </span>
                        </div>
                      </motion.div>

                      {/* Icon Badge */}
                      <motion.div
                        className="hidden lg:flex w-16 h-16 rounded-lg items-center justify-center"
                        style={{ backgroundColor: 'rgba(201, 168, 138, 0.15)' }}
                        whileHover={{ 
                          backgroundColor: 'rgba(201, 168, 138, 0.25)',
                          y: -4
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className="w-8 h-8" style={{ color: '#c9a88a' }} />
                      </motion.div>
                    </div>
                  </div>

                  {/* Right: Content */}
                  <div className="lg:col-span-9">
                    {/* Duration Badge */}
                    <motion.div
                      className="inline-block px-4 py-2 rounded-full mb-4"
                      style={{ 
                        backgroundColor: 'rgba(201, 168, 138, 0.1)',
                        border: '1px solid rgba(201, 168, 138, 0.4)'
                      }}
                    >
                      <p 
                        className="text-xs uppercase tracking-wider"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#A9814B',
                          fontWeight: 500
                        }}
                      >
                        {step.duration}
                      </p>
                    </motion.div>

                    {/* Title */}
                    <h3 
                      className="text-3xl lg:text-4xl mb-4"
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '0.02em'
                      }}
                    >
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p 
                      className="text-base lg:text-lg mb-6"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 300,
                        color: '#6b6058',
                        lineHeight: '1.8'
                      }}
                    >
                      {step.description}
                    </p>

                    {/* Topics Grid */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      {step.topics.map((topic, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-center gap-3 p-4 rounded-lg"
                          style={{ backgroundColor: '#fff' }}
                          whileHover={{ 
                            x: 4,
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <CheckCircle 
                            className="w-5 h-5 flex-shrink-0" 
                            style={{ color: '#c9a88a' }}
                          />
                          <p 
                            className="text-sm"
                            style={{ 
                              fontFamily: "'Montserrat', sans-serif",
                              color: '#2b2520',
                              fontWeight: 400
                            }}
                          >
                            {topic}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Separator Line (except for last item) */}
                {index < trainingSteps.length - 1 && (
                  <motion.div
                    className="mt-12 lg:mt-16 h-px mx-auto"
                    style={{ 
                      background: 'linear-gradient(90deg, transparent 0%, rgba(201, 168, 138, 0.3) 50%, transparent 100%)',
                      maxWidth: '80%'
                    }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}