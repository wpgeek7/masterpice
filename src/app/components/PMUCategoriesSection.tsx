import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ChevronDown, Sparkles, Check } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';
import { BookingForm } from './BookingForm';
import { SectionLabel } from './SectionLabel';
import { PMUServiceDetail } from './PMUServiceDetail';
import { pmuServiceDetails } from '../data/pmuServiceDetails';
import lashEnhancementImage from 'figma:asset/234c8e4e39ea80854764cacd28ea3b449b38035b.png';
import lashLiftImage from 'figma:asset/c07bb9fdd7d920a08a445e750773bf9434baf942.png';
import lipNeutralizationImage from 'figma:asset/8cf45ca2c9a15ab779e884cfc1d480c711073bb0.png';
import shadedEyelinerImage from 'figma:asset/d76e7b44d3d6000dacb202c66a78785d0bbf2a3b.png';
import wingedLinerImage from 'figma:asset/f7db7175953b9f45bc099a8ca143ecc055842e44.png';
import powderBrowsImage from 'figma:asset/ec1eabc3ed934779b54a7fa70f9d64132eed32ce.png';
import ombreBrowsImage from 'figma:asset/ce3c0b4026245ae8a2eb4a0a17519105a8615e31.png';
import browsMainImage from 'figma:asset/0c636146a977f9cf663787877e3b93ca5eac789c.png';
import lipsMainImage from 'figma:asset/d31be00b1b75bbc751211235e698be72b89e6053.png';
import eyesMainImage from 'figma:asset/d8d598fa6ba3a46d2b98b4224fd3fe939b60c4ed.png';
import lipBlushImage from 'figma:asset/68c79e540d69de6498002f1a79a82f70416bb2a0.png';
import fullLipColorImage from 'figma:asset/6f32789acba5f06f2b72fa16e41bac7459f5486c.png';
import permanentEyelinerImage from 'figma:asset/dfbc024f0f376e3badada3b7e61469e498a7d680.png';

const pmuCategories = [
  {
    name: 'BROWS',
    description: 'Expertly crafted eyebrow enhancements',
    categoryImage: browsMainImage,
    subServices: [
      {
        name: 'Powder Brows',
        description: 'Soft, natural-looking brows with a subtle powdery finish. Modern semi-permanent technique creating a gentle, pixelated effect for perfectly filled-in brows without harsh lines.',
        benefits: ['Soft Natural Finish', 'Long-Lasting Results', 'Customized Style', 'Waterproof & Smudge-Proof'],
        image: powderBrowsImage
      },
      {
        name: 'Ombré Brows',
        description: 'Sleek, well-defined brows with a soft gradient effect. Structured yet elegant look with light, airy fronts transitioning to saturated, sculpted tails.',
        benefits: ['Elegant Gradient', 'Makeup-Inspired Look', 'Long-Lasting', 'Waterproof & Smudge-Proof'],
        image: ombreBrowsImage
      }
    ]
  },
  {
    name: 'LIPS',
    description: 'Luscious lip color and definition',
    categoryImage: lipsMainImage,
    subServices: [
      {
        name: 'Lip Blush',
        description: 'Perfectly tinted lips—soft, youthful, and beautifully enhanced without lipstick. Modern semi-permanent technique enhancing natural color, shape, and definition for a fresh, polished look.',
        benefits: ['Enhanced Color', 'Natural Fullness', 'Restores Color & Definition', 'Smudge-Proof & Low Maintenance'],
        image: lipBlushImage
      },
      {
        name: 'Lip Neutralization',
        description: 'Color correction for dark or discolored lips, creating smooth, balanced, naturally enhanced lip color. Specialized treatment to neutralize unwanted pigmentation and brighten your natural tone.',
        benefits: ['Color Correction', 'Even Tone', 'Brightens Lips', 'Natural Enhancement'],
        image: lipNeutralizationImage
      },
      {
        name: 'Full Lip Color',
        description: 'Bold, vibrant lip color for a statement look that lasts all day. Complete coverage with rich, saturated color for a defined bold lip.',
        benefits: ['Rich Pigment', 'Full Coverage', 'Bold Definition', 'All-Day Wear'],
        image: fullLipColorImage
      }
    ]
  },
  {
    name: 'EYES',
    description: 'Stunning eye enhancements',
    categoryImage: eyesMainImage,
    subServices: [
      {
        name: 'Permanent Eyeliner',
        description: 'Long-lasting, smudge-proof definition to enhance your natural beauty. Wake up every day with perfectly framed eyes in your choice of three expertly designed styles.',
        benefits: ['Effortless Beauty', 'Smudge-Proof & Waterproof', 'Customizable', 'Time-Saving'],
        image: permanentEyelinerImage
      },
      {
        name: 'Lash Enhancement',
        description: 'Subtle, natural look creating the illusion of fuller lashes by depositing pigment along the lash line. Ideal for soft definition without traditional eyeliner appearance.',
        benefits: ['Thicker Lashes', 'No Makeup Look', 'Waterproof', 'Low Maintenance'],
        image: lashEnhancementImage
      },
      {
        name: 'Classic Eyeliner',
        description: 'Timeless eyeliner look that defines and enhances the eyes. Sits just above the lash line, adding depth and intensity while maintaining a polished and elegant finish.',
        benefits: ['Classic Definition', 'Polished Look', 'Smudge-Proof', 'Elegant Finish'],
        image: wingedLinerImage
      },
      {
        name: 'Lash Lift',
        description: 'Natural lash enhancement that lifts and curls your lashes from the root. Semi-permanent treatment for beautifully lifted, voluminous lashes without extensions.',
        benefits: ['Natural Curl', 'Lifted Lashes', 'Long Lasting', 'Low Maintenance'],
        image: lashLiftImage
      },
      {
        name: 'Shaded Eyeliner',
        description: 'Softer, blended eyeliner look creating a delicate smoky effect that enhances your eyes without harsh lines. Perfect for a subtle, natural enhancement.',
        benefits: ['Smoky Effect', 'Soft & Blended', 'Natural Enhancement', 'Subtle Definition'],
        image: shadedEyelinerImage
      }
    ]
  }
];

