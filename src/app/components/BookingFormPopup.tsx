import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useState } from 'react';

interface BookingFormPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const services = [
  {
    name: 'Permanent Makeup',
    subServices: [
      'Lip Blush',
      'Eyeliner Tattoo',
      'Eyebrow Tattooing',
      'Beauty Mark',
      'Scalp Micropigmentation'
    ]
  },
  {
    name: 'Microblading',
    subServices: [
      'Classic Microblading',
      'Ombré Brows',
      'Combination Brows',
      'Powder Brows',
      'Microblading Touch-Up'
    ]
  },
  {
    name: 'Lash Services',
    subServices: [
      'Classic Lash Extensions',
      'Volume Lash Extensions',
      'Hybrid Lash Extensions',
      'Lash Lift & Tint',
      'Lash Removal'
    ]
  },
  {
    name: 'Brow Services',
    subServices: [
      'Brow Lamination',
      'Brow Tinting',
      'Brow Shaping & Waxing',
      'Brow Mapping',
      'Henna Brows'
    ]
  },
  {
    name: 'Facial Treatments',
    subServices: [
      'HydraFacial',
      'Chemical Peels',
      'Microdermabrasion',
      'LED Light Therapy',
      'Anti-Aging Facial',
      'Acne Treatment Facial'
    ]
  },
  {
    name: 'Body Treatments',
    subServices: [
      'Body Contouring',
      'Cellulite Reduction',
      'Laser Hair Removal',
      'Body Scrub & Polish',
      'Spray Tan'
    ]
  },
  {
    name: 'Makeup Services',
    subServices: [
      'Bridal Makeup',
      'Special Event Makeup',
      'Makeup Lesson',
      'Airbrush Makeup',
      'Natural Glam Makeup'
    ]
  },
  {
    name: 'Hair Services',
    subServices: [
      'Haircut & Style',
      'Hair Coloring',
      'Highlights & Balayage',
      'Hair Treatment',
      'Blowout & Styling',
      'Bridal Hair'
    ]
  },
  {
    name: 'Nail Services',
    subServices: [
      'Gel Manicure',
      'Classic Manicure',
      'Pedicure',
      'Nail Art',
      'Acrylic Nails',
      'Nail Removal'
    ]
  }
];

