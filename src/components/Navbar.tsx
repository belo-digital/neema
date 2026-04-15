import React, { useEffect, useState } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
interface NavbarProps {
  onEnrollClick?: () => void;
}
export function Navbar({ onEnrollClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Home',
    href: '#home'
  },
  {
    name: 'About',
    href: '#about'
  },
  {
    name: 'Programs',
    href: '#programs'
  },
  {
    name: 'Admissions',
    href: '#admissions'
  },
  {
    name: 'Gallery',
    href: '#gallery'
  },
  {
    name: 'Contact',
    href: '#contact'
  }];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-primary shadow-lg py-3' : 'bg-primary py-5'}`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1.5 rounded-full">
              <BookOpen className="text-primary w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-white text-xl leading-tight">
                Neema Asubwe
              </span>
              <span className="text-secondary text-xs font-bold uppercase tracking-wider leading-tight">
                Academy
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-white hover:text-secondary transition-colors font-semibold text-sm">
              
                {link.name}
              </a>
            )}
            <button
              onClick={onEnrollClick}
              className="bg-coral text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-opacity-90 transition-all hover:scale-105 shadow-md">
              
              Enroll Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-secondary focus:outline-none">
              
              {isMobileMenuOpen ?
              <X className="w-7 h-7" /> :

              <Menu className="w-7 h-7" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen &&
      <div className="md:hidden bg-primary border-t border-blue-800 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) =>
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-3 text-white font-semibold hover:bg-blue-800 hover:text-secondary rounded-md">
            
                {link.name}
              </a>
          )}
            <div className="pt-4 px-3">
              <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onEnrollClick) onEnrollClick();
              }}
              className="block w-full text-center bg-coral text-white px-5 py-3 rounded-full font-bold hover:bg-opacity-90 shadow-md">
              
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      }
    </nav>);

}