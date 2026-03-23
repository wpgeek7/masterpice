import { motion } from 'motion/react';
import { Sparkles, Heart, Palette } from 'lucide-react';
import { SectionLabel } from './SectionLabel';

const pmuServices = [
  {
    icon: Sparkles,
    title: 'Brows',
    subtitle: 'Perfectly shaped & defined',
    techniques: ['Nanoblading', 'Powder Brows', 'Ombré Brows', 'Combination Brows'],
    image: 'https://images.unsplash.com/photo-1654403868650-b67027f3627f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJtYW5lbnQlMjBtYWtldXAlMjBiZWF1dHl8ZW58MXx8fHwxNzY4MDQxNjg1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Heart,
    title: 'Lips',
    subtitle: 'Natural color & fullness',
    techniques: ['Lip Blush', 'Full Lip Color', 'Lip Neutralization', 'Lip Contour'],
    image: 'https://images.unsplash.com/photo-1584143257538-919201cd4750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjBibHVzaCUyMHRhdHRvb3xlbnwxfHx8fDE3NjgwNDYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Palette,
    title: 'Corrections',
    subtitle: 'Refinement & enhancement',
    techniques: ['Color Correction', 'Shape Adjustment', 'Scar Camouflage', 'PMU Removal'],
    image: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBtYWtldXAlMjBhcnRpc3R8ZW58MXx8fHwxNzY4MDQ2MDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function PMUServicesGrid() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{ 
        backgroundImage: 'radial-gradient(circle, #c9a88a 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionLabel text="PERMANENT MAKEUP SERVICES" />
          
          <h2 
            className="text-5xl lg:text-6xl mb-6" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '-0.02em'
            }}
          >
            Transform Your Beauty Routine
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
            Wake up with perfectly enhanced features. Our permanent makeup services deliver natural-looking, long-lasting results tailored to your unique beauty.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {pmuServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer"
              >
                {/* Card */}
                <div className="relative overflow-hidden bg-white rounded-lg shadow-sm hover:shadow-2xl transition-all duration-700">
                  
                  {/* Image */}
                  <div className="relative h-[420px] overflow-hidden">
                    <motion.img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Icon Badge */}
                    <div 
                      className="absolute top-6 left-6 w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-500 group-hover:scale-110"
                      style={{ 
                        backgroundColor: 'rgba(201, 168, 138, 0.9)',
                        boxShadow: '0 8px 24px rgba(169, 129, 75, 0.3)'
                      }}
                    >
                      <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 
                      className="text-3xl mb-2" 
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520'
                      }}
                    >
                      {service.title}
                    </h3>
                    <p 
                      className="text-sm mb-6" 
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#c9a88a',
                        fontWeight: 400,
                        letterSpacing: '0.05em'
                      }}
                    >
                      {service.subtitle}
                    </p>

                    {/* Techniques List */}
                    <div className="space-y-3">
                      {service.techniques.map((technique, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-center gap-3 opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 0.9, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: idx * 0.1 }}
                        >
                          <div 
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: '#c9a88a' }}
                          />
                          <span 
                            className="text-sm" 
                            style={{ 
                              fontFamily: "'Montserrat', sans-serif",
                              color: '#6b6058',
                              fontWeight: 300
                            }}
                          >
                            {technique}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Hover Accent */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1"
                    style={{ 
                      background: 'linear-gradient(90deg, #d4af7a, #c9a88a, #A9814B)'
                    }}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}