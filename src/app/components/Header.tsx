import { useState, useEffect } from 'react';
import { Menu, X, Search, User, ShoppingBag, Globe } from 'lucide-react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'border-gray-200/50' 
          : 'bg-white border-transparent'
      }`}
      style={{
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.8)' : '#ffffff',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none'
      }}
    >
      <div className="max-w-[1400px] mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left - Logo */}
          <div className="flex items-center">
            <h1 className="text-xl font-semibold tracking-tight text-gray-900">
              Mien
            </h1>
          </div>

          {/* Center - Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 ml-16">
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-[#c9a88a] transition-colors pb-1 border-b-2 border-gray-900">
              All services
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#c9a88a] transition-colors">
              Permanent Makeup
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#c9a88a] transition-colors">
              About
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#c9a88a] transition-colors">
              Gallery
            </a>
          </nav>

          {/* Right - Actions */}
          <div className="flex items-center gap-6">
            {/* Desktop Links */}
            <a href="#" className="hidden lg:block text-sm font-medium text-gray-600 hover:text-[#c9a88a] transition-colors">
              Book Now
            </a>
            <a href="#" className="hidden lg:block text-sm font-medium text-gray-600 hover:text-[#c9a88a] transition-colors">
              Contact
            </a>
            
            {/* Icons */}
            <button className="p-1 hover:text-[#c9a88a] transition-colors">
              <Search className="w-5 h-5 text-gray-900" />
            </button>
            <button className="p-1 hover:text-[#c9a88a] transition-colors hidden lg:block">
              <Globe className="w-5 h-5 text-gray-900" />
            </button>
            <button className="p-1 hover:text-[#c9a88a] transition-colors hidden lg:block">
              <ShoppingBag className="w-5 h-5 text-gray-900" />
            </button>
            <button className="p-1 hover:text-[#c9a88a] transition-colors">
              <User className="w-5 h-5 text-gray-900" />
            </button>

            {/* Mobile Menu Icon */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1 hover:text-[#c9a88a] transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-900" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 pt-24 px-8 lg:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-8 p-1"
          >
            <X className="w-6 h-6" />
          </button>
          <nav className="flex flex-col gap-8 text-3xl font-light">
            <a href="#" className="hover:text-[#c9a88a] transition-colors">All services</a>
            <a href="#" className="hover:text-[#c9a88a] transition-colors">Permanent Makeup</a>
            <a href="#" className="hover:text-[#c9a88a] transition-colors">About</a>
            <a href="#" className="hover:text-[#c9a88a] transition-colors">Gallery</a>
            <a href="#" className="hover:text-[#c9a88a] transition-colors">Book Now</a>
            <a href="#" className="hover:text-[#c9a88a] transition-colors">Contact</a>
          </nav>
        </div>
      )}
    </header>
  );
}