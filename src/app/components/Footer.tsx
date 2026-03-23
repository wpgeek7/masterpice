import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import logoImage from 'figma:asset/54406c1222f99dc6689e397d0608fb3a79b7569e.png';

export function Footer() {
  return (
    <footer 
      style={{ 
        backgroundColor: '#1a1614',
        color: '#b8b0a9'
      }}
      className="py-16"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-6 flex justify-center md:justify-start">
              <img 
                src={logoImage} 
                alt="Masterpiece Logo" 
                className="h-20 md:h-24 w-auto object-contain brightness-110"
              />
            </div>
            <p 
              className="mb-6 text-center md:text-left"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '15px',
                color: '#8a837c',
                fontWeight: 300,
                lineHeight: '1.7'
              }}
            >
              Expert microblading services creating naturally beautiful eyebrows.
              Licensed, certified, and dedicated to perfection.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{ 
                  background: 'linear-gradient(135deg, #c9a88a 0%, #d4af7a 100%)',
                  boxShadow: '0 4px 12px rgba(201, 168, 138, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(201, 168, 138, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(201, 168, 138, 0.3)';
                }}
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{ 
                  background: 'linear-gradient(135deg, #c9a88a 0%, #d4af7a 100%)',
                  boxShadow: '0 4px 12px rgba(201, 168, 138, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(201, 168, 138, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(201, 168, 138, 0.3)';
                }}
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 
              className="mb-4"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '14px',
                color: '#ffffff',
                fontWeight: 600,
                letterSpacing: '0.05em'
              }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#" 
                  className="transition-colors duration-300 inline-block"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '14px',
                    color: '#8a837c',
                    fontWeight: 300
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#c9a88a'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#8a837c'}
                >
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="transition-colors duration-300 inline-block"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '14px',
                    color: '#8a837c',
                    fontWeight: 300
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#c9a88a'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#8a837c'}
                >
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="transition-colors duration-300 inline-block"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '14px',
                    color: '#8a837c',
                    fontWeight: 300
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#c9a88a'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#8a837c'}
                >
                  Gallery
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="transition-colors duration-300 inline-block"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '14px',
                    color: '#8a837c',
                    fontWeight: 300
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#c9a88a'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#8a837c'}
                >
                  FAQ
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="transition-colors duration-300 inline-block"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '14px',
                    color: '#8a837c',
                    fontWeight: 300
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#c9a88a'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#8a837c'}
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left">
            <h4 
              className="mb-4"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '14px',
                color: '#ffffff',
                fontWeight: 600,
                letterSpacing: '0.05em'
              }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 justify-center md:justify-start">
                <Phone 
                  className="flex-shrink-0 mt-0.5" 
                  style={{ 
                    width: '18px', 
                    height: '18px',
                    color: '#c9a88a'
                  }} 
                />
                <a
                  href="tel:5862010070"
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '14px',
                    color: '#8a837c',
                    fontWeight: 300,
                    lineHeight: '1.6',
                    textAlign: 'left',
                    textDecoration: 'none'
                  }}
                  className="hover:text-[#c9a88a] transition-colors"
                >
                  (586) 201-0070
                </a>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Mail 
                  className="flex-shrink-0" 
                  style={{ 
                    width: '18px', 
                    height: '18px',
                    color: '#c9a88a'
                  }} 
                />
                <span 
                  style={{ 
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '14px',
                    color: '#8a837c',
                    fontWeight: 300
                  }}
                >
                  Book Appointment
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="pt-8 text-center"
          style={{ 
            borderTop: '1px solid #2d2926'
          }}
        >
          <p 
            style={{ 
              fontFamily: "'Montserrat', sans-serif",
              fontSize: '13px',
              color: '#6b635c',
              fontWeight: 300
            }}
          >
            &copy; 2026 Masterpiece PMU. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}