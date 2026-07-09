'use client';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight, Star, ShieldCheck, Phone } from 'lucide-react';

const BOOKING_LINK = "https://remedoapp.com/rweb/doctors/drparijatpallav?param=booking&utm_source=gmb&utm_medium=appt_link&utm_campaign=tu&rwg_token=AE37R_j2ICn45l3pxEVA8gUOJ8AVsZRVme5K3vEXqcFEkfa93ggrkHsTjllOLZt5laj7Zl9yXCY0QlmTiPINzdGu3t5UuxFnOg%3D%3D";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
};

interface HeroProps {
  heroBgUrl: string;
  doctorImgUrl: string;
}

export default function HeroClient({ heroBgUrl, doctorImgUrl }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[100svh] pt-32 pb-20 flex items-center bg-warm-white overflow-hidden selection:bg-gold/30">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.03),transparent_40%)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Text Content */}
        <div className="max-w-2xl pt-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-10"
          >
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <div className="h-4 w-px bg-navy/20" />
            <span className="text-[11px] font-semibold text-navy uppercase tracking-[0.2em]">Highest Rated in India</span>
          </motion.div>

          <motion.h1 
            variants={fadeUp} initial="initial" animate="animate"
            className="text-5xl md:text-6xl lg:text-7xl font-serif text-navy leading-[1.05] mb-8 tracking-tight"
          >
            Architectural <br />
            <span className="text-gold italic font-light">Perfection</span> in <br />
            Dentistry.
          </motion.h1>

          <motion.p 
            variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-navy/60 mb-12 max-w-lg leading-relaxed font-light"
          >
            Experience world-class cosmetic dentistry, clear aligners, and pain-free treatments by Dr. Parijat Pallav M.D.S. in a serene, luxurious environment.
          </motion.p>

          <motion.div 
            variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <a 
              href={BOOKING_LINK}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-navy text-white text-sm font-medium uppercase tracking-wider rounded-full flex items-center justify-center gap-3 hover:bg-gold transition-colors duration-500 shadow-[0_10px_40px_rgba(10,25,47,0.15)]"
            >
              Book Appointment <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="tel:+919934885664"
              className="px-8 py-4 bg-transparent text-navy text-sm font-medium uppercase tracking-wider rounded-full flex items-center justify-center gap-3 border border-navy/20 hover:border-gold hover:text-gold transition-colors duration-500"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </motion.div>

          <motion.div 
            variants={fadeUp} initial="initial" animate="animate" transition={{ delay: 0.3 }}
            className="mt-16 pt-8 border-t border-navy/10 flex flex-wrap gap-x-10 gap-y-4"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-gold" />
              <span className="text-xs font-semibold text-navy/70 uppercase tracking-widest">Platinum Invisalign Provider</span>
            </div>
          </motion.div>
        </div>

        {/* Image Grid / Hero Visuals */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[650px] hidden lg:block"
        >
          {/* Main Large Image */}
          <div className="absolute right-0 top-0 w-[85%] h-[95%] rounded-[2rem] overflow-hidden bg-light-grey">
            <div className="absolute inset-0 bg-navy/5 mix-blend-multiply z-10" />
            <Image 
              src={heroBgUrl} 
              alt="Premium Dental Clinic"
              fill
              className="object-cover scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Overlapping Doctor Image */}
          <div className="absolute left-0 bottom-0 w-[55%] h-[60%] rounded-[2rem] overflow-hidden shadow-2xl border-[10px] border-warm-white bg-light-grey">
            <Image 
              src={doctorImgUrl}
              alt="Dr. Parijat Pallav"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Minimal Floating Badge */}
          <div className="absolute -left-12 top-1/3 bg-white/95 backdrop-blur-xl py-4 px-6 rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <div>
              <p className="text-navy font-serif text-lg leading-none mb-1">Advanced Tech</p>
              <p className="text-navy/50 text-xs font-medium uppercase tracking-wider">Pain-Free Care</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
