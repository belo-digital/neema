import React from 'react';
import { motion } from 'framer-motion';
export function Gallery() {
  const images = [
  {
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600',
    caption: 'Learning in Action',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600',
    caption: 'Growing Together',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600',
    caption: 'Celebrating Excellence',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600',
    caption: 'Creative Arts',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600',
    caption: 'Sports & Activities',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600',
    caption: 'School Assembly',
    span: 'md:col-span-2 md:row-span-1'
  }];

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="text-center mb-12">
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
            Life at Neema Asubwe
          </h2>
          <p className="text-body/70 max-w-2xl mx-auto">
            A glimpse into our vibrant school community.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
        {images.map((img, index) =>
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.5,
            delay: index * 0.1
          }}
          className={`relative rounded-2xl overflow-hidden group ${img.span}`}>
          
            <img
            src={img.url}
            alt={img.caption}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div className="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-white font-bold text-lg tracking-wide drop-shadow-md">
                  {img.caption}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>);

}