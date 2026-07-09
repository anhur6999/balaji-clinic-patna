import fs from 'fs';
import path from 'path';
import AboutDoctorClient from './AboutDoctorClient';

export default function AboutDoctor() {
  let doctorImgUrl = "https://picsum.photos/seed/doctorprofile/800/1200";

  try {
    const imageDir = path.join(process.cwd(), 'public', 'images');
    if (fs.existsSync(imageDir)) {
      const files = fs.readdirSync(imageDir);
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

  return <AboutDoctorClient doctorImgUrl={doctorImgUrl} />;
}
