import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, GraduationCap, Target, Eye } from 'lucide-react';
export function AboutSection() {
  const stats = [
  {
    icon: <Building2 className="w-8 h-8 text-secondary" />,
    number: 'Est. [Year]',
    label: 'Years of Excellence'
  },
  {
    icon: <Users className="w-8 h-8 text-secondary" />,
    number: '[XX]+',
    label: 'Qualified & Dedicated Staff'
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-secondary" />,
    number: '[XXX]+',
    label: 'Happy, Growing Learners'
  }];

  return (
    <section id="about" className="section-padding bg-white relative">
      <div className="max-w-4xl mx-auto text-center mb-16">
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
          
          <h2 className="text-3xl md:text-4xl font-bold heading-underline-center mb-6">
            About Neema Asubwe Academy
          </h2>
          <p className="text-lg text-body/80 leading-relaxed">
            At Neema Asubwe Academy, we believe every child deserves a strong
            foundation. Since our founding, we have been committed to nurturing
            young minds with quality education, strong values, and a safe,
            supportive environment.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {stats.map((stat, index) =>
        <motion.div
          key={index}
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
            duration: 0.5,
            delay: index * 0.1
          }}
          className="bg-soft-bg rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow border border-blue-100">
          
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
              {stat.icon}
            </div>
            <h3 className="text-2xl font-bold text-primary mb-2">
              {stat.number}
            </h3>
            <p className="text-body/70 font-semibold">{stat.label}</p>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{
            opacity: 0,
            x: -20
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="bg-primary text-white rounded-3xl p-8 md:p-10 shadow-lg relative overflow-hidden">
          
          <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
            <Eye className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-secondary" />
              <h3 className="text-2xl font-bold text-secondary">Our Vision</h3>
            </div>
            <p className="text-lg leading-relaxed font-medium">
              "To be a centre of excellence in academic achievement and
              character development."
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            x: 20
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="bg-white border-2 border-primary rounded-3xl p-8 md:p-10 shadow-lg relative overflow-hidden">
          
          <div className="absolute top-0 right-0 opacity-5 transform translate-x-1/4 -translate-y-1/4">
            <Target className="w-48 h-48 text-primary" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-primary">Our Mission</h3>
            </div>
            <p className="text-lg text-body leading-relaxed font-medium">
              "To provide quality, values-driven education that equips every
              learner for life."
            </p>
          </div>
        </motion.div>
      </div>
    </section>);

}