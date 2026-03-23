import { motion } from 'motion/react';
import { Star, MapPin, TrendingUp, Users } from 'lucide-react';

const alumniStories = [
  {
    name: 'Sarah Mitchell',
    location: 'Los Angeles, CA',
    achievement: 'Built a 6-figure PMU business within 18 months',
    story: 'After completing the training, I launched my own studio and now have a 3-month waitlist. The business strategies I learned were just as valuable as the technical skills.',
    stats: { clients: '500+', revenue: '$150K+', rating: '5.0' },
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop'
  },
  {
    name: 'Jennifer Lee',
    location: 'New York, NY',
    achievement: 'Award-winning PMU artist featured in Vogue',
    story: 'The precision techniques and color theory mastery I gained set me apart in a competitive market. I now train other artists and collaborate with celebrity makeup artists.',
    stats: { clients: '800+', revenue: '$200K+', rating: '5.0' },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop'
  },
  {
    name: 'Amanda Rodriguez',
    location: 'Miami, FL',
    achievement: 'Opened two successful PMU studios in under 2 years',
    story: 'The confidence I gained from hands-on training with real clients was invaluable. Now I employ 4 artists and serve hundreds of clients monthly across both locations.',
    stats: { clients: '1200+', revenue: '$300K+', rating: '5.0' },
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop'
  },
  {
    name: 'Olivia Chen',
    location: 'San Francisco, CA',
    achievement: 'Transitioned from corporate career to PMU artist',
    story: 'I left my 9-5 job and never looked back. The business training helped me build a sustainable practice that gives me creative freedom and work-life balance.',
    stats: { clients: '600+', revenue: '$180K+', rating: '5.0' },
    image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=400&fit=crop'
  },
  {
    name: 'Maria Santos',
    location: 'Chicago, IL',
    achievement: 'Industry educator and social media influencer',
    story: 'The comprehensive curriculum gave me the expertise to not only serve clients but also educate others. My Instagram following grew to 50K+ and I regularly speak at beauty conferences.',
    stats: { clients: '700+', revenue: '$220K+', rating: '5.0' },
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop'
  },
  {
    name: 'Rachel Thompson',
    location: 'Austin, TX',
    achievement: 'Youngest certified PMU artist to open a luxury studio',
    story: 'At 24, I opened my dream studio in downtown Austin. The mentorship and ongoing support from this program gave me the confidence to start young and succeed big.',
    stats: { clients: '450+', revenue: '$140K+', rating: '5.0' },
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop'
  }
];

export function PMUCurriculumSection() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      
      {/* Decorative Background Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02]">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#c9a88a] to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#d4af7a] to-transparent" />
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
            [ ALUMNI SUCCESS STORIES ]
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
            Where Our Graduates Are Now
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
            Real stories from real artists who transformed their careers and built<br />
            thriving PMU businesses after training with us.
          </p>
        </motion.div>

        {/* Curriculum Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {alumniStories.map((story, index) => {
            return (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="relative h-full rounded-2xl overflow-hidden group cursor-pointer"
                  style={{ 
                    backgroundColor: '#fafaf9',
                    border: '1px solid rgba(201, 168, 138, 0.35)'
                  }}
                  whileHover={{ 
                    y: -8,
                    backgroundColor: '#ffffff',
                    borderColor: '#c9a88a',
                    boxShadow: '0 12px 40px rgba(201, 168, 138, 0.15)'
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Profile Image */}
                  <div className="relative w-full h-64 overflow-hidden">
                    <motion.img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <div 
                      className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    {/* Location */}
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-4 h-4" style={{ color: '#c9a88a' }} />
                      <p 
                        className="text-xs uppercase tracking-wider"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#a39a93',
                          fontWeight: 500
                        }}
                      >
                        {story.location}
                      </p>
                    </div>

                    {/* Name */}
                    <h3 
                      className="text-2xl lg:text-3xl mb-3 group-hover:text-[#c9a88a] transition-colors duration-300"
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '0.01em',
                        lineHeight: '1.3'
                      }}
                    >
                      {story.name}
                    </h3>

                    {/* Achievement Badge */}
                    <div 
                      className="inline-block px-4 py-1.5 rounded-full mb-4"
                      style={{ 
                        backgroundColor: 'rgba(201, 168, 138, 0.1)',
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: '11px',
                        fontWeight: 500,
                        letterSpacing: '0.05em',
                        color: '#c9a88a'
                      }}
                    >
                      {story.achievement}
                    </div>

                    {/* Story */}
                    <p 
                      className="text-sm mb-6"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 300,
                        color: '#6b6058',
                        lineHeight: '1.8'
                      }}
                    >
                      "{story.story}"
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t" style={{ borderColor: 'rgba(201, 168, 138, 0.2)' }}>
                      <div>
                        <p 
                          className="text-lg mb-1"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 600,
                            color: '#c9a88a'
                          }}
                        >
                          {story.stats.clients}
                        </p>
                        <p 
                          className="text-[10px] uppercase tracking-wider"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#a39a93',
                            fontWeight: 400
                          }}
                        >
                          Clients
                        </p>
                      </div>
                      <div>
                        <p 
                          className="text-lg mb-1"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 600,
                            color: '#c9a88a'
                          }}
                        >
                          {story.stats.revenue}
                        </p>
                        <p 
                          className="text-[10px] uppercase tracking-wider"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#a39a93',
                            fontWeight: 400
                          }}
                        >
                          Revenue
                        </p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1 mb-1">
                          <Star className="w-4 h-4 fill-current" style={{ color: '#c9a88a' }} />
                          <p 
                            className="text-lg"
                            style={{ 
                              fontFamily: "'Montserrat', sans-serif",
                              fontWeight: 600,
                              color: '#c9a88a'
                            }}
                          >
                            {story.stats.rating}
                          </p>
                        </div>
                        <p 
                          className="text-[10px] uppercase tracking-wider"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#a39a93',
                            fontWeight: 400
                          }}
                        >
                          Rating
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Decorative Element */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 rounded-full"
                    style={{ 
                      backgroundColor: '#c9a88a',
                      width: '0%'
                    }}
                    whileHover={{ 
                      width: '100%'
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Decorative Text */}
        <motion.div
          className="text-center mt-20 lg:mt-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p 
            className="text-sm max-w-2xl mx-auto" 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#a39a93',
              lineHeight: '1.8'
            }}
          >
            Join hundreds of successful graduates who have transformed their passion<br />
            into thriving careers with our comprehensive PMU training program.
          </p>
        </motion.div>

      </div>
    </section>
  );
}