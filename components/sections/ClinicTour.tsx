'use client';
import { motion } from 'motion/react';
import Image from 'next/image';

const gallery = [
  "https://picsum.photos/seed/clinic1/800/600",
  "https://picsum.photos/seed/clinic2/800/1200",
  "https://picsum.photos/seed/clinic3/800/600",
  "https://picsum.photos/seed/clinic4/800/800",
  "https://picsum.photos/seed/clinic5/800/600",
  "https://picsum.photos/seed/clinic6/800/800"
];

export default function ClinicTour() {
  return (
    <section id="gallery" className="py-24 bg-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4"
          >
            The Space
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif mb-6"
          >
            A Sanctuary of Precision.
          </motion.h3>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {gallery.map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="relative overflow-hidden rounded-[2rem] group break-inside-avoid"
            >
              <Image 
                src={src} 
                alt="Clinic Tour"
                width={800}
                height={600}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
