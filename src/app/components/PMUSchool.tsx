import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const courses = [
  {
    title: 'Microblading Mastery',
    duration: '5 Days',
    level: 'Beginner to Advanced',
    description: 'Comprehensive training in the art of microblading, from foundational techniques to advanced stroke patterns.'
  },
  {
    title: 'Powder Brows Certification',
    duration: '3 Days',
    level: 'Intermediate',
    description: 'Master the ombre and powder brow techniques for creating soft, natural-looking results.'
  },
  {
    title: 'Lip Blush Artistry',
    duration: '2 Days',
    level: 'Advanced',
    description: 'Advanced training in lip pigmentation, color theory, and achieving beautiful, long-lasting results.'
  }
];

export function PMUSchool() {
  return (
    <section 
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ position: 'relative' }}
    >
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="max-w-[900px] mx-auto text-center mb-20"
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
            [ EDUCATION & TRAINING ]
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
            PMU School
          </h2>
          <p 
            className="text-base lg:text-lg max-w-2xl mx-auto" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              color: '#6b6058',
              lineHeight: '1.9'
            }}
          >
            Transform your passion into a profession. Learn from an internationally certified artist with personalized training programs.
          </p>
        </motion.div>

        <div className="max-w-[1200px] mx-auto">

          {/* Courses */}
          <div className="space-y-6">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer"
              >
                <div 
                  className="relative p-8 lg:p-10 transition-all duration-500"
                  style={{ 
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(201, 168, 138, 0.4)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(169, 129, 75, 0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.4)';
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    {/* Left Side */}
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h3 
                          className="text-3xl lg:text-4xl" 
                          style={{ 
                            fontFamily: "'Cormorant Garamond', serif",
                            fontWeight: 600,
                            color: '#2b2520',
                            letterSpacing: '0.01em'
                          }}
                        >
                          {course.title}
                        </h3>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-5">
                        <span 
                          className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-full"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: 'rgba(201, 168, 138, 0.1)',
                            color: '#c9a88a',
                            fontWeight: 600
                          }}
                        >
                          {course.duration}
                        </span>
                        <span 
                          className="text-xs uppercase tracking-wider"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#a39a93',
                            fontWeight: 500
                          }}
                        >
                          {course.level}
                        </span>
                      </div>

                      <p 
                        className="text-base max-w-2xl" 
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          fontWeight: 300,
                          color: '#6b6058',
                          lineHeight: '1.8'
                        }}
                      >
                        {course.description}
                      </p>
                    </div>

                    {/* Right Side - CTA */}
                    <div className="flex items-center md:items-start">
                      <div 
                        className="flex items-center gap-2 transition-all duration-300 group-hover:gap-3"
                      >
                        <span 
                          className="text-xs uppercase tracking-wider"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#c9a88a',
                            fontWeight: 600
                          }}
                        >
                          Learn More
                        </span>
                        <ArrowRight className="w-4 h-4" style={{ color: '#c9a88a' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}