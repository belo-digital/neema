import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
export function Testimonials() {
  const testimonials = [
  {
    name: 'Mary W.',
    role: 'Parent of Grade 3 Pupil',
    quote:
    "My child looks forward to school every single day. The teachers at Neema Asubwe genuinely care about every child's growth. The CBC implementation here is practical and engaging."
  },
  {
    name: 'James O.',
    role: 'Parent of PP2 Pupil',
    quote:
    'We moved our son here last year and the transformation is incredible. He is more confident, loves reading, and the communication from the school is exceptional.'
  },
  {
    name: 'Grace A.',
    role: 'Parent of Grade 5 Pupil',
    quote:
    'A truly holistic environment. Beyond academics, my daughter has thrived in music and sports. It feels like a real community where values are actually practiced, not just preached.'
  }];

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
            What Parents Are Saying
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) =>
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
          className="bg-white rounded-3xl p-8 shadow-sm border border-blue-50 relative mt-6">
          
            <div className="absolute -top-6 left-8 bg-secondary w-12 h-12 rounded-full flex items-center justify-center shadow-md">
              <Quote className="w-6 h-6 text-white fill-white" />
            </div>

            <div className="flex gap-1 mb-6 mt-4">
              {[...Array(5)].map((_, i) =>
            <Star
              key={i}
              className="w-5 h-5 text-secondary fill-secondary" />

            )}
            </div>

            <p className="text-body/80 italic mb-8 leading-relaxed">
              "{testimonial.quote}"
            </p>

            <div className="mt-auto border-t border-blue-100 pt-4">
              <h4 className="font-bold text-primary">{testimonial.name}</h4>
              <p className="text-sm text-body/60 font-semibold">
                {testimonial.role}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>);

}