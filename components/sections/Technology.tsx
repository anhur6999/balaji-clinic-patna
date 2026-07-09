'use client';
import { motion } from 'motion/react';
import Image from 'next/image';
import { Activity, Shield, Sparkles } from 'lucide-react';

export default function Technology() {
  return (
    <section id="technology" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4">Innovation</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-navy mb-6 leading-tight">
              State-of-the-Art <br />Technology.
            </h3>
            
            <p className="text-navy/70 text-lg leading-relaxed mb-10">
              We leverage the latest advancements in digital dentistry to ensure your treatments are minimally invasive, highly accurate, and incredibly comfortable.
            </p>

            <div className="space-y-8">
              {[
                { icon: Activity, title: 'CBCT & Orthophos Scanner', desc: 'Precision 3D imaging for perfect diagnosis and implant planning.' },
                { icon: Sparkles, title: 'Digital Dentistry', desc: 'Intraoral scanners replacing messy traditional impressions.' },
                { icon: Shield, title: 'Class B Sterilization', desc: 'Hospital-grade autoclaves ensuring a 100% sterile environment.' }
              ].map((tech, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-light-grey flex items-center justify-center flex-shrink-0">
                    <tech.icon className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif text-navy mb-2">{tech.title}</h4>
                    <p className="text-navy/60 leading-relaxed">{tech.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <Image 
              src="https://picsum.photos/seed/dentaltech/800/1200" 
              alt="Advanced Dental Technology"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
