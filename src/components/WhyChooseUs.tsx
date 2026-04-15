import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Users,
  Heart,
  ShieldCheck,
  Palette,
  Handshake } from
'lucide-react';
export function WhyChooseUs() {
  const features = [
  {
    icon: <BookOpen className="w-6 h-6 text-white" />,
    title: 'CBC-Aligned Curriculum',
    description: "Fully compliant with Kenya's Competency Based Curriculum"
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: 'Qualified Teachers',
    description: 'Passionate, trained educators who know every child by name'
  },
  {
    icon: <Heart className="w-6 h-6 text-white" />,
    title: 'Holistic Development',
    description:
    'Academics, character, sports, and the arts — all under one roof'
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-white" />,
    title: 'Safe Environment',
    description: 'A secure, nurturing compound where children thrive'
  },
  {
    icon: <Palette className="w-6 h-6 text-white" />,
    title: 'Co-Curricular Activities',
    description: 'Music, art, drama, sports, and clubs'
  },
  {
    icon: <Handshake className="w-6 h-6 text-white" />,
    title: 'Parent Partnership',
    description: 'We keep parents involved every step of the way'
  }];

  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  return (
    <section className="section-padding bg-soft-bg relative">
      <div className="text-center mb-16">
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
            Why Families Choose Neema Asubwe Academy
          </h2>
          <p className="text-body/70 max-w-2xl mx-auto">
            We go beyond academics to ensure every child is supported,
            challenged, and inspired to reach their full potential.
          </p>
        </motion.div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {features.map((feature, index) =>
        <motion.div
          key={index}
          variants={itemVariants}
          className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border border-blue-50 group">
          
            <div className="bg-primary w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">
              {feature.title}
            </h3>
            <p className="text-body/80 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        )}
      </motion.div>
    </section>);

}