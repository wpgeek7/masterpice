import { Instagram, Facebook, Phone, Mail } from 'lucide-react';
import logoImage from 'figma:asset/54406c1222f99dc6689e397d0608fb3a79b7569e.png';

export function FooterMien() {
  return (
    <footer className="bg-[#faf9f7] py-12 md:py-20 px-6 border-t border-gray-200">
      <div className="max-w-[1280px] mx-auto">
        {/* Mobile: Stack vertically, Desktop: 5 columns */}
        <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-5 md:gap-12 lg:gap-16 mb-12 md:mb-16">
          
          {/* Column 1: Brand - Full width on mobile */}
          <div className="text-center md:text-left">
            <img 
              src={logoImage} 
              alt="Masterpiece Logo" 
              className="h-16 md:h-16 w-auto object-contain mb-6 mx-auto md:mx-0"
              style={{ imageRendering: 'high-quality' }}
            />
            <p className="text-gray-600 text-sm leading-relaxed mb-6 max-w-[280px] md:max-w-[200px] mx-auto md:mx-0">
              Premium beauty practice dedicated to enhancing your natural beauty.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="#"
                className="w-12 h-12 md:w-10 md:h-10 border border-gray-300 rounded-full flex items-center justify-center hover:border-[#c9a88a] hover:text-[#c9a88a] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 md:w-4 md:h-4" />
              </a>
              <a
                href="#"
                className="w-12 h-12 md:w-10 md:h-10 border border-gray-300 rounded-full flex items-center justify-center hover:border-[#c9a88a] hover:text-[#c9a88a] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 md:w-4 md:h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 & 3: Combined Services on Mobile, Split on Desktop */}
          <div className="md:col-span-2">
            <h4 className="font-medium mb-6 text-gray-900 text-base md:text-sm text-left">Our Services</h4>
            
            {/* Mobile: Two column grid */}
            <div className="md:hidden">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-gray-600">
                <li className="text-left"><a href="/services/permanent-makeup" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">Permanent Makeup</a></li>
                <li className="text-left"><a href="#pmu-&-tattoo-removal" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">PMU & Tattoo Removal</a></li>
                <li className="text-left"><a href="#scar,-stretch-marks-reduction" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">Scar Reduction</a></li>
                <li className="text-left"><a href="#kobido-facial-massage" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">Kobido Massage</a></li>
                <li className="text-left"><a href="#lash-lift-&-brow-lamination" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">Lash & Brow</a></li>
                <li className="text-left"><a href="#facials-&-anti-aging-treatments" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">Facials & Anti-aging</a></li>
                <li className="text-left"><a href="#chemical-&-herbal-peels" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">Chemical Peels</a></li>
                <li className="text-left"><a href="#body-treatments" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1">Body Treatments</a></li>
              </ul>
            </div>

            {/* Desktop: Two column grid */}
            <div className="hidden md:grid md:grid-cols-2 md:gap-8">
              <ul className="space-y-4 text-sm text-gray-600">
                <li><a href="/services/permanent-makeup" className="hover:text-[#c9a88a] transition-colors leading-relaxed">Permanent Makeup</a></li>
                <li><a href="#scar,-stretch-marks-reduction" className="hover:text-[#c9a88a] transition-colors leading-relaxed">Scar, Stretch Marks Reduction</a></li>
                <li><a href="#lash-lift-&-brow-lamination" className="hover:text-[#c9a88a] transition-colors leading-relaxed">Lash Lift & Brow Lamination</a></li>
                <li><a href="#chemical-&-herbal-peels" className="hover:text-[#c9a88a] transition-colors leading-relaxed">Chemical & Herbal Peels</a></li>
              </ul>
              <ul className="space-y-4 text-sm text-gray-600">
                <li><a href="#pmu-&-tattoo-removal" className="hover:text-[#c9a88a] transition-colors leading-relaxed">PMU & Tattoo Removal</a></li>
                <li><a href="#kobido-facial-massage" className="hover:text-[#c9a88a] transition-colors leading-relaxed">Kobido Facial Lifting Massage</a></li>
                <li><a href="#facials-&-anti-aging-treatments" className="hover:text-[#c9a88a] transition-colors leading-relaxed">Facials & Anti-aging</a></li>
                <li><a href="#body-treatments" className="hover:text-[#c9a88a] transition-colors leading-relaxed">Body Treatments</a></li>
              </ul>
            </div>
          </div>

          {/* Column 4: Contact */}
          <div className="text-left">
            <h4 className="font-medium mb-6 text-gray-900 text-base md:text-sm">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>
                <a 
                  href="tel:5862010070" 
                  className="hover:text-[#c9a88a] transition-colors leading-relaxed flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>(586) 201-0070</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@masterpiecebeauty.com" 
                  className="hover:text-[#c9a88a] transition-colors leading-relaxed flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>Book Appointment</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Company */}
          <div className="text-left">
            <h4 className="font-medium mb-6 text-gray-900 text-base md:text-sm">Company</h4>
            {/* Mobile: Two column grid */}
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-3 md:gap-y-4 text-sm text-gray-600">
              <li className="text-left"><a href="#" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1 md:inline">About Us</a></li>
              <li className="text-left"><a href="#" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1 md:inline">Our Team</a></li>
              <li className="text-left"><a href="#" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1 md:inline">Gallery</a></li>
              <li className="text-left"><a href="/blog" className="hover:text-[#c9a88a] transition-colors leading-relaxed inline-block py-1 md:inline">Blog</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom - Copyright and Legal Links */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p className="text-center md:text-left">© 2026 Masterpiece Beauty. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
            <a href="#" className="hover:text-[#c9a88a] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#c9a88a] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}