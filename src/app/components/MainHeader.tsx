import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImage from 'figma:asset/54406c1222f99dc6689e397d0608fb3a79b7569e.png';

export function MainHeader() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const services = [
    'Permanent Makeup',
    'PMU & Tattoo Removal',
    'Scar, Stretch Marks Reduction',
    'Kobido Facial Lifting Massage',
    'Lash Lift & Brow Lamination',
    'Facials & Anti-aging treatments',
    'Chemical & Herbal Peels',
    'Body Treatments'
  ];

  const getServiceLink = (service: string) => {
    if (service === 'Permanent Makeup') {
      return '/services/permanent-makeup';
    }
    // For other services, scroll to section on homepage
    return `/#${service.toLowerCase().replace(/ /g, '-')}`;
  };

  return (
    <motion.header 
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0 }}
      className="border-b border-gray-100 py-3 md:py-4 px-4 md:px-8 sticky top-0 z-50 shadow-sm"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(12px)'
      }}
    >
      <div className="max-w-[1500px] mx-auto flex items-center justify-between">
        
        {/* Left - Logo */}
        <Link to="/">
          <motion.div 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src={logoImage} 
              alt="Masterpiece Logo" 
              className="h-12 md:h-16 w-auto object-contain"
              style={{ imageRendering: 'high-quality' }}
            />
          </motion.div>
        </Link>

        {/* Desktop - Navigation and Icons */}
        <div className="hidden lg:flex items-center gap-12">
          {/* Navigation */}
          <nav className="flex items-center gap-12">
            <Link to="/">
              <motion.span 
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="text-[12px] hover:opacity-80 transition-all duration-300 tracking-[0.18em] font-semibold relative group"
                style={{ 
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                HOME
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#c9a88a] to-[#A9814B] group-hover:w-full transition-all duration-300"></span>
              </motion.span>
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <motion.button
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="text-[12px] hover:opacity-80 transition-all duration-300 tracking-[0.18em] font-semibold relative group flex items-center gap-1"
                style={{ 
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                SERVICES
                <ChevronDown className="w-3 h-3 text-[#c9a88a]" />
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#c9a88a] to-[#A9814B] group-hover:w-full transition-all duration-300"></span>
              </motion.button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden"
                    style={{ minWidth: '280px' }}
                  >
                    {services.map((service, index) => (
                      <motion.a
                        key={service}
                        href={getServiceLink(service)}
                        className="block px-6 py-3 text-[11px] tracking-[0.15em] font-medium transition-colors hover:bg-[#faf8f6] whitespace-nowrap"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#2b2520'
                        }}
                        whileHover={{ 
                          x: 4,
                          color: '#c9a88a'
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {service}
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <Link to="/about">
              <motion.span 
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="text-[12px] hover:opacity-80 transition-all duration-300 tracking-[0.18em] font-semibold relative group"
                style={{ 
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                ABOUT
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#c9a88a] to-[#A9814B] group-hover:w-full transition-all duration-300"></span>
              </motion.span>
            </Link>
            <Link to="/pmu-school">
              <motion.span 
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="text-[12px] hover:opacity-80 transition-all duration-300 tracking-[0.18em] font-semibold relative group"
                style={{ 
                  background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                PMU ACADEMY
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#c9a88a] to-[#A9814B] group-hover:w-full transition-all duration-300"></span>
              </motion.span>
            </Link>
            <a href="tel:5862010070">
              <motion.div
                whileHover={{ 
                  y: -4,
                  backgroundColor: '#A9814B',
                  boxShadow: '0 8px 24px rgba(201, 168, 138, 0.4)'
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="px-6 py-3 rounded-full flex items-center gap-2"
                style={{ 
                  backgroundColor: '#c9a88a',
                  boxShadow: '0 4px 12px rgba(201, 168, 138, 0.25)'
                }}
              >
                <svg className="w-4 h-4" style={{ color: '#ffffff' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span 
                  className="text-[11px] font-semibold tracking-[0.12em]"
                  style={{ 
                    color: '#ffffff',
                    fontFamily: "'Montserrat', sans-serif"
                  }}
                >
                  (586) 201-0070
                </span>
              </motion.div>
            </a>
          </nav>
        </div>

        {/* Mobile - Phone Number and Menu Button */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Mobile Phone Number */}
          <a href="tel:5862010070">
            <motion.div
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="px-4 py-2 rounded-full flex items-center gap-2"
              style={{ 
                backgroundColor: '#c9a88a',
                boxShadow: '0 2px 8px rgba(201, 168, 138, 0.2)'
              }}
            >
              <svg className="w-3.5 h-3.5" style={{ color: '#ffffff' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span 
                className="text-[10px] font-semibold tracking-[0.1em]"
                style={{ 
                  color: '#ffffff',
                  fontFamily: "'Montserrat', sans-serif"
                }}
              >
                (586) 201-0070
              </span>
            </motion.div>
          </a>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="text-[#c9a88a] hover:opacity-70 transition-colors"
            aria-label="Menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden"
          >
            <nav className="flex flex-col items-center gap-6 py-8 border-t border-gray-100 mt-4">
              <Link to="/">
                <motion.span 
                  className="text-[11px] tracking-[0.18em] font-semibold"
                  style={{ 
                    background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  HOME
                </motion.span>
              </Link>

              {/* Services List */}
              <div className="flex flex-col items-center gap-3">
                <span 
                  className="text-[11px] tracking-[0.18em] font-semibold"
                  style={{ 
                    background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  SERVICES
                </span>
                {services.map((service) => (
                  <a
                    key={service}
                    href={getServiceLink(service)}
                    className="text-[10px] tracking-[0.15em] font-medium text-gray-600"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {service}
                  </a>
                ))}
              </div>
              
              <Link to="/about">
                <motion.span 
                  className="text-[11px] tracking-[0.18em] font-semibold"
                  style={{ 
                    background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  ABOUT
                </motion.span>
              </Link>
              <Link to="/pmu-school">
                <motion.span 
                  className="text-[11px] tracking-[0.18em] font-semibold"
                  style={{ 
                    background: 'linear-gradient(135deg, #d4af7a 0%, #c9a88a 50%, #A9814B 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  PMU ACADEMY
                </motion.span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}