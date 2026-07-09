'use client';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight, Star, ShieldCheck, Clock, MapPin, Phone } from 'lucide-react';

const BOOKING_LINK = "https://remedoapp.com/rweb/doctors/drparijatpallav?param=booking&utm_source=gmb&utm_medium=appt_link&utm_campaign=tu&rwg_token=AE37R_j2ICn45l3pxEVA8gUOJ8AVsZRVme5K3vEXqcFEkfa93ggrkHsTjllOLZt5laj7Zl9yXCY0QlmTiPINzdGu3t5UuxFnOg%3D%3D";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] pt-32 pb-20 flex items-center bg-warm-white overflow-hidden">
      {/* Background abstract elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-navy/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Text Content */}
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/5 shadow-sm mb-8"
          >
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="text-xs font-medium text-navy uppercase tracking-wider">Top Rated Clinic in India</span>
          </motion.div>

          <motion.h1 
            variants={fadeUp} initial="initial" animate="animate"
            className="text-5xl md:text-7xl font-serif text-navy leading-[1.1] mb-6 tracking-tight"
          >
            A Masterclass in <br />
            <span className="text-gold italic">Modern Dentistry.</span>
          </motion.h1>

          <motion.p 
            variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.1 }}
            className="text-lg text-navy/70 mb-10 max-w-lg leading-relaxed"
          >
            Experience world-class cosmetic dentistry, clear aligners, and pain-free treatments by Dr. Parijat Pallav M.D.S. in a luxurious, serene environment.
          </motion.p>

          <motion.div 
            variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href={BOOKING_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-navy text-white font-medium rounded-full flex items-center justify-center gap-3 hover:bg-navy-light transition-all duration-300 shadow-[0_8px_30px_rgb(10,25,47,0.2)] hover:shadow-[0_8px_30px_rgb(10,25,47,0.3)] hover:-translate-y-1"
            >
              Book Appointment <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="tel:+919934885664"
              className="px-8 py-4 bg-white text-navy font-medium rounded-full flex items-center justify-center gap-3 border border-black/5 hover:border-gold/50 transition-all duration-300"
            >
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </motion.div>

          <motion.div 
            variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.3 }}
            className="mt-12 pt-8 border-t border-black/5 flex flex-wrap gap-8"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-gold" />
              <span className="text-sm font-medium text-navy/80">Platinum Invisalign Provider</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-gold" />
              <span className="text-sm font-medium text-navy/80">Experienced Orthodontist</span>
            </div>
          </motion.div>
        </div>

        {/* Image Grid / Hero Visuals */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[600px] hidden lg:block"
        >
          {/* Main Large Image */}
          <div className="absolute right-0 top-0 w-[85%] h-[90%] rounded-[2rem] overflow-hidden shadow-2xl">
            <Image 
              src="https://picsum.photos/seed/dentalhero/800/1000" 
              alt="Premium Dental Clinic"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Overlapping Doctor Image */}
          <div className="absolute left-0 bottom-0 w-[55%] h-[60%] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-warm-white">
            <Image 
              src="https://picsum.photos/seed/doctorhero/600/800" 
              alt="Dr. Parijat Pallav"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating Glass Card */}
          <div className="absolute -left-8 top-1/4 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-navy font-bold text-lg">Pain-Free</p>
                <p className="text-navy/60 text-sm">Advanced Technology</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
