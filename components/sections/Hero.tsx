import fs from 'fs';
import path from 'path';
import HeroClient from './HeroClient';

export default function Hero() {
  let hasClinicReception = false;
  let hasDoctorProfile = false;
  
  try {
    const imageDir = path.join(process.cwd(), 'public', 'images');
    if (fs.existsSync(imageDir)) {
      const files = fs.readdirSync(imageDir).map(f => f.toLowerCase());
      hasClinicReception = files.some(f => f.includes('clinic-reception') || f.includes('clinic'));
      hasDoctorProfile = files.some(f => f.includes('doctor-profile') || f.includes('doctor') || f.includes('drparijat'));
    }
  } catch (e) {
    console.error("Could not read images directory", e);
  }

  // Fallback to picsum placeholders if user hasn't uploaded specific images yet
  const heroBgUrl = hasClinicReception ? "/images/clinic-reception.jpg" : "https://picsum.photos/seed/dentalhero/800/1000";
  const doctorImgUrl = hasDoctorProfile ? "/images/doctor-profile.jpg" : "https://picsum.photos/seed/doctorhero/600/800";

  return <HeroClient heroBgUrl={heroBgUrl} doctorImgUrl={doctorImgUrl} />;
}
