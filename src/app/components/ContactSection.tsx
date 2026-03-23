import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Send } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';
import { SectionLabel } from './SectionLabel';

const contactInfo = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '(586) 201-0070',
    subtext: 'Mon - Sat, 9am - 6pm'
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'Book Appointment',
    subtext: 'We reply within 24hrs'
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Sterling Heights, MI',
    subtext: 'Metro Detroit Area'
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon - Sat',
    subtext: '9:00 AM - 6:00 PM'
  }
];

const socialLinks = [
  { icon: Instagram, label: 'Instagram', handle: '@yourstudio' },
  { icon: Facebook, label: 'Facebook', handle: '/yourstudio' }
];

export function ContactSection() {
  return (
    <section 
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: '#ffffff', position: 'relative' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ 
        backgroundImage: 'radial-gradient(circle, #c9a88a 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">

        <div className="max-w-[1200px] mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20 w-full">
            <div className="flex justify-center w-full">
              <SectionLabel text="GET IN TOUCH" />
            </div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl lg:text-5xl mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 600,
                color: '#2b2520',
                letterSpacing: '-0.02em',
                lineHeight: '1.1'
              }}
            >
              Begin Your Transformation
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base lg:text-lg max-w-2xl mx-auto"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 300,
                color: '#6b6058',
                lineHeight: '1.7'
              }}
            >
              Book your consultation or reach out with any questions. We're here to help you discover the best treatments for your beauty goals.
            </motion.p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-lg text-center group cursor-pointer transition-all duration-500"
                style={{ 
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(201, 168, 138, 0.5)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.8)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.5)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div className="flex justify-center mb-4">
                  <div 
                    className="w-14 h-14 rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{ backgroundColor: 'rgba(201, 168, 138, 0.1)' }}
                  >
                    <info.icon className="w-6 h-6" style={{ color: '#c9a88a' }} />
                  </div>
                </div>

                <p 
                  className="text-xs uppercase tracking-wider mb-3" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    color: '#a39a93',
                    fontWeight: 500
                  }}
                >
                  {info.label}
                </p>

                <p 
                  className="text-base mb-2" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 500,
                    color: '#2b2520',
                    lineHeight: '1.4',
                    fontSize: '16px'
                  }}
                >
                  {info.value}
                </p>

                <p 
                  className="text-xs" 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 300,
                    color: '#6b6058',
                    lineHeight: '1.6'
                  }}
                >
                  {info.subtext}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Contact Form and Social */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 
                className="text-3xl lg:text-4xl mb-6" 
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  color: '#2b2520',
                  letterSpacing: '0.01em'
                }}
              >
                Send a Message
              </h3>

              <form className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-5 py-4 rounded-lg transition-all duration-300 focus:outline-none"
                    style={{ 
                      backgroundColor: '#ffffff',
                      border: '1px solid rgba(201, 168, 138, 0.5)',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '14px',
                      color: '#2b2520'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#c9a88a';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.5)';
                    }}
                  />
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-5 py-4 rounded-lg transition-all duration-300 focus:outline-none"
                    style={{ 
                      backgroundColor: '#ffffff',
                      border: '1px solid rgba(201, 168, 138, 0.5)',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '14px',
                      color: '#2b2520'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#c9a88a';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.5)';
                    }}
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-5 py-4 rounded-lg transition-all duration-300 focus:outline-none"
                    style={{ 
                      backgroundColor: '#ffffff',
                      border: '1px solid rgba(201, 168, 138, 0.5)',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '14px',
                      color: '#2b2520'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#c9a88a';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.5)';
                    }}
                  />
                </div>

                <div>
                  <select
                    className="w-full px-5 py-4 rounded-lg transition-all duration-300 focus:outline-none"
                    style={{ 
                      backgroundColor: '#ffffff',
                      border: '1px solid rgba(201, 168, 138, 0.5)',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '14px',
                      color: '#6b6058'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#c9a88a';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.5)';
                    }}
                  >
                    <option>Service Interest</option>
                    <option>Permanent Makeup</option>
                    <option>Facial Treatments</option>
                    <option>Microneedling</option>
                    <option>Chemical Peels</option>
                    <option>Lash & Brow Services</option>
                    <option>PMU Training</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <textarea
                    rows={5}
                    placeholder="Your Message"
                    className="w-full px-5 py-4 rounded-lg transition-all duration-300 focus:outline-none resize-none"
                    style={{ 
                      backgroundColor: '#ffffff',
                      border: '1px solid rgba(201, 168, 138, 0.5)',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '14px',
                      color: '#2b2520'
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#c9a88a';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.5)';
                    }}
                  />
                </div>

                <PrimaryButton type="submit" className="w-full">
                  Send Message
                </PrimaryButton>
              </form>
            </motion.div>

            {/* Social & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* Social Links */}
              <div>
                <h3 
                  className="text-3xl lg:text-4xl mb-6" 
                  style={{ 
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 600,
                    color: '#2b2520',
                    letterSpacing: '0.01em'
                  }}
                >
                  Follow Along
                </h3>

                <div className="space-y-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href="#"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center gap-4 p-5 rounded-lg group cursor-pointer transition-all duration-500"
                      style={{ 
                        backgroundColor: '#ffffff',
                        border: '1px solid rgba(201, 168, 138, 0.5)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.8)';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(201, 168, 138, 0.5)';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: 'rgba(201, 168, 138, 0.1)' }}
                      >
                        <social.icon className="w-5 h-5" style={{ color: '#c9a88a' }} />
                      </div>
                      <div>
                        <p 
                          className="text-xs uppercase tracking-wider mb-1" 
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            color: '#a39a93',
                            fontWeight: 500
                          }}
                        >
                          {social.label}
                        </p>
                        <p 
                          className="text-base" 
                          style={{ 
                            fontFamily: "'Montserrat', sans-serif",
                            fontWeight: 500,
                            color: '#2b2520'
                          }}
                        >
                          {social.handle}
                        </p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Placeholder Map */}
              <div 
                className="rounded-lg overflow-hidden"
                style={{ 
                  height: '300px',
                  backgroundColor: 'rgba(201, 168, 138, 0.1)',
                  border: '1px solid rgba(201, 168, 138, 0.5)'
                }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 mx-auto mb-3" style={{ color: '#c9a88a' }} />
                    <p 
                      className="text-sm" 
                      style={{ 
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 500,
                        color: '#6b6058'
                      }}
                    >
                      Location map coming soon
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}