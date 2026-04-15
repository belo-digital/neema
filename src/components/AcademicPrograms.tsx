import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
export function AcademicPrograms() {
  const programs = [
  {
    level: 'Playgroup',
    age: 'Ages 2–3',
    description: 'Early play-based learning and socialization'
  },
  {
    level: 'PP1',
    age: 'Ages 4–5',
    description: 'Language, numeracy, and creativity foundations'
  },
  {
    level: 'PP2',
    age: 'Ages 5–6',
    description: 'Strengthening school readiness under CBC'
  },
  {
    level: 'Grade 1–6',
    age: 'Ages 6–12',
    description: 'Full CBC primary curriculum'
  },
  {
    level: 'Grade 7–9',
    age: 'Junior Secondary',
    description: 'Junior Secondary School program'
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
    <section id="programs" className="section-padding bg-white relative">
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
            Our Programs
          </h2>
          <p className="text-body/70 max-w-2xl mx-auto">
            A comprehensive educational journey tailored to each developmental
            stage.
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
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        
        {programs.map((program, index) =>
        <motion.div
          key={index}
          variants={itemVariants}
          className="bg-soft-bg rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all flex flex-col h-full">
          
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-1">
                  {program.level}
                </h3>
                <span className="inline-block bg-white text-secondary font-bold text-xs px-3 py-1 rounded-full border border-secondary/20 uppercase tracking-wider">
                  {program.age}
                </span>
              </div>
              <div className="bg-white p-2 rounded-full shadow-sm">
                <Star className="w-5 h-5 text-secondary fill-secondary" />
              </div>
            </div>
            <p className="text-body/80 mt-auto pt-4 border-t border-blue-200/50">
              {program.description}
            </p>
          </motion.div>
        )}
      </motion.div>

      <div className="text-center">
        <motion.a
          href="#admissions"
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}
          className="inline-flex items-center justify-center bg-transparent border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all">
          
          Inquire About Admission <span className="ml-2">→</span>
        </motion.a>
      </div>
    </section>);

}