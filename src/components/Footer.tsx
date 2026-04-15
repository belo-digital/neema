import React from 'react';
import {
  BookOpen,
  Facebook,
  MessageCircle,
  MapPin,
  Phone,
  Mail } from
'lucide-react';
export function Footer() {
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
    <footer className="bg-[#0f2342] text-white pt-16 pb-6 border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 mb-4">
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
            <p className="text-white/70 mb-6 max-w-xs">
              Nurturing Bright Futures. Providing quality, values-driven
              education that equips every learner for life.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-colors">
                
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-colors">
                
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-secondary">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-3">
              {navLinks.map((link) =>
              <li key={link.name}>
                  <a
                  href={link.href}
                  className="text-white/70 hover:text-white hover:translate-x-1 inline-block transition-all">
                  
                    {link.name}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-secondary">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span>[Street/Estate], Kisumu, Kenya</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>+254 7XX XXX XXX</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span>info@neemaasubweacademy.ac.ke</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© 2025 Neema Asubwe Academy. All Rights Reserved.</p>
          <p>Kisumu, Kenya</p>
        </div>
      </div>
    </footer>);

}