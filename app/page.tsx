import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import AboutDoctor from '@/components/sections/AboutDoctor';
import Technology from '@/components/sections/Technology';
import Treatments from '@/components/sections/Treatments';
import ClinicTour from '@/components/sections/ClinicTour';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="bg-warm-white min-h-screen">
      <Navbar />
      <Hero />
      <AboutDoctor />
      <Treatments />
      <Technology />
      <ClinicTour />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
