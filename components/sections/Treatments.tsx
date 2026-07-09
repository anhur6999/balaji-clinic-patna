'use client';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const BOOKING_LINK = "https://remedoapp.com/rweb/doctors/drparijatpallav?param=booking&utm_source=gmb&utm_medium=appt_link&utm_campaign=tu&rwg_token=AE37R_j2ICn45l3pxEVA8gUOJ8AVsZRVme5K3vEXqcFEkfa93ggrkHsTjllOLZt5laj7Zl9yXCY0QlmTiPINzdGu3t5UuxFnOg%3D%3D";

const treatments = [
  {
    title: "Clear Aligners & Invisalign",
    description: "Invisible, comfortable, and precise orthodontic correction for a flawless smile.",
    image: "https://picsum.photos/seed/invisalign/600/400"
  },
  {
    title: "Dental Implants",
    description: "Permanent, natural-looking tooth replacement that restores function and aesthetics.",
    image: "https://picsum.photos/seed/implants/600/400"
  },
  {
    title: "Smile Makeover",
    description: "Comprehensive cosmetic enhancements including veneers, whitening, and contouring.",
    image: "https://picsum.photos/seed/smile/600/400"
  },
  {
    title: "Laser Dentistry",
    description: "Minimally invasive, pain-free gum contouring and soft tissue treatments.",
    image: "https://picsum.photos/seed/laser/600/400"
  },
  {
    title: "Root Canal Treatment",
    description: "Painless endodontic therapy utilizing advanced rotary instruments.",
    image: "https://picsum.photos/seed/rootcanal/600/400"
  },
  {
    title: "Pediatric Dentistry",
    description: "Gentle and specialized care ensuring healthy smiles for your children.",
    image: "https://picsum.photos/seed/pediatric/600/400"
  }
];

export default function Treatments() {
  return (
    <section id="treatments" className="py-24 bg-light-grey">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4"
          >
            Clinical Excellence
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-navy mb-6"
          >
            Premium Treatments
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white rounded-[2rem] overflow-hidden group hover:shadow-2xl transition-shadow duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={treatment.image} 
                  alt={treatment.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-serif text-navy mb-3">{treatment.title}</h4>
                <p className="text-navy/60 mb-8 leading-relaxed">
                  {treatment.description}
                </p>
                <a 
                  href={BOOKING_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-navy hover:text-gold transition-colors"
                >
                  Book Consultation <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