export function BookingFormPopup({ isOpen, onClose }: BookingFormPopupProps) {
  const [selectedService, setSelectedService] = useState('');
  const [selectedSubService, setSelectedSubService] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });

  const handleServiceChange = (serviceName: string) => {
    setSelectedService(serviceName);
    setSelectedSubService(''); // Reset sub-service when main service changes
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', {
      ...formData,
      service: selectedService,
      subService: selectedSubService
    });
    // Close popup after submission
    onClose();
  };

  const selectedServiceData = services.find(s => s.name === selectedService);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Popup Container */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6 md:p-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, ease: [0.19, 1.0, 0.22, 1.0] }}
                className="relative w-full max-w-4xl bg-[#f5f2ef] rounded-2xl shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="relative px-6 sm:px-8 md:px-10 py-6 sm:py-8 border-b border-[#c9a88a]/20">
                  <h2 
                    className="text-3xl sm:text-4xl md:text-5xl font-light text-center"
                    style={{ 
                      fontFamily: "'Cormorant Garamond', serif",
                      color: '#2b2520'
                    }}
                  >
                    Book Your Appointment
                  </h2>
                  <p 
                    className="text-center mt-2 text-sm sm:text-base"
                    style={{ 
                      fontFamily: "'Montserrat', sans-serif",
                      color: '#6b5f58',
                      letterSpacing: '0.05em'
                    }}
                  >
                    Select your service and preferred time
                  </p>

                  {/* Close Button */}
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
                    onClick={onClose}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full"
                    style={{
                      backgroundColor: 'transparent',
                      border: `1px solid #c9a88a`,
                      color: '#c9a88a',
                      cursor: 'pointer'
                    }}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Form Content */}
                <div className="px-6 sm:px-8 md:px-10 py-6 sm:py-8 max-h-[70vh] overflow-y-auto">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Service Selection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label 
                          className="block text-sm font-medium mb-3"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#2b2520',
                            letterSpacing: '0.05em'
                          }}
                        >
                          Select Service *
                        </label>
                        <select
                          value={selectedService}
                          onChange={(e) => handleServiceChange(e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-lg border transition-all duration-300"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: '#ffffff',
                            borderColor: '#c9a88a',
                            color: '#2b2520',
                            outline: 'none'
                          }}
                        >
                          <option value="">Choose a service...</option>
                          {services.map((service) => (
                            <option key={service.name} value={service.name}>
                              {service.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Sub-Service Selection */}
                      <div>
                        <label 
                          className="block text-sm font-medium mb-3"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#2b2520',
                            letterSpacing: '0.05em'
                          }}
                        >
                          Select Specific Treatment *
                        </label>
                        <select
                          value={selectedSubService}
                          onChange={(e) => setSelectedSubService(e.target.value)}
                          required
                          disabled={!selectedService}
                          className="w-full px-4 py-3 rounded-lg border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: '#ffffff',
                            borderColor: '#c9a88a',
                            color: '#2b2520',
                            outline: 'none'
                          }}
                        >
                          <option value="">Choose a treatment...</option>
                          {selectedServiceData?.subServices.map((subService) => (
                            <option key={subService} value={subService}>
                              {subService}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label 
                          className="block text-sm font-medium mb-3"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#2b2520',
                            letterSpacing: '0.05em'
                          }}
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-lg border transition-all duration-300"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: '#ffffff',
                            borderColor: '#c9a88a',
                            color: '#2b2520',
                            outline: 'none'
                          }}
                        />
                      </div>

                      <div>
                        <label 
                          className="block text-sm font-medium mb-3"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#2b2520',
                            letterSpacing: '0.05em'
                          }}
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-lg border transition-all duration-300"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: '#ffffff',
                            borderColor: '#c9a88a',
                            color: '#2b2520',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label 
                          className="block text-sm font-medium mb-3"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#2b2520',
                            letterSpacing: '0.05em'
                          }}
                        >
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          placeholder="(555) 123-4567"
                          className="w-full px-4 py-3 rounded-lg border transition-all duration-300"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: '#ffffff',
                            borderColor: '#c9a88a',
                            color: '#2b2520',
                            outline: 'none'
                          }}
                        />
                      </div>

                      <div>
                        <label 
                          className="block text-sm font-medium mb-3"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#2b2520',
                            letterSpacing: '0.05em'
                          }}
                        >
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-lg border transition-all duration-300"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: '#ffffff',
                            borderColor: '#c9a88a',
                            color: '#2b2520',
                            outline: 'none'
                          }}
                        />
                      </div>

                      <div>
                        <label 
                          className="block text-sm font-medium mb-3"
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#2b2520',
                            letterSpacing: '0.05em'
                          }}
                        >
                          Preferred Time *
                        </label>
                        <input
                          type="time"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-lg border transition-all duration-300"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                            backgroundColor: '#ffffff',
                            borderColor: '#c9a88a',
                            color: '#2b2520',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    {/* Additional Message */}
                    <div>
                      <label 
                        className="block text-sm font-medium mb-3"
                        style={{ 
                          fontFamily: "'Montserrat', sans-serif",
                          color: '#2b2520',
                          letterSpacing: '0.05em'
                        }}
                      >
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={4}
                        placeholder="Any special requests or information we should know?"
                        className="w-full px-4 py-3 rounded-lg border transition-all duration-300 resize-none"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          backgroundColor: '#ffffff',
                          borderColor: '#c9a88a',
                          color: '#2b2520',
                          outline: 'none'
                        }}
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-center pt-4">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.3, ease: [0.19, 1.0, 0.22, 1.0] }}
                        className="px-12 py-4 text-sm tracking-[0.15em] uppercase font-medium rounded-full"
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          backgroundColor: '#c9a88a',
                          color: '#ffffff',
                          border: 'none',
                          cursor: 'pointer',
                          letterSpacing: '0.15em'
                        }}
                      >
                        Confirm Booking
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
