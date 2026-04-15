import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, MapPin, FileText, Backpack } from 'lucide-react';
interface AdmissionsProps {
  onEnrollClick?: () => void;
}
export function Admissions({ onEnrollClick }: AdmissionsProps) {
  const steps = [
  {
    icon: <PhoneCall className="w-8 h-8 text-white" />,
    title: 'Inquire',
    description: 'Call us or fill out our online inquiry form'
  },
  {
    icon: <MapPin className="w-8 h-8 text-white" />,
    title: 'Visit Us',
    description: 'Schedule a school tour and meet our team'
  },
  {
    icon: <FileText className="w-8 h-8 text-white" />,
    title: 'Register',
    description: 'Complete the registration forms and pay the enrollment fee'
  },
  {
    icon: <Backpack className="w-8 h-8 text-white" />,
    title: 'Join Us!',
    description:
    'Your child officially becomes part of the Neema Asubwe Academy family'
  }];

  return (
    <section
      id="admissions"
      className="section-padding bg-soft-bg relative overflow-hidden">
      
      {/* Decorative wave top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0 transform -translate-y-1 rotate-180">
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

      <div className="relative z-10 text-center mb-16 pt-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>
          
          <h2 className="text-3xl md:text-4xl font-bold heading-underline-center mb-4">
            How to Join the Neema Asubwe Family
          </h2>
          <p className="text-body/70 max-w-2xl mx-auto">
            We've made our admissions process simple and straightforward.
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Connecting Line (Desktop only) */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-blue-200 -translate-y-1/2 z-0 border-t-2 border-dashed border-blue-300"></div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
          {steps.map((step, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.15
            }}
            className="flex flex-col items-center text-center relative">
            
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 shadow-lg relative z-10 border-4 border-soft-bg">
                {step.icon}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary rounded-full text-white text-xs font-bold flex items-center justify-center border-2 border-soft-bg">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">
                {step.title}
              </h3>
              <p className="text-body/80 text-sm px-4">{step.description}</p>
            </motion.div>
          )}
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 0.6,
          delay: 0.6
        }}
        className="relative z-10 mt-16 max-w-3xl mx-auto text-center bg-white p-8 rounded-3xl shadow-sm border border-blue-100">
        
        <p className="text-body/80 italic mb-8 font-medium">
          "We admit pupils at the beginning of each term. Early registration is
          encouraged as spaces are limited."
        </p>
        <button
          onClick={onEnrollClick}
          className="inline-block bg-coral text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg shadow-coral/20">
          
          Apply for Admission
        </button>
      </motion.div>
    </section>);

}