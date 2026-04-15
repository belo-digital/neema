import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AcademicPrograms } from './components/AcademicPrograms';
import { Admissions } from './components/Admissions';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { NewsSection } from './components/NewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnrollmentModal } from './components/EnrollmentModal';
export function App() {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white font-body text-body selection:bg-secondary/30 selection:text-primary">
      <Navbar onEnrollClick={() => setIsEnrollOpen(true)} />
      <main>
        <HeroSection onEnrollClick={() => setIsEnrollOpen(true)} />
        <AboutSection />
        <WhyChooseUs />
        <AcademicPrograms />
        <Admissions onEnrollClick={() => setIsEnrollOpen(true)} />
        <Gallery />
        <Testimonials />
        <NewsSection />
        <ContactSection />
      </main>
      <Footer />
      <EnrollmentModal
        isOpen={isEnrollOpen}
        onClose={() => setIsEnrollOpen(false)} />
      
    </div>);

}