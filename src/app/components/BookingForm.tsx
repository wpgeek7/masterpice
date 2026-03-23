import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Mail, Phone, MessageSquare, Plus, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PrimaryButton } from './ui/PrimaryButton';

interface Service {
  serviceName: string;
  categoryName: string;
}

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialServices: Service[];
  onAddMore: () => void;
}

export function BookingForm({ isOpen, onClose, initialServices, onAddMore }: BookingFormProps) {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });

  // Update services when initialServices change
  useEffect(() => {
    setServices(initialServices);
  }, [initialServices]);

  const removeService = (index: number) => {
    setServices(services.filter((_, i) => i !== index));
  };

  const handleAddMore = () => {
    onAddMore();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (services.length === 0) {
      alert('Please select at least one service before submitting.');
      return;
    }
    
    // Handle form submission here
    console.log('Booking submitted:', { ...formData, services });
    // You can add your booking logic here
    alert(`Thank you for your booking request for ${services.length} service${services.length > 1 ? 's' : ''}! We will contact you shortly to confirm your appointment.`);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto rounded-2xl"
              style={{ backgroundColor: '#ffffff', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                onClick={onClose}
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                style={{ backgroundColor: 'rgb(245, 242, 239)' }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgb(201, 168, 138)' }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <X className="w-5 h-5" style={{ color: '#2b2520' }} />
              </motion.button>

              {/* Form Content */}
              <div className="p-8 lg:p-12">
                {/* Header */}
                <div className="mb-8">
                  <p 
                    className="text-[10px] uppercase tracking-[0.5em] mb-3" 
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#a39a93',
                      fontWeight: 400
                    }}
                  >
                    [ BOOK APPOINTMENT ]
                  </p>
                  <h2 
                    className="text-4xl lg:text-5xl mb-3" 
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: 600,
                      color: '#2b2520',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    Reserve your session
                  </h2>
                  
                  {/* Selected Services */}
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <p 
                        className="text-sm"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#6b6058',
                          fontWeight: 500
                        }}
                      >
                        Selected services ({services.length})
                      </p>
                      <motion.button
                        type="button"
                        onClick={handleAddMore}
                        className="flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-300"
                        style={{ 
                          backgroundColor: 'rgb(245, 242, 239)',
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: '12px',
                          fontWeight: 500,
                          color: '#2b2520'
                        }}
                        whileHover={{ backgroundColor: 'rgb(201, 168, 138)', color: '#ffffff' }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add more services
                      </motion.button>
                    </div>
                    
                    {services.length === 0 ? (
                      <div 
                        className="p-4 rounded-lg text-center"
                        style={{ backgroundColor: '#fef8f3', border: '1px dashed #c9a88a' }}
                      >
                        <p 
                          className="text-sm"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#a39a93',
                            fontWeight: 400
                          }}
                        >
                          No services selected. Click "Add more services" to choose.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {services.map((service, index) => (
                          <motion.div
                            key={`${service.categoryName}-${service.serviceName}-${index}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-center justify-between px-4 py-3 rounded-lg group"
                            style={{ backgroundColor: '#f5f2ef' }}
                          >
                            <div>
                              <p 
                                className="text-sm"
                                style={{ 
                                  fontFamily: "'Montserrat', sans-serif",
                                  color: '#2b2520',
                                  fontWeight: 500
                                }}
                              >
                                {service.serviceName}
                              </p>
                              <p 
                                className="text-xs"
                                style={{ 
                                  fontFamily: "'Montserrat', sans-serif",
                                  color: '#a39a93',
                                  fontWeight: 300
                                }}
                              >
                                {service.categoryName}
                              </p>
                            </div>
                            <motion.button
                              type="button"
                              onClick={() => removeService(index)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 rounded-full hover:bg-[rgba(201,168,138,0.2)]"
                              style={{ backgroundColor: 'rgba(201, 168, 138, 0.1)' }}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <Trash2 className="w-4 h-4" style={{ color: '#c9a88a' }} />
                            </motion.button>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label 
                      htmlFor="name" 
                      className="flex items-center gap-2 mb-2 text-sm"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#2b2520',
                        fontWeight: 500
                      }}
                    >
                      <User className="w-4 h-4" style={{ color: '#c9a88a' }} />
                      Full name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:border-[#c9a88a]"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        borderColor: '#e5e1dc',
                        backgroundColor: '#fafaf9'
                      }}
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label 
                      htmlFor="email" 
                      className="flex items-center gap-2 mb-2 text-sm"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#2b2520',
                        fontWeight: 500
                      }}
                    >
                      <Mail className="w-4 h-4" style={{ color: '#c9a88a' }} />
                      Email address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:border-[#c9a88a]"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        borderColor: '#e5e1dc',
                        backgroundColor: '#fafaf9'
                      }}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label 
                      htmlFor="phone" 
                      className="flex items-center gap-2 mb-2 text-sm"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#2b2520',
                        fontWeight: 500
                      }}
                    >
                      <Phone className="w-4 h-4" style={{ color: '#c9a88a' }} />
                      Phone number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:border-[#c9a88a]"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        borderColor: '#e5e1dc',
                        backgroundColor: '#fafaf9'
                      }}
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  {/* Date and Time */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label 
                        htmlFor="preferredDate" 
                        className="flex items-center gap-2 mb-2 text-sm"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#2b2520',
                          fontWeight: 500
                        }}
                      >
                        <Calendar className="w-4 h-4" style={{ color: '#c9a88a' }} />
                        Preferred date
                      </label>
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        required
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:border-[#c9a88a]"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          borderColor: '#e5e1dc',
                          backgroundColor: '#fafaf9'
                        }}
                      />
                    </div>

                    <div>
                      <label 
                        htmlFor="preferredTime" 
                        className="flex items-center gap-2 mb-2 text-sm"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#2b2520',
                          fontWeight: 500
                        }}
                      >
                        <Clock className="w-4 h-4" style={{ color: '#c9a88a' }} />
                        Preferred time
                      </label>
                      <input
                        type="time"
                        id="preferredTime"
                        name="preferredTime"
                        required
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:border-[#c9a88a]"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          borderColor: '#e5e1dc',
                          backgroundColor: '#fafaf9'
                        }}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label 
                      htmlFor="message" 
                      className="flex items-center gap-2 mb-2 text-sm"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        color: '#2b2520',
                        fontWeight: 500
                      }}
                    >
                      <MessageSquare className="w-4 h-4" style={{ color: '#c9a88a' }} />
                      Additional notes (optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:border-[#c9a88a] resize-none"
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        borderColor: '#e5e1dc',
                        backgroundColor: '#fafaf9'
                      }}
                      placeholder="Any special requests or questions?"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <PrimaryButton variant="filled" type="submit">
                      Submit booking request
                    </PrimaryButton>
                  </div>

                  <p 
                    className="text-xs text-center pt-2"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#a39a93',
                      fontWeight: 300
                    }}
                  >
                    We'll contact you within 24 hours to confirm your appointment
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}