export function PMUCategoriesSection() {
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null);
  const [bookingFormOpen, setBookingFormOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState<{ service: string; category: string }[]>([]);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedServiceForDetail, setSelectedServiceForDetail] = useState<string | null>(null);

  const toggleCategory = (index: number) => {
    setExpandedCategory(expandedCategory === index ? null : index);
  };

  const handleBookNow = (serviceName: string, categoryName: string) => {
    const newService = { service: serviceName, category: categoryName };
    
    // Check if we're adding to existing services or starting fresh
    if (selectedServices.length > 0 && !bookingFormOpen) {
      // We're adding to existing services
      const isDuplicate = selectedServices.some(
        s => s.service === serviceName && s.category === categoryName
      );
      
      if (!isDuplicate) {
        setSelectedServices([...selectedServices, newService]);
      }
    } else {
      // Starting a new booking
      setSelectedServices([newService]);
    }
    
    setBookingFormOpen(true);
  };

  const handleAddMoreServices = () => {
    // Close the booking form temporarily to let user select more services
    setBookingFormOpen(false);
  };

  const handleAddService = (serviceName: string, categoryName: string) => {
    // Add to existing services if booking form was open
    const newService = { service: serviceName, category: categoryName };
    const isDuplicate = selectedServices.some(
      s => s.service === serviceName && s.category === categoryName
    );
    
    if (!isDuplicate) {
      setSelectedServices([...selectedServices, newService]);
    }
    setBookingFormOpen(true);
  };

  const handleLearnMore = (serviceName: string) => {
    setSelectedServiceForDetail(serviceName);
    setDetailModalOpen(true);
  };

  const handleBookFromDetail = () => {
    if (selectedServiceForDetail) {
      const serviceDetail = pmuServiceDetails[selectedServiceForDetail as keyof typeof pmuServiceDetails];
      setDetailModalOpen(false);
      // Small delay to allow detail modal to close
      setTimeout(() => {
        handleBookNow(serviceDetail.serviceName, serviceDetail.categoryName);
      }, 300);
    }
  };

  // Helper function to check if a service is selected
  const isServiceSelected = (serviceName: string, categoryName: string) => {
    return selectedServices.some(
      s => s.service === serviceName && s.category === categoryName
    );
  };

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: '#faf8f6', position: 'relative' }}>
      
      {/* Booking Form Modal */}
      <BookingForm
        isOpen={bookingFormOpen}
        onClose={() => {
          setBookingFormOpen(false);
          setSelectedServices([]);
        }}
        initialServices={selectedServices.map(s => ({ serviceName: s.service, categoryName: s.category }))}
        onAddMore={handleAddMoreServices}
      />
      
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12" style={{ position: 'relative' }}>
        
        {/* Header */}
        <motion.div
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionLabel text="PERMANENT MAKEUP" />
          
          <h2 
            className="text-3xl md:text-5xl lg:text-7xl mb-6" 
            style={{ 
              fontFamily: "'Cormorant Garamond', serif", 
              fontWeight: 600,
              color: '#2b2520',
              letterSpacing: '-0.02em'
            }}
          >
            Artistry That Lasts
          </h2>
        </motion.div>

        {/* Categories */}
        <div className="space-y-4 max-w-[1200px] mx-auto" style={{ position: 'relative' }}>
          {pmuCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-2xl relative"
              style={{ backgroundColor: '#ffffff', boxShadow: '0 2px 20px rgba(0, 0, 0, 0.04)', position: 'relative' }}
            >
              {/* Category Header */}
              <motion.button
                onClick={() => toggleCategory(categoryIndex)}
                className="w-full block relative"
                whileHover={{ scale: 1.005 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ padding: 0, margin: 0, border: 'none', background: 'none' }}
              >
                <div 
                  className="relative h-[200px] sm:h-[240px] md:h-[280px] overflow-hidden"
                  style={{
                    borderRadius: expandedCategory === categoryIndex ? '16px 16px 0 0' : '16px'
                  }}
                >
                  <motion.img
                    src={category.categoryImage}
                    alt={category.name}
                    className="w-full h-full object-cover"
                    animate={{ 
                      scale: expandedCategory === categoryIndex ? 1.05 : 1,
                      filter: expandedCategory === categoryIndex ? 'brightness(0.9)' : 'brightness(1)'
                    }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.4) 50%, transparent 100%)'
                    }}
                  />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8">
                    <div className="flex items-end justify-between gap-3">
                      <div className="text-left">
                        <h3 
                          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-1 sm:mb-2 text-white" 
                          style={{ 
                            fontFamily: "'Cormorant Garamond', serif",
                            fontWeight: 600,
                            letterSpacing: '0.02em'
                          }}
                        >
                          {category.name}
                        </h3>
                        <p 
                          className="text-sm sm:text-base"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 300,
                            color: 'rgba(255, 255, 255, 0.9)'
                          }}
                        >
                          {category.description}
                        </p>
                      </div>
                      
                      <motion.div
                        animate={{ rotate: expandedCategory === categoryIndex ? 180 : 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-sm flex items-center justify-center"
                        style={{
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          border: '1px solid rgba(255, 255, 255, 0.3)'
                        }}
                      >
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.button>

              {/* Sub-Services */}
              <AnimatePresence initial={false}>
                {expandedCategory === categoryIndex && (
                  <motion.div
                    key={`${category.name}-content`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: 'auto', 
                      opacity: 1,
                      transition: {
                        height: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }
                      }
                    }}
                    exit={{ 
                      height: 0, 
                      opacity: 0,
                      transition: {
                        height: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                      }
                    }}
                    className="overflow-hidden"
                    style={{ willChange: 'height, opacity' }}
                  >
                    <div className="p-4 md:p-6 space-y-5">
                      {category.subServices.map((subService, subIndex) => {
                        const isSelected = isServiceSelected(subService.name, category.name);
                        
                        return (
                        <motion.div
                          key={subService.name}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ 
                            duration: 0.6, 
                            delay: subIndex * 0.06, 
                            ease: [0.16, 1, 0.3, 1] 
                          }}
                          className="group"
                        >
                          <div 
                            className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-6 items-start md:items-center p-3 md:p-4 rounded-xl transition-all duration-300"
                            style={{
                              border: isSelected ? '2px solid #c9a88a' : '2px solid transparent',
                              backgroundColor: isSelected ? 'rgba(201, 168, 138, 0.05)' : 'transparent'
                            }}
                          >
                            {/* Sub-Service Image */}
                            <motion.div 
                              className="relative h-[160px] md:h-[180px] rounded-xl overflow-hidden"
                              whileHover={{ scale: 1.02 }}
                              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <img
                                src={subService.image}
                                alt={subService.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                              />
                              
                              {/* Selected Badge */}
                              {isSelected && (
                                <motion.div
                                  className="absolute top-3 left-3 px-3 py-1.5 rounded-full flex items-center gap-1.5"
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                  style={{ backgroundColor: '#c9a88a' }}
                                >
                                  <Check className="w-3.5 h-3.5 text-white" />
                                  <span
                                    className="text-xs text-white"
                                    style={{
                                      fontFamily: "'Montserrat', sans-serif",
                                      fontWeight: 600
                                    }}
                                  >
                                    Selected
                                  </span>
                                </motion.div>
                              )}
                              
                              <motion.div 
                                className="absolute top-3 right-3"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ 
                                  duration: 0.5, 
                                  delay: 0.2 + subIndex * 0.08,
                                  ease: [0.16, 1, 0.3, 1]
                                }}
                              >
                                <div 
                                  className="w-8 h-8 rounded-full flex items-center justify-center"
                                  style={{ backgroundColor: 'rgba(201, 168, 138, 0.9)' }}
                                >
                                  <Sparkles className="w-4 h-4 text-white" />
                                </div>
                              </motion.div>
                            </motion.div>

                            {/* Sub-Service Content */}
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8">
                              <div className="flex-1 md:pr-6">
                                <h4 
                                  className="text-xl md:text-2xl mb-2 group-hover:text-[#c9a88a] transition-colors duration-300" 
                                  style={{ 
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 600,
                                    color: isSelected ? '#c9a88a' : '#2b2520',
                                    letterSpacing: '0.01em'
                                  }}
                                >
                                  {subService.name}
                                </h4>
                                <p 
                                  className="text-gray-600 mb-3 md:mb-4 leading-relaxed text-sm md:text-base"
                                  style={{ 
                                    fontFamily: "'Montserrat', sans-serif",
                                    fontSize: '14px',
                                    fontWeight: 300
                                  }}
                                >
                                  {subService.description}
                                </p>
                                
                                {/* Benefits */}
                                <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
                                  {subService.benefits.map((benefit, idx) => (
                                    <span
                                      key={idx}
                                      className="px-3 py-1.5 rounded-full text-sm"
                                      style={{
                                        backgroundColor: '#f5f2ef',
                                        fontFamily: "'Montserrat', sans-serif",
                                        fontSize: '11px',
                                        fontWeight: 400,
                                        color: '#6b6058',
                                        letterSpacing: '0.02em'
                                      }}
                                    >
                                      {benefit}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Book Now Button */}
                              <div className="flex-shrink-0 w-full md:w-auto md:pl-2 flex flex-col sm:flex-row gap-2">
                                {/* Learn More Button - only show for services with details */}
                                {pmuServiceDetails[subService.name as keyof typeof pmuServiceDetails] && (
                                  <motion.button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleLearnMore(subService.name);
                                    }}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ duration: 0.3 }}
                                    className="px-6 py-3 rounded-full text-sm"
                                    style={{
                                      fontFamily: "'Montserrat', sans-serif",
                                      fontWeight: 500,
                                      color: '#c9a88a',
                                      border: '2px solid #c9a88a',
                                      backgroundColor: 'transparent'
                                    }}
                                  >
                                    Learn More
                                  </motion.button>
                                )}
                                
                                <PrimaryButton 
                                  variant="filled"
                                  onClick={() => {
                                    if (bookingFormOpen) {
                                      handleAddService(subService.name, category.name);
                                    } else {
                                      handleBookNow(subService.name, category.name);
                                    }
                                  }}
                                >
                                  {isSelected ? (bookingFormOpen ? 'Added ✓' : 'Selected ✓') : (bookingFormOpen ? 'Add to booking' : 'Book now')}
                                </PrimaryButton>
                              </div>
                            </div>
                          </div>

                          {/* Divider */}
                          {subIndex < category.subServices.length - 1 && (
                            <div 
                              className="mt-5 h-px" 
                              style={{ backgroundColor: 'rgba(201, 168, 138, 0.2)' }}
                            />
                          )}
                        </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedServiceForDetail && pmuServiceDetails[selectedServiceForDetail as keyof typeof pmuServiceDetails] && (
        <PMUServiceDetail
          isOpen={detailModalOpen}
          onClose={() => {
            setDetailModalOpen(false);
            setSelectedServiceForDetail(null);
          }}
          serviceContent={pmuServiceDetails[selectedServiceForDetail as keyof typeof pmuServiceDetails]}
          onBookNow={handleBookFromDetail}
        />
      )}

    </section>
  );
}