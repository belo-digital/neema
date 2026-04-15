import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Trophy, Palette, ArrowRight } from 'lucide-react';
export function NewsSection() {
  const news = [
  {
    icon: <Megaphone className="w-6 h-6 text-coral" />,
    title: 'Term 2 Admission Now Open — Apply Early!',
    preview:
    "We are currently accepting applications for all classes for the upcoming term. Secure your child's spot today.",
    date: 'May 15, 2025'
  },
  {
    icon: <Trophy className="w-6 h-6 text-secondary" />,
    title: 'Our Grade 6 Pupils Excel in Regional Science Fair',
    preview:
    'Congratulations to our Grade 6 innovators who took first place in the Kisumu County Science & Engineering Fair.',
    date: 'April 28, 2025'
  },
  {
    icon: <Palette className="w-6 h-6 text-accent" />,
    title: 'Annual Cultural Day Celebrates Kenyan Heritage',
    preview:
    'Join us next Friday as our pupils showcase traditional dances, art, and cuisine from across our beautiful country.',
    date: 'April 10, 2025'
  }];

  return (
    <section className="section-padding bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-blue-100 pb-6">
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
          }}>
          
          <h2 className="text-3xl md:text-4xl font-bold heading-underline mb-0">
            News & Announcements
          </h2>
        </motion.div>

        <motion.a
          href="#"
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
          className="hidden md:flex items-center text-primary font-bold hover:text-secondary transition-colors">
          
          View All News <ArrowRight className="w-5 h-5 ml-2" />
        </motion.a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {news.map((item, index) =>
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
          className="group cursor-pointer">
          
            <div className="bg-soft-bg rounded-2xl p-6 h-full border border-transparent group-hover:border-blue-200 group-hover:shadow-md transition-all">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <span className="text-xs font-bold text-body/50 uppercase tracking-wider mb-2 block">
                {item.date}
              </span>
              <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                {item.title}
              </h3>
              <p className="text-body/70 text-sm leading-relaxed">
                {item.preview}
              </p>
            </div>
          </motion.div>
        )}
      </div>

      <div className="mt-8 text-center md:hidden">
        <a
          href="#"
          className="inline-flex items-center text-primary font-bold hover:text-secondary transition-colors">
          
          View All News <ArrowRight className="w-5 h-5 ml-2" />
        </a>
      </div>
    </section>);

}