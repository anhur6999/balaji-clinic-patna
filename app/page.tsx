'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, Shield, Clock, Star, ChevronRight, Play, Award, CheckCircle2, Instagram, Globe, GraduationCap, Quote, Activity, HeartPulse, Zap, ArrowLeftRight, MapPin, PlayCircle, Camera, Video, Phone, MessageCircle, Mail, AlertCircle, Navigation, Car, CalendarHeart, Facebook, Twitter } from 'lucide-react';
import Image from 'next/image';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Page() {
  const [activeTreatment, setActiveTreatment] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);

  const treatments = [
    {
      id: "veneers",
      title: "Porcelain Veneers",
      tagline: "Architectural perfection for your smile.",
      why: "To permanently correct discoloration, chips, gaps, or misalignment for a flawless, symmetrical appearance.",
      benefits: ["Stain-resistant", "Natural translucency", "Custom shade-matching", "Instant transformation"],
      recovery: "Zero downtime. Immediate results.",
      duration: "2-3 Appointments",
      technology: "3D Digital Smile Design, Swiss E-max Ceramics",
      suitable: "Patients seeking a complete, permanent smile transformation.",
      image: "https://picsum.photos/seed/veneer_tx/800/1000"
    },
    {
      id: "implants",
      title: "Dental Implants",
      tagline: "Titanium integration with millimeter precision.",
      why: "To permanently replace missing teeth with structural integrity identical to natural roots.",
      benefits: ["Prevents bone loss", "Permanent solution", "Natural feel and function", "No impact on adjacent teeth"],
      recovery: "1-3 days for initial healing; 3-4 months for integration.",
      duration: "Surgical placement: 1 hour",
      technology: "CBCT 3D Imaging, Guided Surgery Protocols",
      suitable: "Patients missing one or more teeth with adequate bone density.",
      image: "https://picsum.photos/seed/implant_tx/800/1000"
    },
    {
      id: "aligners",
      title: "Invisible Aligners",
      tagline: "Discreet, AI-mapped orthodontic progression.",
      why: "To correct crowding, spacing, or bite issues without the visual impact of traditional braces.",
      benefits: ["Virtually invisible", "Removable for eating/cleaning", "Comfortable clear polymer", "Predictable results"],
      recovery: "None. Mild pressure for 1-2 days per new tray.",
      duration: "6-18 months depending on complexity",
      technology: "iTero 3D Scanning, AI Predictive Modeling",
      suitable: "Adults and teens seeking discreet orthodontic correction.",
      image: "https://picsum.photos/seed/aligner_tx/800/1000"
    },
    {
      id: "makeover",
      title: "Smile Makeover",
      tagline: "A comprehensive aesthetic rehabilitation.",
      why: "When multiple aesthetic or functional issues require a harmonized, multi-disciplinary approach.",
      benefits: ["Complete facial harmony", "Restored function", "Youthful appearance", "Boosted confidence"],
      recovery: "Varies based on procedures involved.",
      duration: "Customized timeline",
      technology: "Facial Aesthetics Software, Multi-disciplinary Planning",
      suitable: "Patients needing a combination of veneers, crowns, and alignment.",
      image: "https://picsum.photos/seed/makeover_tx/800/1000"
    },
    {
      id: "crowns",
      title: "Crowns & Bridges",
      tagline: "Structural reinforcement with flawless aesthetics.",
      why: "To restore severely damaged, decayed, or missing teeth to their original strength and shape.",
      benefits: ["Restores chewing function", "Protects weak teeth", "Matches natural tooth color", "Durable porcelain"],
      recovery: "Immediate function post-cementation.",
      duration: "2 Appointments",
      technology: "CAD/CAM Milling, Zirconia Frameworks",
      suitable: "Patients with large cavities, root canals, or missing teeth.",
      image: "https://picsum.photos/seed/crowns_tx/800/1000"
    },
    {
      id: "whitening",
      title: "Laser Teeth Whitening",
      tagline: "Instant, profound brightness enhancement.",
      why: "To reverse years of staining from coffee, wine, or age in a single session.",
      benefits: ["Up to 8 shades lighter", "Safe for enamel", "Even color distribution", "Fast results"],
      recovery: "None. Transient sensitivity may occur for 24h.",
      duration: "45-60 Minutes",
      technology: "Diode Laser Activation, Professional Grade Gel",
      suitable: "Patients with healthy teeth looking for immediate cosmetic improvement.",
      image: "https://picsum.photos/seed/whitening_tx/800/1000"
    },
    {
      id: "rootcanal",
      title: "Root Canal Therapy",
      tagline: "Microscope-assisted internal restoration.",
      why: "To save an infected or severely decayed tooth rather than extracting it.",
      benefits: ["Relieves severe pain", "Saves natural tooth", "Prevents spread of infection"],
      recovery: "Mild tenderness for a few days.",
      duration: "1-2 Appointments",
      technology: "Zeiss Dental Microscope, Rotary Endodontics",
      suitable: "Patients experiencing severe toothache or deep decay.",
      image: "https://picsum.photos/seed/rootcanal_tx/800/1000"
    },
    {
      id: "wisdom",
      title: "Wisdom Tooth Removal",
      tagline: "Surgical precision for complex extractions.",
      why: "To remove impacted or problematic third molars preventing future crowding or infection.",
      benefits: ["Prevents crowding", "Eliminates pain", "Stops recurring infections", "Protects adjacent teeth"],
      recovery: "3-5 days of mild swelling.",
      duration: "45-90 Minutes",
      technology: "Piezoelectric Surgery, 3D CBCT Planning",
      suitable: "Young adults with impacted or erupting wisdom teeth.",
      image: "https://picsum.photos/seed/wisdom_tx/800/1000"
    },
    {
      id: "braces",
      title: "Advanced Braces",
      tagline: "Precision biomechanical alignment.",
      why: "For complex bite corrections and severe crowding requiring maximum control.",
      benefits: ["Handles severe cases", "Highly durable", "Continuous movement", "Predictable outcomes"],
      recovery: "Mild soreness for a few days after adjustments.",
      duration: "12-24 Months",
      technology: "Self-Ligating Brackets, Titanium Wires",
      suitable: "Patients with severe malocclusion or complex bite issues.",
      image: "https://picsum.photos/seed/braces_tx/800/1000"
    },
    {
      id: "cleaning",
      title: "Scaling & Deep Cleaning",
      tagline: "Ultrasonic periodontal purification.",
      why: "To remove hardened plaque and tartar below the gumline, preventing periodontal disease.",
      benefits: ["Stops gum bleeding", "Freshens breath", "Prevents tooth loss", "Improves systemic health"],
      recovery: "None. Gums may be slightly sensitive.",
      duration: "45-60 Minutes",
      technology: "Piezoelectric Scalers, Air Flow Polish",
      suitable: "All patients, recommended bi-annually.",
      image: "https://picsum.photos/seed/cleaning_tx/800/1000"
    },
    {
      id: "pediatric",
      title: "Pediatric Care",
      tagline: "Gentle foundations for lifelong health.",
      why: "To ensure proper development, prevent early decay, and build a positive relationship with dental care.",
      benefits: ["Prevents future issues", "Monitors development", "Pain-free experience", "Fluoride protection"],
      recovery: "Immediate.",
      duration: "30-45 Minutes",
      technology: "Low-dose Digital X-Rays, Laser Cavity Detection",
      suitable: "Children from 1 year old through adolescence.",
      image: "https://picsum.photos/seed/pediatric_tx/800/1000"
    },
    {
      id: "emergency",
      title: "Emergency Dentistry",
      tagline: "Immediate relief and structural stabilization.",
      why: "To address acute pain, trauma, or sudden structural failure immediately.",
      benefits: ["Fast pain relief", "Saves injured teeth", "Prevents further damage", "Same-day care"],
      recovery: "Depends on the required treatment.",
      duration: "Immediate attention",
      technology: "Same-Day Milling, Digital Diagnostics",
      suitable: "Patients experiencing severe pain, swelling, or trauma.",
      image: "https://picsum.photos/seed/emergency_tx/800/1000"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B1021] overflow-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-[#0B1021]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-200 to-amber-500 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full bg-[#0B1021]" />
            </div>
            <span className="font-serif text-2xl tracking-wide text-white">BALAJI DENTAL</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-white/70">
            <a href="#expertise" className="hover:text-amber-400 transition-colors">Expertise</a>
            <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
            <a href="#clinic" className="hover:text-amber-400 transition-colors">The Clinic</a>
          </div>

          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#0B1021] font-medium text-sm hover:bg-amber-50 transition-colors"
          >
            Book Consultation
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
        {/* Luxury Background Image with Overlay */}
        <div className="absolute inset-0 z-0 scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]">
          <Image 
            src="https://picsum.photos/seed/luxuryclinicbg/1920/1080" 
            alt="Luxury Clinic" 
            fill
            className="object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050812] via-[#0B1021]/95 to-[#0B1021]/50 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1021] via-transparent to-[#0B1021]" />
        </div>
        
        {/* Glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber-500/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-6 lg:pr-10"
          >
            {/* Google Rating */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-10 hover:bg-white/10 transition-colors duration-500 cursor-default">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">4.9/5 Google Rating from VIPs</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-[6rem] font-serif text-white leading-[1.05] tracking-tight mb-8 drop-shadow-2xl">
              The Art of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 italic pr-4 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
                Perfection.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/60 font-light leading-relaxed mb-12 max-w-lg">
              We engineer flawless smiles using state-of-the-art Swiss technology in a serene, private sanctuary designed for the most discerning clientele.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-6 mb-16">
              <button className="w-full sm:w-auto px-10 py-5 rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 text-[#050812] font-semibold tracking-wide flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(251,191,36,0.4)] hover:scale-105 transition-all duration-500 ease-out">
                Book Consultation
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 rounded-full border border-white/10 text-white font-medium flex items-center justify-center gap-3 hover:bg-white/10 hover:border-white/30 transition-all duration-500 ease-out backdrop-blur-sm">
                Call Concierge
              </button>
            </motion.div>

            {/* Stats Row */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-8 pt-10 border-t border-white/10">
              <div className="group cursor-default">
                <div className="text-3xl lg:text-4xl font-serif text-amber-300 mb-2 group-hover:scale-110 group-hover:text-amber-400 transition-all duration-500 origin-left">15+</div>
                <div className="text-white/40 text-xs tracking-[0.2em] uppercase font-semibold">Years Exp</div>
              </div>
              <div className="group cursor-default">
                <div className="text-3xl lg:text-4xl font-serif text-amber-300 mb-2 group-hover:scale-110 group-hover:text-amber-400 transition-all duration-500 origin-left">10k+</div>
                <div className="text-white/40 text-xs tracking-[0.2em] uppercase font-semibold">VIP Clients</div>
              </div>
              <div className="group cursor-default">
                <div className="text-3xl lg:text-4xl font-serif text-amber-300 mb-2 group-hover:scale-110 group-hover:text-amber-400 transition-all duration-500 origin-left">1%</div>
                <div className="text-white/40 text-xs tracking-[0.2em] uppercase font-semibold">Top Ceramists</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visuals - Composition */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-6 relative h-[600px] hidden lg:block"
          >
            {/* Main Image */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[85%] h-[90%] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/aesthetics/800/1000" 
                alt="Aesthetic Detail" 
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1021]/80 via-transparent to-transparent" />
            </div>

            {/* Floating Glass Card - Doctor Portrait */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute left-0 top-20 p-4 rounded-2xl bg-[#0B1021]/60 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] flex items-center gap-4 max-w-[260px]"
            >
              <div className="relative w-14 h-14 rounded-full overflow-hidden border border-amber-500/30">
                <Image 
                  src="/dr-pallav.jpg" 
                  alt="Dr. Parijat Pallav" 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-white font-medium text-sm">Dr. P. Pallav</h4>
                <p className="text-amber-400/80 text-xs">Chief Aesthetic Director</p>
              </div>
            </motion.div>

            {/* Floating Glass Card - Before & After Preview */}
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -left-8 bottom-32 p-5 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] w-[280px]"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-white font-medium text-sm">Veneers Preview</span>
                <span className="text-amber-400 text-[10px] font-semibold px-2 py-1 bg-amber-400/10 rounded-full uppercase tracking-wider">Before & After</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative h-20 rounded-lg overflow-hidden grayscale opacity-70">
                  <Image src="https://picsum.photos/seed/beforeteeth/200/200" alt="Before" fill className="object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute bottom-1 left-2 text-[10px] text-white font-medium drop-shadow-md">Before</div>
                </div>
                <div className="relative h-20 rounded-lg overflow-hidden border border-amber-500/30">
                  <Image src="https://picsum.photos/seed/afterteeth/200/200" alt="After" fill className="object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute bottom-1 left-2 text-[10px] text-white font-medium drop-shadow-md">After</div>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/919934885664" target="_blank" rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 transition-transform duration-300"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </motion.a>

      {/* Trust Indicators */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-white/40 text-sm font-medium tracking-widest uppercase text-center md:text-left">
            Trusted by executives at
          </p>
          <div className="flex items-center gap-8 md:gap-16 opacity-50 grayscale">
            <span className="font-serif text-xl font-bold">LVMH</span>
            <span className="font-sans font-bold text-xl tracking-tighter">TESLA</span>
            <span className="font-serif text-xl italic">Condé Nast</span>
            <span className="font-sans text-xl tracking-widest font-light">APPLE</span>
          </div>
        </div>
      </section>

      {/* The Architect - About Doctor Section */}
      <section className="relative py-32 bg-[#0B1021] overflow-hidden">
        {/* Subtle background element */}
        <div className="absolute -right-1/4 top-0 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            
            {/* Left: Sticky Portrait */}
            <div className="lg:col-span-5 relative lg:sticky lg:top-32">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5">
                <Image 
                  src="/dr-pallav.jpg" 
                  alt="Dr. Parijat Pallav" 
                  fill
                  className="object-cover transition-transform duration-[1.5s] group-hover:scale-105 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050812] via-transparent to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                
                {/* Overlay details */}
                <div className="absolute bottom-8 left-8 right-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <div className="text-amber-400 font-serif text-3xl italic mb-2 opacity-90" style={{ fontFamily: 'var(--font-serif)' }}>P. Pallav</div>
                  <h3 className="text-2xl font-medium text-white tracking-wide">Dr. Parijat Pallav</h3>
                  <p className="text-white/60 font-light mt-1">DDS, FAACD, Master Ceramist</p>
                </div>
              </div>

              {/* Instagram Stat */}
              <motion.a 
                href="https://www.instagram.com/orthodontist_patna?igsh=MWRydWIza3hsbnp3ag=="
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                className="absolute -right-6 top-12 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center gap-4 hover:scale-110 hover:bg-white/10 transition-all duration-500 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-amber-500 p-[2px] group-hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-shadow duration-500">
                  <div className="w-full h-full bg-[#050812] rounded-full flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <div>
                  <div className="text-white font-bold text-lg">250K+</div>
                  <div className="text-white/50 text-xs font-medium uppercase tracking-wider">Followers</div>
                </div>
              </motion.a>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-10 hover:bg-white/10 transition-colors duration-500 cursor-default"
              >
                <Globe className="w-4 h-4 text-amber-400" />
                <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">Global Authority in Aesthetic Dentistry</span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-5xl lg:text-[4rem] font-serif text-white leading-[1.1] tracking-tight mb-10"
              >
                The architect behind the world&apos;s most <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 italic drop-shadow-[0_0_15px_rgba(251,191,36,0.2)]">photographed smiles.</span>
              </motion.h2>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                className="relative mb-16 p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm"
              >
                <Quote className="absolute -left-4 -top-4 w-12 h-12 text-amber-500/20" />
                <p className="text-xl md:text-2xl text-white/70 font-light leading-relaxed relative z-10 font-serif italic">
                  &quot;My philosophy is simple: we don&apos;t just fix teeth, we engineer confidence. Every veneer is a custom piece of micro-art, designed to perfectly harmonize with your facial architecture.&quot;
                </p>
              </motion.div>

              {/* Credentials Grid */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                className="grid sm:grid-cols-2 gap-6 mb-16"
              >
                <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-[1.02] transition-all duration-500 ease-out group cursor-default">
                  <GraduationCap className="w-8 h-8 text-amber-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
                  <h4 className="text-white font-medium mb-2 text-lg">Harvard School of Dental Medicine</h4>
                  <p className="text-white/50 text-sm font-light">Doctor of Dental Surgery (DDS), Cum Laude</p>
                </div>
                <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-[1.02] transition-all duration-500 ease-out group cursor-default">
                  <Award className="w-8 h-8 text-amber-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
                  <h4 className="text-white font-medium mb-2 text-lg">Fellow, AACD</h4>
                  <p className="text-white/50 text-sm font-light">American Academy of Cosmetic Dentistry</p>
                </div>
              </motion.div>

              {/* Memberships & Certificates */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                className="mb-16"
              >
                <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-8">Professional Affiliations & Certifications</h4>
                <div className="space-y-5">
                  {[
                    "Master Ceramist Certification, Swiss Dental Academy",
                    "International Congress of Oral Implantologists (ICOI)",
                    "Pioneer in Digital Smile Design (DSD) Integration",
                    "Keynote Speaker: Global Aesthetic Conference 2023-2025"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4 group">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition-colors duration-500">
                        <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      </div>
                      <span className="text-white/80 font-light group-hover:text-white transition-colors duration-500">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Gallery Preview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
              >
                <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-8">The Master at Work</h4>
                <div className="grid grid-cols-3 gap-6">
                  {[
                    "https://picsum.photos/seed/clinicwork1/400/400",
                    "https://picsum.photos/seed/clinicwork2/400/400",
                    "https://picsum.photos/seed/clinicwork3/400/400"
                  ].map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group shadow-lg border border-white/5">
                      <Image 
                        src={src} 
                        alt="Clinic Work" 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out" 
                        referrerPolicy="no-referrer" 
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                    </div>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* Premium Treatments Master-Detail Section */}
      <section id="services" className="bg-[#f8f9fa] text-slate-900 py-32 rounded-t-[3rem] relative z-20 mt-[-2rem] border-t border-white/20 shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none rounded-t-[3rem]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="mb-20 max-w-3xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl lg:text-[4rem] font-serif text-slate-950 mb-8 tracking-tight leading-[1.1]"
            >
              The Portfolio <br/><span className="text-amber-500 italic drop-shadow-sm">of Care.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
              className="text-slate-500 text-lg md:text-xl font-light max-w-2xl leading-relaxed"
            >
              We do not perform procedures; we execute architectural masterpieces. Discover our comprehensive suite of advanced aesthetic and structural treatments.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left: Scrollable Master List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="sticky top-32 max-h-[75vh] overflow-y-auto pr-4 scrollbar-hide space-y-3 pb-8">
                {treatments.map((tx, idx) => (
                  <button
                    key={tx.id}
                    onClick={() => setActiveTreatment(idx)}
                    className={`w-full text-left p-6 lg:p-8 rounded-3xl transition-all duration-500 flex items-center justify-between group border ${
                      activeTreatment === idx 
                        ? "bg-[#0B1021] border-[#0B1021] text-white shadow-[0_20px_40px_rgba(11,16,33,0.15)] scale-[1.02]" 
                        : "bg-white border-slate-100 text-slate-600 hover:bg-slate-50 hover:shadow-lg hover:border-slate-200"
                    }`}
                  >
                    <div>
                      <h3 className={`text-xl font-serif mb-2 transition-colors duration-300 ${activeTreatment === idx ? "text-white" : "text-slate-900 group-hover:text-amber-500"}`}>
                        {tx.title}
                      </h3>
                      <p className={`text-sm font-light transition-colors duration-300 ${activeTreatment === idx ? "text-white/70" : "text-slate-500"}`}>
                        {tx.tagline}
                      </p>
                    </div>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${activeTreatment === idx ? "bg-white/10" : "bg-slate-100 group-hover:bg-amber-100"}`}>
                      <ChevronRight className={`w-5 h-5 transition-transform duration-500 ${activeTreatment === idx ? "text-amber-400 rotate-90 lg:rotate-0" : "text-slate-400 group-hover:text-amber-500 group-hover:translate-x-1"}`} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Sticky Detail View */}
            <div className="lg:col-span-7">
              <div className="sticky top-32 rounded-[3rem] bg-white border border-slate-100 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative min-h-[650px] flex flex-col">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTreatment}
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex flex-col h-full bg-white"
                  >
                    {/* Header Image Area */}
                    <div className="relative h-[22rem] w-full group overflow-hidden">
                      <Image 
                        src={treatments[activeTreatment].image} 
                        alt={treatments[activeTreatment].title}
                        fill
                        className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1021] via-[#0B1021]/50 to-transparent opacity-90" />
                      
                      <div className="absolute bottom-8 left-10 right-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold uppercase tracking-widest mb-4 shadow-xl">
                          <Activity className="w-3.5 h-3.5 text-amber-400" /> Treatment Protocol
                        </div>
                        <h3 className="text-4xl md:text-5xl font-serif text-white leading-tight drop-shadow-md">{treatments[activeTreatment].title}</h3>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-10 lg:p-12 flex-1 overflow-y-auto bg-white">
                      
                      <div className="mb-10">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500 mb-4 flex items-center gap-2">
                          <Quote className="w-4 h-4" /> Why do I need this?
                        </h4>
                        <p className="text-slate-700 font-light leading-relaxed text-lg lg:text-xl">
                          {treatments[activeTreatment].why}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-10 mb-10">
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-5">Core Benefits</h4>
                          <ul className="space-y-4">
                            {treatments[activeTreatment].benefits.map((benefit, i) => (
                              <li key={i} className="flex items-start gap-4 group">
                                <div className="mt-0.5 w-5 h-5 rounded-full bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                                </div>
                                <span className="text-slate-600 font-light text-sm md:text-base leading-tight pt-0.5">{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="space-y-8">
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3 flex items-center gap-2">
                              <HeartPulse className="w-4 h-4" /> Recovery
                            </h4>
                            <p className="text-slate-600 font-light text-sm md:text-base">{treatments[activeTreatment].recovery}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3 flex items-center gap-2">
                              <Clock className="w-4 h-4" /> Duration
                            </h4>
                            <p className="text-slate-600 font-light text-sm md:text-base">{treatments[activeTreatment].duration}</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100/50 mb-10 hover:bg-slate-100/50 transition-colors duration-500">
                        <div className="grid sm:grid-cols-2 gap-8">
                          <div>
                            <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3 flex items-center gap-2">
                              <Zap className="w-4 h-4 text-amber-500" /> Technology Used
                            </h4>
                            <p className="text-slate-800 text-sm md:text-base font-medium">{treatments[activeTreatment].technology}</p>
                          </div>
                          <div>
                            <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3 flex items-center gap-2">
                              <Shield className="w-4 h-4 text-amber-500" /> Ideal Patient
                            </h4>
                            <p className="text-slate-800 text-sm md:text-base font-medium">{treatments[activeTreatment].suitable}</p>
                          </div>
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6 mt-auto">
                        <div className="text-slate-500 text-sm font-light italic">Questions about {treatments[activeTreatment].title}?</div>
                        <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#0B1021] text-white font-medium text-sm flex items-center justify-center gap-3 hover:bg-amber-400 hover:text-[#0B1021] hover:shadow-[0_10px_20px_rgba(251,191,36,0.3)] transition-all duration-500 ease-out hover:scale-105">
                          Book Consultation <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Cinematic Before & After Section */}
      <section className="bg-[#050812] py-32 relative overflow-hidden text-white rounded-t-[3rem] mt-[-2rem] z-30 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border-t border-white/5">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl lg:text-[4rem] font-serif text-white mb-6 tracking-tight leading-[1.1]"
            >
              Life-changing <br/><span className="text-amber-500 italic drop-shadow-sm">Transformations.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
              className="text-white/60 text-lg md:text-xl font-light max-w-2xl"
            >
              Witness the power of structural and aesthetic precision. Real patients. Real masterpieces.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            
            {/* Interactive Image Slider */}
            <div className="lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/10 select-none cursor-ew-resize"
              >
                
                {/* After Image (Background) */}
                <Image 
                  src="https://picsum.photos/seed/aftersmiledetail/1200/900" 
                  alt="After Treatment" 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
                <div className="absolute bottom-8 right-8 px-5 py-2.5 bg-[#0B1021]/80 backdrop-blur-xl rounded-full text-white text-xs font-semibold tracking-widest uppercase border border-white/10 z-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  After
                </div>

                {/* Before Image */}
                <div 
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <Image 
                    src="https://picsum.photos/seed/beforesmiledetail/1200/900" 
                    alt="Before Treatment" 
                    fill
                    className="object-cover grayscale-[0.5] contrast-125"
                    referrerPolicy="no-referrer"
                    draggable={false}
                  />
                  <div className="absolute bottom-8 left-8 px-5 py-2.5 bg-white/10 backdrop-blur-xl rounded-full text-white text-xs font-semibold tracking-widest uppercase border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                    Before
                  </div>
                </div>

                {/* Slider Handle */}
                <div 
                  className="absolute top-0 bottom-0 z-30 w-0.5 bg-amber-400 flex items-center justify-center pointer-events-none shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                  style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="w-14 h-14 bg-amber-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.4)] pointer-events-auto transform transition-transform duration-300 group-hover:scale-110 border-4 border-[#050812]">
                    <ArrowLeftRight className="w-6 h-6 text-[#050812]" />
                  </div>
                </div>

                {/* Invisible Input for dragging */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 z-40 w-full h-full opacity-0 cursor-ew-resize m-0 p-0"
                />
              </motion.div>
            </div>

            {/* Story & Details */}
            <div className="lg:col-span-5">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h3 className="text-3xl lg:text-4xl font-serif mb-3 leading-tight">Elena&apos;s Transformation</h3>
                <p className="text-amber-400 text-xs font-semibold tracking-[0.2em] uppercase mb-10">Master Ceramist Collection</p>

                <div className="relative mb-12 p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
                  <Quote className="absolute -left-4 -top-4 w-12 h-12 text-amber-500/20" />
                  <p className="text-white/80 font-light leading-relaxed relative z-10 text-lg md:text-xl font-serif italic">
                    &quot;I spent 15 years hiding my smile in photos. Dr. Pallav didn&apos;t just fix my teeth; he completely changed how I carry myself in the world. The attention to detail is truly architectural.&quot;
                  </p>
                </div>

                {/* Treatment Details */}
                <div className="space-y-8 mb-12">
                  <div className="pb-8 border-b border-white/5">
                    <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-3 flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-amber-500" /> Treatment Protocol</h4>
                    <p className="text-white/80 font-light text-sm md:text-base leading-relaxed">10 Upper E-Max Porcelain Veneers, Micro-Esthetic Gingival Contouring, and Laser Whitening Integration.</p>
                  </div>
                  <div className="pb-8 border-b border-white/5">
                    <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-3 flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-amber-500" /> Recovery & Timeline</h4>
                    <p className="text-white/80 font-light text-sm md:text-base leading-relaxed">Completed in precisely 14 days over 3 private appointments. Immediate structural function with zero downtime.</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-5">
                  <button className="px-8 py-4.5 rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 text-[#050812] font-semibold flex items-center justify-center gap-3 hover:scale-105 transition-all duration-500 ease-out shadow-[0_0_30px_rgba(251,191,36,0.3)]">
                    Design My Smile <ArrowRight className="w-5 h-5" />
                  </button>
                  <button className="px-8 py-4.5 rounded-full border border-white/10 text-white font-medium flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all duration-500 ease-out backdrop-blur-sm">
                    View Gallery
                  </button>
                </div>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials & Happy Moments Section */}
      <section className="bg-slate-50 py-32 relative overflow-hidden rounded-t-[3rem] mt-[-2rem] z-40 border-t border-slate-200">
        {/* Subtle background gradients */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        <div className="absolute -left-1/4 top-0 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
        <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 mb-8 shadow-sm"
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-slate-600 text-xs font-semibold tracking-widest uppercase">Trusted by Thousands</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl lg:text-[4rem] font-serif text-slate-950 mb-8 tracking-tight leading-[1.1]"
            >
              A Legacy of <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 italic drop-shadow-sm">Happy Moments.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              className="text-slate-500 text-lg md:text-xl font-light leading-relaxed"
            >
              Don&apos;t just take our word for it. Hear from the visionaries, executives, and individuals whose lives we&apos;ve transformed.
            </motion.p>
          </div>

          {/* Testimonial Bento Grid */}
          <div className="grid md:grid-cols-12 gap-8 mb-20">
            
            {/* Highlight Video Testimonial */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="md:col-span-8 relative rounded-[3rem] overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.1)] h-[550px] border border-slate-200/50 cursor-pointer"
            >
              <Image 
                src="https://picsum.photos/seed/videotestimonial1/1200/800" 
                alt="Patient Video Testimonial" 
                fill 
                className="object-cover transition-transform duration-[2s] group-hover:scale-105 ease-out" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent transition-opacity duration-500" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ease-out">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:bg-white/30 hover:border-white/50 transition-all duration-300">
                  <Play className="w-10 h-10 text-white fill-white ml-2 transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>

              {/* Details Overlay */}
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <h3 className="text-white text-3xl font-serif mb-4 leading-tight max-w-xl">&quot;The absolute pinnacle of luxury and care. It felt more like a spa than a clinic.&quot;</h3>
                  <div className="flex items-center gap-4 text-white/70 text-sm">
                    <span className="font-medium text-white tracking-wide">Sarah Jenkins</span>
                    <span className="w-1.5 h-1.5 bg-white/30 rounded-full" />
                    <span className="flex items-center gap-1.5 font-light"><MapPin className="w-4 h-4" /> Beverly Hills, CA</span>
                  </div>
                </div>
                <div className="hidden sm:flex flex-col items-end text-right">
                  <span className="px-4 py-1.5 bg-white/20 backdrop-blur-xl rounded-full text-xs font-semibold uppercase tracking-widest text-white mb-2 border border-white/20 shadow-lg">Veneers</span>
                  <span className="text-white/60 text-[10px] font-semibold uppercase tracking-[0.2em]">Treatment</span>
                </div>
              </div>
            </motion.div>

            {/* Google Review Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
              className="md:col-span-4 rounded-[3rem] bg-white p-10 border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col justify-between group hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all duration-500"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400 group-hover:scale-110 transition-transform duration-300" style={{ transitionDelay: `${i * 50}ms` }} />)}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm group-hover:bg-slate-100 transition-colors duration-300">
                    <span className="text-blue-500 font-bold font-serif text-lg">G</span>
                  </div>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light italic">
                  &quot;I flew in from London specifically to see Dr. Pallav. The level of precision and the concierge service provided by the team is unmatched globally. My implants feel incredibly natural.&quot;
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-900 text-lg">James Rutherford</div>
                <div className="text-slate-400 text-sm flex items-center gap-1.5 mt-1 font-light"><MapPin className="w-3.5 h-3.5" /> London, UK</div>
                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-[0.2em]">
                  <Activity className="w-3.5 h-3.5 text-amber-500" /> Full Mouth
                </div>
              </div>
            </motion.div>

            {/* Instagram / Photo Review */}
            <motion.a 
              href="https://www.instagram.com/orthodontist_patna?igsh=MWRydWIza3hsbnp3ag=="
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              className="md:col-span-4 rounded-[3rem] relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.05)] h-[450px] block cursor-pointer border border-slate-200/50"
            >
              <Image src="https://picsum.photos/seed/instagramreview1/600/800" alt="Patient Selfie" fill className="object-cover transition-transform duration-[1.5s] group-hover:scale-105 ease-out" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent" />
              
              <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-500 shadow-lg">
                <Instagram className="w-5 h-5 text-white" />
              </div>

              <div className="absolute bottom-8 left-8 right-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <p className="text-white text-sm font-light mb-6 line-clamp-3 leading-relaxed">
                  &quot;Can&apos;t stop smiling! @BalajiDental absolutely completely exceeded my expectations. The clinic is stunning and the team makes you feel like royalty. 🤍✨&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden relative border border-white/30 shadow-md">
                    <Image src="https://picsum.photos/seed/patient1/100/100" alt="User" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium tracking-wide">@emily.chen</div>
                    <div className="text-white/60 text-[10px] font-semibold uppercase tracking-widest mt-1">Laser Whitening</div>
                  </div>
                </div>
              </div>
            </motion.a>

            {/* Written Review Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="md:col-span-4 rounded-[3rem] bg-[#050812] text-white p-10 border border-[#1f2937] shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex flex-col justify-between group hover:shadow-[0_30px_60px_rgba(0,0,0,0.3)] transition-all duration-500"
            >
              <div>
                <Quote className="w-10 h-10 text-amber-500/30 mb-8 group-hover:scale-110 group-hover:text-amber-500/50 transition-all duration-500 origin-left" />
                <p className="text-white/80 text-lg leading-relaxed mb-8 font-light italic">
                  &quot;The invisible aligners completely transformed my bite in just 8 months. What impressed me most was the 3D predictive modeling—Dr. Pallav showed me exactly what my smile would look like before we even started.&quot;
                </p>
              </div>
              <div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <div className="font-medium text-lg tracking-wide">Michael T.</div>
                <div className="text-white/40 text-sm flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> New York, NY</div>
                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs font-medium text-white/50 uppercase tracking-widest">
                  Invisible Aligners
                </div>
              </div>
            </motion.div>

            {/* Video Thumbnail 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="md:col-span-4 rounded-[2.5rem] relative overflow-hidden group shadow-[0_10px_40px_rgba(0,0,0,0.03)] h-[400px]"
            >
              <Image src="https://picsum.photos/seed/videotestimonial2/600/800" alt="Patient Video" fill className="object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/10 transition-colors duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 cursor-pointer group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6">
                <div className="px-3 py-1 bg-[#0B1021]/80 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/10 flex items-center gap-2">
                  <Video className="w-3.5 h-3.5" /> Watch Story
                </div>
              </div>
            </motion.div>
          </div>

          {/* Happy Moments Photo Gallery (Horizontal Scroll/Grid) */}
          <div className="mt-32 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-6">
              <div>
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-3xl md:text-4xl font-serif text-slate-900 mb-3"
                >
                  Happy Moments
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
                  className="text-slate-500 font-light text-lg"
                >
                  Captured brilliance from our community.
                </motion.p>
              </div>
              <motion.button 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="hidden sm:flex items-center gap-3 px-8 py-4 rounded-full border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-100 hover:border-slate-300 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Camera className="w-4 h-4" /> View Full Gallery
              </motion.button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { seed: "gallery1", height: "h-[350px] md:h-[450px]", delay: 0 },
                { seed: "gallery2", height: "h-[250px] md:h-[300px] mt-auto", delay: 0.1 },
                { seed: "gallery3", height: "h-[400px] md:h-[500px]", delay: 0.2 },
                { seed: "gallery4", height: "h-[300px] md:h-[350px] mt-auto", delay: 0.3 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: item.delay, duration: 0.8, ease: "easeOut" }}
                  className={`relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-slate-200/50 ${item.height}`}
                >
                  <Image src={`https://picsum.photos/seed/${item.seed}/400/600`} alt="Gallery" fill className="object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-500" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-xl border border-white/30">
                      <HeartPulse className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Clinic Experience */}
      <section id="clinic" className="bg-[#050812] text-white py-32 relative overflow-hidden rounded-t-[3rem] mt-[-2rem] z-50 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border-t border-white/5">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative rounded-[3rem] overflow-hidden aspect-[4/5] w-full shadow-[0_30px_60px_rgba(0,0,0,0.6)] group border border-white/10"
            >
              <Image 
                src="https://picsum.photos/seed/lounge/800/1000" 
                alt="Clinic Lounge" 
                fill
                className="object-cover transition-transform duration-[3s] group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[3rem] pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050812] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white text-[10px] font-semibold uppercase tracking-widest shadow-xl">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Five-Star Environment
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-5xl lg:text-[4rem] font-serif mb-12 tracking-tight leading-[1.1]"
            >
              Not a clinic.<br /><span className="text-amber-500 italic drop-shadow-sm">A sanctuary.</span>
            </motion.h2>
            <div className="space-y-12">
              {[
                { num: "01", title: "Private Suites", desc: "Your consultation and treatments take place in sound-isolated, climate-controlled suites designed for absolute privacy and comfort." },
                { num: "02", title: "Concierge Service", desc: "From the moment you arrive, our dedicated hospitality team anticipates your needs, ensuring a seamless, stress-free experience." },
                { num: "03", title: "Master Ceramists", desc: "Our in-house artisan lab works directly alongside your doctor to shade-match and sculpt your restorations in real-time." }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.15, duration: 0.8, ease: "easeOut" }}
                  className="flex gap-6 lg:gap-8 group"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center group-hover:border-amber-500/50 group-hover:bg-amber-500/10 transition-all duration-500 shadow-lg">
                    <span className="text-amber-400 font-serif text-lg">{item.num}</span>
                  </div>
                  <div>
                    <h4 className="text-xl md:text-2xl font-medium mb-3 tracking-wide">{item.title}</h4>
                    <p className="text-white/60 font-light leading-relaxed text-sm md:text-base max-w-md">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Contact Section */}
      <section id="contact" className="bg-[#0B1021] py-32 relative overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl lg:text-[4rem] font-serif text-white mb-6 tracking-tight leading-[1.1]"
            >
              Visit our <br/><span className="text-amber-500 italic drop-shadow-sm">Sanctuary.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
              className="text-white/60 text-lg md:text-xl font-light leading-relaxed"
            >
              Experience the pinnacle of dental care at Balaji Dental Clinic. Connect with us to reserve your private consultation.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* Left: Contact Info & Action Cards */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Primary Contact Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="p-10 rounded-[3rem] bg-[#12182B] border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group hover:border-white/10 transition-colors duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <h3 className="text-3xl font-serif text-white mb-10 tracking-wide">Connect</h3>
                
                <div className="space-y-8 relative z-10">
                  <a href="tel:+919934885664" className="flex items-center gap-5 text-white/80 hover:text-amber-400 transition-colors group/link">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover/link:border-amber-400/50 group-hover/link:bg-amber-400/10 transition-all duration-300 shadow-md">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-1.5">Direct Line</div>
                      <div className="text-lg md:text-xl tracking-wide">+91 99348 85664</div>
                    </div>
                  </a>

                  <a href="https://wa.me/919934885664" target="_blank" rel="noreferrer" className="flex items-center gap-5 text-white/80 hover:text-green-400 transition-colors group/link">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover/link:border-green-400/50 group-hover/link:bg-green-400/10 transition-all duration-300 shadow-md">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-1.5">WhatsApp</div>
                      <div className="text-lg md:text-xl tracking-wide">Chat with Concierge</div>
                    </div>
                  </a>

                  <a href="mailto:drparijatpallav@gmail.com" className="flex items-center gap-5 text-white/80 hover:text-amber-400 transition-colors group/link">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover/link:border-amber-400/50 group-hover/link:bg-amber-400/10 transition-all duration-300 shadow-md">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-1.5">Email</div>
                      <div className="text-lg tracking-wide truncate">drparijatpallav@gmail.com</div>
                    </div>
                  </a>
                </div>
              </motion.div>

              {/* Timing & Emergency Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
                className="p-10 rounded-[3rem] bg-[#12182B] border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex-1 flex flex-col justify-between hover:border-white/10 transition-colors duration-500 relative overflow-hidden group"
              >
                <div>
                  <h4 className="text-sm font-medium uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500" /> Clinic Timings
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between text-white/80 font-light border-b border-white/5 pb-2">
                      <span>Mon - Sat</span>
                      <span className="text-white font-medium">10:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between text-white/80 font-light">
                      <span>Sunday</span>
                      <span className="text-amber-400 font-medium">By Appointment Only</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3 text-rose-400">
                    <AlertCircle className="w-5 h-5" />
                    <div>
                      <div className="text-sm font-medium">Emergency Care</div>
                      <div className="text-xs opacity-80">Priority assistance available 24/7</div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Right: Map & Location Details */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative w-full h-[400px] lg:h-[500px] rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.4)] group"
              >
                <iframe 
                  src="https://maps.google.com/maps?q=Balaji%20dental%20clinic&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                  className="absolute inset-0 w-full h-full grayscale-[0.9] contrast-125 opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[1.5s] ease-in-out"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                
                {/* Floating Navigation Card */}
                <div className="absolute bottom-8 left-8 right-8 p-8 rounded-[2rem] bg-[#12182B]/90 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                  <div>
                    <h3 className="text-white font-serif text-2xl mb-2">Balaji Dental Clinic</h3>
                    <p className="text-white/60 text-sm font-light flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-500" /> Premium Care Location
                    </p>
                  </div>
                  <a href="https://maps.app.goo.gl/dLs4VAe9BpmUVNmdA" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-[#12182B] font-semibold text-sm flex items-center justify-center gap-3 hover:bg-amber-400 hover:scale-105 transition-all duration-300 shadow-lg">
                    <Navigation className="w-4 h-4" /> Get Directions
                  </a>
                </div>
              </motion.div>

              {/* Parking & Amenities */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-md grid sm:grid-cols-2 gap-8"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Car className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium text-base tracking-wide">VIP Parking</div>
                    <div className="text-white/50 text-xs font-light mt-1">Dedicated spaces available</div>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <CalendarHeart className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium text-base tracking-wide">Easy Booking</div>
                    <div className="text-white/50 text-xs font-light mt-1">Seamless scheduling process</div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
          
          {/* Large CTA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-32 text-center"
          >
            <button className="px-12 py-6 rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 text-[#050812] font-semibold text-lg hover:scale-105 transition-transform duration-500 shadow-[0_0_50px_rgba(251,191,36,0.3)]">
              Book Your Appointment
            </button>
          </motion.div>
          
        </div>
      </section>

      {/* Beautiful Footer */}
      <footer className="bg-[#050812] py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 lg:gap-16 mb-20">
            
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-200 to-amber-500 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-[#050812]" />
                </div>
                <span className="font-serif text-2xl tracking-[0.2em] text-white">BALAJI DENTAL</span>
              </div>
              <p className="text-white/50 font-light max-w-md mb-10 leading-relaxed text-sm md:text-base">
                Architectural perfection in dentistry. Experience unparalleled luxury, privacy, and precision in our state-of-the-art clinic.
              </p>
              <div className="flex gap-5">
                <a href="https://www.instagram.com/orthodontist_patna?igsh=MWRydWIza3hsbnp3ag==" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white/60 hover:bg-amber-400 hover:text-[#050812] hover:border-amber-400 transition-all duration-300 shadow-md">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white/60 hover:bg-amber-400 hover:text-[#050812] hover:border-amber-400 transition-all duration-300 shadow-md">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white/60 hover:bg-amber-400 hover:text-[#050812] hover:border-amber-400 transition-all duration-300 shadow-md">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-8 uppercase tracking-[0.2em] text-xs">Treatments</h4>
              <ul className="space-y-5">
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">Porcelain Veneers</a></li>
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">Dental Implants</a></li>
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">Invisible Aligners</a></li>
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">Smile Makeover</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-8 uppercase tracking-[0.2em] text-xs">The Clinic</h4>
              <ul className="space-y-5">
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">About Dr. Pallav</a></li>
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">The Experience</a></li>
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">Patient Stories</a></li>
                <li><a href="#" className="text-white/50 hover:text-amber-400 font-light text-sm transition-colors tracking-wide">Contact Us</a></li>
              </ul>
            </div>
            
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-light text-white/40 tracking-wider">
            <p>© {new Date().getFullYear()} Balaji Dental Clinic. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
