'use client';
import { motion } from 'motion/react';
import Image from 'next/image';

export default function ClinicTourClient({ images }: { images: string[] }) {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
      {images.map((src, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: (i % 3) * 0.1 }}
          className="relative overflow-hidden rounded-[2rem] group break-inside-avoid bg-white/5 shadow-xl border border-white/10"
        >
          <Image 
            src={src} 
            alt="Balaji Dental Clinic Tour"
            width={800}
            height={600}
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500" />
        </motion.div>
      ))}
    </div>
  );
}
