import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

// Eye Icon for Eyelash Extensions
const EyeIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Eye outline */}
    <path d="M8 24C8 24 12 18 20 18C28 18 32 24 32 24C32 24 28 30 20 30C12 30 8 24 8 24Z" 
          stroke="#c9a88a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    
    {/* Eyelashes */}
    <path d="M10 20L8 16M14 18L14 14M18 18L18 14M22 18L22 14M26 18L26 14M30 20L32 16" 
          stroke="#c9a88a" strokeWidth="1.5" strokeLinecap="round"/>
    
    {/* Mascara brush */}
    <path d="M38 38L48 28M40 40L50 30" 
          stroke="#c9a88a" strokeWidth="2" strokeLinecap="round"/>
    <rect x="46" y="26" width="8" height="3" rx="1.5" 
          transform="rotate(45 48 28)" stroke="#c9a88a" strokeWidth="1.5" fill="none"/>
    
    {/* Sparkles */}
    <path d="M42 18L43 20L42 22L41 20L42 18Z" fill="#c9a88a"/>
    <path d="M52 24L53 26L52 28L51 26L52 24Z" fill="#c9a88a"/>
    <path d="M10 38L11 40L10 42L9 40L10 38Z" fill="#c9a88a"/>
  </svg>
);

// Eyebrow Icon for Microblading
const EyebrowIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 35C17 28 24 25 32 25C40 25 47 28 52 35" 
          stroke="#c9a88a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 33L15 28M20 31L19 26M24 30L24 25M28 29L28 24M32 29L32 24M36 29L36 24M40 30L40 25M44 31L45 26M48 33L49 28" 
          stroke="#c9a88a" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

// Lips Icon for Permanent Makeup
const LipsIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 30C20 27 26 25 32 25C38 25 44 27 48 30C45 33 40 35 32 35C24 35 19 33 16 30Z" 
          stroke="#c9a88a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 35C20 40 26 42 32 42C38 42 44 40 48 35" 
          stroke="#c9a88a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M32 25C30 27 28 28 26 30C28 28 30 27 32 25ZM32 25C34 27 36 28 38 30C36 28 34 27 32 25Z" 
          stroke="#c9a88a" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M16 35C20 37 26 38 32 38C38 38 44 37 48 35" 
          stroke="#c9a88a" strokeWidth="0.8" strokeLinecap="round"/>
  </svg>
);

export function ServicesCards() {
  const services = [
    {
      icon: <EyeIcon />,
      title: "Eyelash extensions",
      description: "Enhance your natural beauty with premium, lightweight lash extensions that create a stunning, long-lasting look."
    },
    {
      icon: <EyebrowIcon />,
      title: "Microblading",
      description: "Achieve perfectly shaped, natural-looking brows with our precision microblading technique that lasts for months."
    },
    {
      icon: <LipsIcon />,
      title: "Permanent makeup",
      description: "Wake up beautiful with semi-permanent makeup solutions that enhance your features with effortless elegance."
    }
  ];

  return (
    <section className="py-28 bg-gradient-to-b from-white to-[#faf8f5]" style={{ position: 'relative' }}>
      <div className="max-w-[1300px] mx-auto px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[1px] bg-[#c9a88a] mx-auto mb-6"
          />
          <h2 className="text-5xl text-[#A9814B] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}>
            Our Services
          </h2>
          <p className="text-sm tracking-[0.2em] text-[#A9814B] font-light">
            ELEVATE YOUR BEAUTY
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group text-center relative"
            >
              {/* Decorative background on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#c9a88a]/5 to-[#A9814B]/8 opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10 rounded-lg transform group-hover:scale-105" />
              
              {/* Icon with animation */}
              <motion.div 
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
                className="mb-8 flex justify-center"
              >
                <div className="relative">
                  {service.icon}
                  {/* Decorative circle behind icon */}
                  <div className="absolute inset-0 -z-10 bg-[#c9a88a]/5 rounded-full scale-150 group-hover:scale-[1.8] transition-transform duration-500" />
                </div>
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl text-[#A9814B] mb-4 group-hover:text-[#c9a88a] transition-colors duration-300" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
                {service.title}
              </h3>

              {/* Decorative divider */}
              <div className="w-12 h-[1px] bg-gray-300 mx-auto mb-5 group-hover:w-20 group-hover:bg-[#c9a88a] transition-all duration-300" />

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed mb-8 px-4 font-light">
                {service.description}
              </p>

              {/* Book Now Link */}
              <motion.a
                whileHover={{ x: 5 }}
                href="#"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-gray-900 hover:text-[#c9a88a] transition-all duration-300 font-medium group/link"
              >
                <span>BOOK NOW</span>
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}