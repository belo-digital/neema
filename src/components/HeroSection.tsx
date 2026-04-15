import React, { Children } from 'react';
import { motion } from 'framer-motion';
interface HeroSectionProps {
  onEnrollClick?: () => void;
}
export function HeroSection({ onEnrollClick }: HeroSectionProps) {
  const trustBadges = [
  'CBC Aligned Curriculum',
  'Experienced Teachers',
  'Safe Learning Environment',
  'Holistic Child Development',
  "Kisumu's Trusted School"];

  // Duplicate for seamless infinite scroll
  const tickerItems = [...trustBadges, ...trustBadges, ...trustBadges];
  return (
    <section
      id="home"
      className="relative pt-20 lg:pt-24 min-h-[90vh] flex flex-col justify-center overflow-hidden">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600"
          alt="Children in classroom"
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 flex-grow flex flex-col justify-center">
        <div className="max-w-3xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8
            }}>
            
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 text-secondary font-bold text-sm tracking-wider uppercase mb-6 border border-secondary/30">
              Welcome to Neema Asubwe Academy
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Nurturing Bright Futures, <br className="hidden md:block" />
              <span className="text-secondary">One Child at a Time</span>
            </h1>
            <p className="text-lg md:text-xl text-soft-bg mb-10 max-w-2xl leading-relaxed font-medium">
              Quality CBC education rooted in values, excellence, and community
              — right here in Kisumu.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onEnrollClick}
                className="bg-coral text-white px-8 py-4 rounded-full font-bold text-center hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg shadow-coral/30">
                
                Enroll Now
              </button>
              <a
                href="#about"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-center hover:bg-white hover:text-primary transition-all shadow-lg">
                
                Learn More About Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust Badge Ticker */}
      <div className="relative z-10 bg-white/10 backdrop-blur-md border-t border-white/20 py-4 overflow-hidden w-full mt-auto">
        <div className="flex w-[200%] md:w-[150%] lg:w-[120%]">
          <div className="flex animate-ticker whitespace-nowrap">
            {tickerItems.map((badge, index) =>
            <div key={index} className="flex items-center mx-6">
                <span className="w-2 h-2 rounded-full bg-secondary mr-3"></span>
                <span className="text-white font-semibold tracking-wide text-sm md:text-base">
                  {badge}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 transform translate-y-1">
        <svg
          className="relative block w-full h-[40px] md:h-[60px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none">
          
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,197.08,108.14Z"
            fill="#FFFFFF">
          </path>
        </svg>
      </div>
    </section>);

}