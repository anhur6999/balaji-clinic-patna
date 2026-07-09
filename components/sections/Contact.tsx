'use client';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowRight, MessageCircle } from 'lucide-react';

const BOOKING_LINK = "https://remedoapp.com/rweb/doctors/drparijatpallav?param=booking&utm_source=gmb&utm_medium=appt_link&utm_campaign=tu&rwg_token=AE37R_j2ICn45l3pxEVA8gUOJ8AVsZRVme5K3vEXqcFEkfa93ggrkHsTjllOLZt5laj7Zl9yXCY0QlmTiPINzdGu3t5UuxFnOg%3D%3D";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4">Visit Us</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Begin Your <br />Smile Journey.
            </h3>
            
            <div className="space-y-8 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">Location</h4>
                  <p className="text-white/70 leading-relaxed max-w-sm">
                    Balaji Dental and Orthodontic Clinic<br/>
                    <a href="https://maps.app.goo.gl/dLs4VAe9BpmUVNmdA" target="_blank" rel="noreferrer" className="text-gold hover:underline mt-1 inline-block">Get Directions</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">Phone & WhatsApp</h4>
                  <p className="text-white/70">
                    <a href="tel:+919934885664" className="hover:text-gold transition-colors">+91 99348 85664</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">Email</h4>
                  <p className="text-white/70">
                    <a href="mailto:drparijatpallav@gmail.com" className="hover:text-gold transition-colors">drparijatpallav@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href={BOOKING_LINK}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-white text-navy font-medium rounded-full flex items-center justify-center gap-3 hover:bg-gold transition-colors duration-300"
              >
                Book Appointment <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/919934885664"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-green-500 text-white font-medium rounded-full flex items-center justify-center gap-3 hover:bg-green-600 transition-colors duration-300"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="h-[500px] rounded-[2rem] overflow-hidden"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115132.86107248301!2d85.25368228306059!3d25.608175567086884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5844f0bb6903%3A0x8fba56f8f1088481!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1715424563821!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
