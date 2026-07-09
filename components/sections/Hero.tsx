import fs from 'fs';
import path from 'path';
import HeroClient from './HeroClient';

export default function Hero() {
  let heroBgUrl = "https://picsum.photos/seed/dentalhero/800/1000";
  let doctorImgUrl = "https://picsum.photos/seed/doctorhero/600/800";
  
  try {
    const imageDir = path.join(process.cwd(), 'public', 'images');
    if (fs.existsSync(imageDir)) {
      const files = fs.readdirSync(imageDir);
      
      const receptionFile = files.find(f => {
        const lf = f.toLowerCase();
        return lf.includes('clinic-reception') || lf.includes('clinic');
      });
      if (receptionFile) {
        heroBgUrl = `/images/${receptionFile}`;
      }
      
      const doctorFile = files.find(f => {
        const lf = f.toLowerCase();
        return lf.includes('doctor-profile') || lf.includes('doctor') || lf.includes('drparijat');
      });
      if (doctorFile) {
        doctorImgUrl = `/images/${doctorFile}`;
      }
    }
  } catch (e) {
    console.error("Could not read images directory", e);
  }

  return <HeroClient heroBgUrl={heroBgUrl} doctorImgUrl={doctorImgUrl} />;
}
