'use client';
import { motion } from 'motion/react';
import { Quote, PlayCircle } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: "Aarti S.",
    treatment: "Smile Makeover",
    review: "Dr. Parijat completely transformed my smile. The attention to detail and the pain-free experience was truly exceptional.",
    image: "https://picsum.photos/seed/patient1/400/400"
  },
  {
    name: "Vikram R.",
    treatment: "Invisalign",
    review: "The clear aligners process was so smooth. The clinic is beautiful and the staff makes you feel right at home.",
    image: "https://picsum.photos/seed/patient2/400/400"
  },
  {
    name: "Priya M.",
    treatment: "Dental Implants",
    review: "I was nervous about implants, but the advanced technology and Dr. Pallav's expertise made it effortless.",
    image: "https://picsum.photos/seed/patient3/400/400"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4"
          >
            Patient Stories
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-navy mb-6"
          >
            Smiles We&apos;ve Crafted.
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-black/5 relative group cursor-pointer hover:shadow-xl transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-gold/20 absolute top-8 right-8" />
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image 
                    src={t.image} 
                    alt={t.name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-navy">{t.name}</h4>
                  <p className="text-xs font-semibold text-gold uppercase tracking-wider">{t.treatment}</p>
                </div>
              </div>
              <p className="text-navy/70 leading-relaxed italic">
                &quot;{t.review}&quot;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
