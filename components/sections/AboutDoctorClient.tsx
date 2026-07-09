'use client';
import { motion } from 'motion/react';
import Image from 'next/image';
import { CheckCircle2, ChevronRight } from 'lucide-react';

interface AboutDoctorClientProps {
  doctorImgUrl: string;
}

export default function AboutDoctorClient({ doctorImgUrl }: AboutDoctorClientProps) {
  const credentials = [
    "M.D.S. in Orthodontics",
    "Platinum Invisalign Provider",
    "Advanced Dental Technology Expert",
    "Pioneer in Pain-Free Dentistry"
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[700px] rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <Image 
              src={doctorImgUrl} 
              alt="Dr. Parijat Pallav M.D.S."
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h3 className="text-3xl font-serif mb-2">Dr. Parijat Pallav</h3>
              <p className="text-white/80 font-medium tracking-wide">M.D.S. ORTHODONTICS</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4">Meet Your Doctor</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-navy mb-6 leading-tight">
              A Legacy of <br />Perfect Smiles.
            </h3>
            
            <p className="text-navy/70 text-lg leading-relaxed mb-8">
              Dr. Parijat Pallav is a highly experienced Orthodontist dedicated to providing world-class dental care. With a focus on precision, aesthetics, and patient comfort, he combines advanced technology with a gentle touch to craft flawless smiles.
            </p>

            <div className="space-y-4 mb-10">
              {credentials.map((cred, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-gold" />
                  </div>
                  <span className="text-navy font-medium">{cred}</span>
                </div>
              ))}
            </div>

            <blockquote className="pl-6 border-l-2 border-gold mb-10">
              <p className="text-xl font-serif text-navy italic leading-relaxed">
                &quot;Our mission is to redefine dentistry by merging luxury, comfort, and clinical excellence into every patient&apos;s experience.&quot;
              </p>
            </blockquote>

            <a 
              href="https://remedoapp.com/rweb/doctors/drparijatpallav?param=booking&utm_source=gmb&utm_medium=appt_link&utm_campaign=tu&rwg_token=AE37R_j2ICn45l3pxEVA8gUOJ8AVsZRVme5K3vEXqcFEkfa93ggrkHsTjllOLZt5laj7Zl9yXCY0QlmTiPINzdGu3t5UuxFnOg%3D%3D"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-navy font-semibold hover:text-gold transition-colors group pb-1 border-b-2 border-navy hover:border-gold"
            >
              Consult with Dr. Pallav <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
