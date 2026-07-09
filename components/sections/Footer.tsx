'use client';

const BOOKING_LINK = "https://remedoapp.com/rweb/doctors/drparijatpallav?param=booking&utm_source=gmb&utm_medium=appt_link&utm_campaign=tu&rwg_token=AE37R_j2ICn45l3pxEVA8gUOJ8AVsZRVme5K3vEXqcFEkfa93ggrkHsTjllOLZt5laj7Zl9yXCY0QlmTiPINzdGu3t5UuxFnOg%3D%3D";

export default function Footer() {
  return (
    <footer className="bg-navy-light text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="text-xl font-serif font-semibold tracking-tight mb-4">Balaji Dental</div>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            Luxury, precision, and pain-free dentistry in the heart of India by Dr. Parijat Pallav M.D.S.
          </p>
        </div>
        
        <div>
          <h4 className="font-serif text-lg mb-4 text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-gold transition-colors">About Doctor</a></li>
            <li><a href="#treatments" className="hover:text-gold transition-colors">Treatments</a></li>
            <li><a href="#gallery" className="hover:text-gold transition-colors">Clinic Tour</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4 text-gold">Connect</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">Instagram</a></li>
            <li><a href="https://wa.me/919934885664" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">WhatsApp</a></li>
            <li><a href="mailto:drparijatpallav@gmail.com" className="hover:text-gold transition-colors">Email Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4 text-gold">Appointments</h4>
          <a 
            href={BOOKING_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-block px-6 py-3 bg-white text-navy font-medium rounded-full text-sm hover:bg-gold transition-colors duration-300"
          >
            Book Now
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/40">
        <p>© {new Date().getFullYear()} Balaji Dental and Orthodontic Clinic. All rights reserved.</p>
      </div>
    </footer>
  );
}
