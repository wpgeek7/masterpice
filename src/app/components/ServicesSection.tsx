import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { SectionLabel } from './SectionLabel';

const services = [
  {
    title: 'Permanent Makeup',
    description: 'Lasting beauty artistry',
    benefits: ['Powder Brows', 'Ombré Brows', 'Lip Blush', 'Eyeliner'],
    image: 'https://images.unsplash.com/photo-1654374504608-67c4cfe65fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJtYW5lbnQlMjBtYWtldXAlMjBicm93cyUyMGxpcHN8ZW58MXx8fHwxNzcwMjAwODk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: true
  },
  {
    title: 'PMU & Tattoo Removal',
    description: 'Safe removal solutions',
    benefits: ['Safe Process', 'Laser Technology', 'Color Correction', 'Expert Care'],
    image: 'https://images.unsplash.com/photo-1753260724749-25110c0ce91c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNlciUyMHRhdHRvbyUyMHJlbW92YWwlMjBwcm9mZXNzaW9uYWwlMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzcwMjAwOTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    title: 'Kobido Facial Lifting Massage',
    description: 'Authentic Japanese Lifting Technique',
    benefits: ['Japanese Technique', 'Natural Lift', 'Deep Relaxation', 'Anti-aging'],
    image: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBtYXNzYWdlJTIwcmVsYXhhdGlvbiUyMHNwYSUyMGx1eHVyeXxlbnwxfHx8fDE3NzAyMDA5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    title: 'Facials & Anti-aging Treatments',
    description: 'Radiant skin rejuvenation',
    benefits: ['Skin Rejuvenation', 'Radiant Glow', 'Deep Cleansing', 'Youthful Skin'],
    image: 'https://images.unsplash.com/photo-1728949202468-c37fdbd76856?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYWNpYWwlMjBhbnRpJTIwYWdpbmclMjB0cmVhdG1lbnQlMjBzcGF8ZW58MXx8fHwxNzcwMjAwOTAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    title: 'Lash Lift & Brow Lamination',
    description: 'Natural eye enhancement',
    benefits: ['Natural Enhancement', 'Long-lasting', 'Low Maintenance', 'Perfect Shape'],
    image: 'https://images.unsplash.com/photo-1735151226446-1d364b4adc2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNoJTIwbGlmdCUyMGV5ZWxhc2glMjBleHRlbnNpb24lMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzcwMjAwOTAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    title: 'Scar, Stretch Marks Reduction',
    description: 'Advanced skin renewal',
    benefits: ['Skin Renewal', 'Texture Improvement', 'Advanced Treatment', 'Visible Results'],
    image: 'https://images.unsplash.com/photo-1679583156493-a87b85801837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luJTIwdHJlYXRtZW50JTIwc2NhciUyMHJlZHVjdGlvbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzAyMDA5MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    title: 'Permanent Makeup Academy',
    description: 'Professional training & certification',
    benefits: ['Professional Training', 'Certification', 'Hands-on Learning', 'Career Support'],
    image: 'https://images.unsplash.com/photo-1715848503054-4529763cd044?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBzY2hvb2wlMjB0cmFpbmluZyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzAyMDExNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: true
  },
  {
    title: 'Chemical & Herbal Peels',
    description: 'Smooth, even tone',
    benefits: ['Skin Resurfacing', 'Even Tone', 'Smooth Texture', 'Bright Complexion'],
    image: 'https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaWNhbCUyMHBlZWwlMjBmYWNpYWwlMjB0cmVhdG1lbnQlMjBsdXh1cnklMjBzcGF8ZW58MXx8fHwxNzcwMjAwOTAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    title: 'Body Treatments',
    description: 'Complete wellness & relaxation',
    benefits: ['Full Body Care', 'Skin Smoothing', 'Relaxation', 'Wellness'],
    image: 'https://images.unsplash.com/photo-1719858511928-94db73c8de67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcGElMjBib2R5JTIwdHJlYXRtZW50JTIwbWFzc2FnZSUyMHdlbGxuZXNzfGVufDF8fHx8MTc3MDIwMDkwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  }
];

interface ServiceCardProps {
  service: typeof services[0];
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isPMU = service.title === 'Permanent Makeup';
  const CardWrapper = isPMU ? Link : 'div';
  const wrapperProps = isPMU ? { to: '/services/permanent-makeup' } : {};
  
  // Row 1: index 0 (featured - spans 2)
  // Row 2: index 3, 4, 5 (all equal width, no spanning)
  // Row 3: index 6 (featured - spans 2)
  const shouldSpanTwo = service.featured;
  
  // Only show featured styling for actual featured cards
  const isFeatured = service.featured;

  // Scroll-based parallax for the card
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <motion.div
      ref={cardRef}
      className={`group cursor-pointer ${shouldSpanTwo ? 'md:col-span-2' : ''}`}
      style={{ position: 'relative' }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 1.2, 
        delay: index * 0.08, 
        ease: [0.19, 1.0, 0.22, 1.0] 
      }}
    >
      <CardWrapper {...wrapperProps} className="block h-full">
        {/* Card Container */}
        <div 
          className="relative overflow-hidden bg-white h-full rounded-2xl shadow-md"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Image Container - Responsive height */}
          <div className="relative overflow-hidden h-[320px] sm:h-[360px] md:h-[400px]">
            {/* Background Image with Parallax */}
            <motion.div 
              className="absolute inset-0"
              style={{ y: imageY }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
                style={{
                  transform: isHovered ? 'scale(1.15)' : 'scale(1.1)',
                  transition: 'transform 0.8s cubic-bezier(0.19, 1.0, 0.22, 1.0)'
                }}
              />
            </motion.div>

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <motion.div 
              className="absolute inset-0 bg-[#c9a88a]/0 group-hover:bg-[#c9a88a]/10 transition-all duration-700"
            />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 md:p-6 lg:p-8">
              {/* Content */}
              <div className="relative z-10">
                {/* Service Number */}
                <motion.div
                  className="mb-2 md:mb-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.6 }}
                >
                  <span 
                    className="text-xs tracking-[0.3em] uppercase"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 500,
                      color: '#c9a88a'
                    }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </motion.div>

                {/* Title and Arrow Container */}
                <div className="flex items-start md:items-center justify-between mb-2 gap-3 md:gap-4">
                  {/* Title */}
                  <motion.h3 
                    className="flex-1 break-words"
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: 600,
                      fontSize: isFeatured ? 'clamp(20px, 4vw, 28px)' : 'clamp(18px, 3.5vw, 22px)',
                      color: '#ffffff',
                      letterSpacing: '-0.01em',
                      lineHeight: '1.2'
                    }}
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.4, ease: [0.19, 1.0, 0.22, 1.0] }}
                  >
                    {service.title}
                  </motion.h3>

                  {/* Arrow Button - Always on Right */}
                  <motion.div
                    className="flex items-center gap-3 group/arrow flex-shrink-0"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.4, ease: [0.19, 1.0, 0.22, 1.0] }}
                  >
                    <motion.div
                      className="w-8 h-8 md:w-10 md:h-10 backdrop-blur-sm flex items-center justify-center rounded-full"
                      style={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        borderColor: 'rgba(255, 255, 255, 0.3)'
                      }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: '#c9a88a',
                        borderColor: '#c9a88a'
                      }}
                      transition={{ duration: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
                    >
                      <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 text-white" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Description */}
                <motion.p 
                  className="text-xs sm:text-sm opacity-90"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#ffffff',
                    lineHeight: '1.6'
                  }}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.4, ease: [0.19, 1.0, 0.22, 1.0], delay: 0.05 }}
                >
                  {service.description}
                </motion.p>
              </div>
            </div>
          </div>
        </div>
      </CardWrapper>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: '#f5f2ef', position: 'relative' }}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionLabel text="OUR SERVICES" />
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-7xl mb-6" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.3 }}
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b1f1a',
              letterSpacing: '-0.02em'
            }}
          >
            Transformative Beauty Services
          </motion.h2>
          <motion.p 
            className="text-base lg:text-lg max-w-3xl mx-auto" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.4 }}
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 300,
              color: '#6b6058',
              lineHeight: '1.8'
            }}
          >
            From permanent makeup to skincare, training, and wellness treatments.<br className="hidden sm:block" />
            Exceptional results crafted for your unique journey.
          </motion.p>
        </motion.div>

        {/* Services Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {/* Row 1: Big card (spans 2 on desktop) + 2 small cards */}
          <ServiceCard service={services[0]} index={0} />
          <ServiceCard service={services[1]} index={1} />
          <ServiceCard service={services[2]} index={2} />
          
          {/* Row 2: 3 equal cards spanning full width */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            <ServiceCard service={services[3]} index={3} />
            <ServiceCard service={services[4]} index={4} />
            <ServiceCard service={services[5]} index={5} />
          </div>
          
          {/* Row 3: Big card (spans 2 on desktop) + 2 small cards */}
          <ServiceCard service={services[6]} index={6} />
          <ServiceCard service={services[7]} index={7} />
          <ServiceCard service={services[8]} index={8} />
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-14 lg:mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.a
            href="#contact"
            className="inline-block px-8 md:px-12 py-4 md:py-5 rounded-full transition-all duration-300"
            style={{
              backgroundColor: '#c9a88a',
              color: '#ffffff',
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 500,
              fontSize: 'clamp(13px, 2.5vw, 15px)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              border: '1px solid #c9a88a',
              boxShadow: '0 4px 12px rgba(201, 168, 138, 0.15)'
            }}
            whileHover={{ 
              y: -8,
              boxShadow: '0 16px 40px rgba(201, 168, 138, 0.3)'
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 16px 40px rgba(201, 168, 138, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(201, 168, 138, 0.15)';
            }}
          >
            Book Your Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}