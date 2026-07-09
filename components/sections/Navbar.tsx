'use client';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Instagram } from 'lucide-react';
import Image from 'next/image';

const BOOKING_LINK = "https://remedoapp.com/rweb/doctors/drparijatpallav?param=booking&utm_source=gmb&utm_medium=appt_link&utm_campaign=tu&rwg_token=AE37R_j2ICn45l3pxEVA8gUOJ8AVsZRVme5K3vEXqcFEkfa93ggrkHsTjllOLZt5laj7Zl9yXCY0QlmTiPINzdGu3t5UuxFnOg%3D%3D";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Technology', href: '#technology' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3 z-50">
          <div className="text-xl md:text-2xl font-serif font-semibold tracking-tight text-navy">
            Balaji Dental
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-navy/80 hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-navy/80 hover:text-gold transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
        </nav>

        <div className="hidden lg:block">
          <a 
            href={BOOKING_LINK}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 bg-navy text-white text-sm font-medium rounded-full hover:bg-gold transition-colors duration-300 shadow-[0_4px_14px_0_rgba(10,25,47,0.39)]"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden z-50 p-2 text-navy"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-white z-40 transition-transform duration-500 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden flex flex-col justify-center items-center gap-8`}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-2xl font-serif text-navy hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={BOOKING_LINK}
            target="_blank"
            rel="noreferrer"
            className="mt-4 px-8 py-4 bg-navy text-white text-lg font-medium rounded-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  );
}
