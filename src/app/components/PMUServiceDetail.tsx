import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';

interface ServiceDetailContent {
  serviceName: string;
  categoryName: string;
  heroDescription: string;
  sections: {
    title: string;
    content: string | string[];
    isList?: boolean;
  }[];
  process?: {
    title: string;
    steps: { label: string; description: string }[];
  };
  aftercare?: {
    title: string;
    points: string[];
  };
  importantNotice?: string;
}

interface PMUServiceDetailProps {
  isOpen: boolean;
  onClose: () => void;
  serviceContent: ServiceDetailContent;
  onBookNow: () => void;
}

export function PMUServiceDetail({ isOpen, onClose, serviceContent, onBookNow }: PMUServiceDetailProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
              style={{ maxHeight: '95vh' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div
                className="sticky top-0 z-10 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-between gap-3"
                style={{
                  backgroundColor: '#faf8f6',
                  borderBottom: '1px solid rgba(201, 168, 138, 0.2)'
                }}
              >
                <div className="flex-1 min-w-0">
                  <p
                    className="text-xs uppercase tracking-[0.2em] mb-1"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#c9a88a',
                      fontWeight: 600
                    }}
                  >
                    {serviceContent.categoryName}
                  </p>
                  <h2
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 600,
                      color: '#2b2520',
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {serviceContent.serviceName}
                  </h2>
                </div>
                
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.05, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: 'rgba(201, 168, 138, 0.1)',
                    border: '1px solid rgba(201, 168, 138, 0.3)'
                  }}
                >
                  <X className="w-5 h-5" style={{ color: '#c9a88a' }} />
                </motion.button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6" style={{ flexGrow: 1 }}>
                {/* Hero Description */}
                <div className="mb-6 sm:mb-8">
                  <p
                    className="text-sm sm:text-base lg:text-lg leading-relaxed"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b5f58',
                      lineHeight: '1.8'
                    }}
                  >
                    {serviceContent.heroDescription}
                  </p>
                </div>

                {/* Sections */}
                {serviceContent.sections.map((section, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h3
                      className="text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {section.title}
                    </h3>
                    
                    {section.isList && Array.isArray(section.content) ? (
                      <ul className="space-y-3">
                        {section.content.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3"
                          >
                            <div
                              className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                              style={{ backgroundColor: '#c9a88a' }}
                            />
                            <p
                              className="text-sm lg:text-base leading-relaxed flex-1"
                              style={{
                                fontFamily: "'Montserrat', sans-serif",
                                color: '#6b5f58',
                                lineHeight: '1.8'
                              }}
                            >
                              {item}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        className="text-sm lg:text-base leading-relaxed"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#6b5f58',
                          lineHeight: '1.8'
                        }}
                      >
                        {section.content}
                      </p>
                    )}
                  </motion.div>
                ))}

                {/* Process */}
                {serviceContent.process && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mb-8"
                  >
                    <h3
                      className="text-xl lg:text-2xl mb-6"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {serviceContent.process.title}
                    </h3>
                    
                    <div className="space-y-4">
                      {serviceContent.process.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex gap-4 p-4 rounded-xl"
                          style={{ backgroundColor: '#faf8f6' }}
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: '#c9a88a' }}
                          >
                            <span
                              className="text-sm"
                              style={{
                                fontFamily: "'Montserrat', sans-serif",
                                fontWeight: 600,
                                color: '#ffffff'
                              }}
                            >
                              {idx + 1}
                            </span>
                          </div>
                          
                          <div className="flex-1">
                            <h4
                              className="text-base mb-1"
                              style={{
                                fontFamily: "'Montserrat', sans-serif",
                                fontWeight: 600,
                                color: '#2b2520'
                              }}
                            >
                              {step.label}
                            </h4>
                            <p
                              className="text-sm leading-relaxed"
                              style={{
                                fontFamily: "'Montserrat', sans-serif",
                                color: '#6b5f58',
                                lineHeight: '1.7'
                              }}
                            >
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Aftercare */}
                {serviceContent.aftercare && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mb-8"
                  >
                    <h3
                      className="text-xl lg:text-2xl mb-4"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 600,
                        color: '#2b2520',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {serviceContent.aftercare.title}
                    </h3>
                    
                    <ul className="space-y-3">
                      {serviceContent.aftercare.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3"
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                            style={{ backgroundColor: '#c9a88a' }}
                          />
                          <p
                            className="text-sm lg:text-base leading-relaxed flex-1"
                            style={{
                              fontFamily: "'Montserrat', sans-serif",
                              color: '#6b5f58',
                              lineHeight: '1.8'
                            }}
                          >
                            {point}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {/* Important Notice */}
                {serviceContent.importantNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="p-6 rounded-xl"
                    style={{
                      backgroundColor: 'rgba(201, 168, 138, 0.1)',
                      border: '1px solid rgba(201, 168, 138, 0.3)'
                    }}
                  >
                    <h4
                      className="text-base mb-3 uppercase tracking-[0.1em]"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        color: '#c9a88a'
                      }}
                    >
                      IMPORTANT!
                    </h4>
                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#6b5f58',
                        lineHeight: '1.8'
                      }}
                    >
                      {serviceContent.importantNotice}
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Footer with Book Now Button */}
              <div
                className="sticky bottom-0 px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4"
                style={{
                  backgroundColor: '#faf8f6',
                  borderTop: '1px solid rgba(201, 168, 138, 0.2)'
                }}
              >
                <p
                  className="text-sm text-center sm:text-left"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#6b5f58'
                  }}
                >
                  Ready to enhance your natural beauty?
                </p>
                <div className="flex-shrink-0">
                  <PrimaryButton variant="filled" onClick={onBookNow}>
                    Book Now
                  </PrimaryButton>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}