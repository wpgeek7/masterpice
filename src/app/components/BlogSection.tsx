import { motion } from 'motion/react';
import { Calendar, ArrowRight, Clock } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'The Art of Permanent Makeup: What You Need to Know',
    excerpt: 'Discover the latest techniques and trends in permanent makeup artistry, from microblading to powder brows.',
    date: 'January 8, 2026',
    readTime: '5 min read',
    category: 'Permanent Makeup',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=600&fit=crop'
  },
  {
    id: 2,
    title: 'Kobido Facial Lifting Massage: Ancient Japanese Beauty Secret',
    excerpt: 'Learn about the transformative benefits of this authentic Japanese lifting massage technique for radiant, youthful skin.',
    date: 'December 28, 2025',
    readTime: '4 min read',
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&h=600&fit=crop'
  },
  {
    id: 3,
    title: 'Microneedling vs. Chemical Peels: Which is Right for You?',
    excerpt: 'A comprehensive guide to understanding these powerful skin rejuvenation treatments and their unique benefits.',
    date: 'December 15, 2025',
    readTime: '6 min read',
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop'
  },
  {
    id: 4,
    title: 'Building Your Perfect Skincare Routine',
    excerpt: 'Expert guidance on creating a customized skincare regimen that works for your unique skin type and concerns.',
    date: 'December 2, 2025',
    readTime: '7 min read',
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1616750819574-7e38aa8046fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHJvdXRpbmUlMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjgyODE3MTR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    title: 'The Ultimate Guide to Anti-Aging Treatments',
    excerpt: 'Explore cutting-edge anti-aging solutions, from advanced facials to innovative body treatments that turn back time.',
    date: 'November 18, 2025',
    readTime: '8 min read',
    category: 'Anti-Aging',
    image: 'https://images.unsplash.com/photo-1664549760921-2198b054a592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB0cmVhdG1lbnQlMjBzcGF8ZW58MXx8fHwxNzY4MjE4NTkzfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    title: 'Facial Massage Techniques for Glowing Skin',
    excerpt: 'Master professional facial massage methods to boost circulation, reduce tension, and achieve naturally radiant skin.',
    date: 'November 5, 2025',
    readTime: '5 min read',
    category: 'Beauty Treatments',
    image: 'https://images.unsplash.com/photo-1757689373248-a6cd07328ba5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBtYXNzYWdlJTIwdHJlYXRtZW50fGVufDF8fHx8MTc2ODI4NDczN3ww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function BlogSection({ backgroundColor = '#f5f2ef', limit }: { backgroundColor?: string; limit?: number }) {
  // Determine which posts to display based on limit prop
  const displayedPosts = limit ? blogPosts.slice(0, limit) : blogPosts;

  return (
    <section 
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor, position: 'relative' }}
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ 
        backgroundImage: 'radial-gradient(circle, #c9a88a 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-[1200px] mx-auto">
          {displayedPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-lg mb-6" style={{ aspectRatio: '4/3' }}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{ backgroundColor: '#c9a88a' }}
                />
                
                {/* Category Badge */}
                <div 
                  className="absolute top-4 left-4 px-3 py-1.5 rounded-full backdrop-blur-sm"
                  style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(201, 168, 138, 0.3)'
                  }}
                >
                  <p 
                    className="text-[10px] uppercase tracking-wider" 
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#c9a88a',
                      fontWeight: 600
                    }}
                  >
                    {post.category}
                  </p>
                </div>
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" style={{ color: '#a39a93' }} />
                  <p 
                    className="text-xs" 
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#a39a93',
                      fontWeight: 400
                    }}
                  >
                    {post.date}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" style={{ color: '#a39a93' }} />
                  <p 
                    className="text-xs" 
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#a39a93',
                      fontWeight: 400
                    }}
                  >
                    {post.readTime}
                  </p>
                </div>
              </div>

              {/* Title */}
              <h3 
                className="text-2xl mb-3 group-hover:opacity-70 transition-opacity duration-300" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  color: '#2b2520',
                  letterSpacing: '0.01em',
                  lineHeight: '1.3'
                }}
              >
                {post.title}
              </h3>

              {/* Excerpt */}
              <p 
                className="text-sm mb-4" 
                style={{ 
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 300,
                  color: '#6b6058',
                  lineHeight: '1.7'
                }}
              >
                {post.excerpt}
              </p>

              {/* Read More Link */}
              <div className="flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                <p 
                  className="text-xs uppercase tracking-wider" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#c9a88a',
                    fontWeight: 600
                  }}
                >
                  Read Article
                </p>
                <ArrowRight className="w-4 h-4" style={{ color: '#c9a88a' }} />
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            className="group relative px-10 py-4 overflow-hidden rounded-full transition-all duration-300"
            style={{ 
              backgroundColor: '#c9a88a',
              border: '1px solid #c9a88a',
              boxShadow: '0 4px 12px rgba(201, 168, 138, 0.15)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 16px 40px rgba(201, 168, 138, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(201, 168, 138, 0.15)';
            }}
          >
            <span 
              className="relative z-10 text-sm uppercase tracking-wider transition-colors duration-300"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                color: '#ffffff',
                fontWeight: 500
              }}
            >
              View All Articles
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}