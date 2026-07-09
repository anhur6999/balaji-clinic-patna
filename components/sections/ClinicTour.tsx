import fs from 'fs';
import path from 'path';
import ClinicTourClient from './ClinicTourClient';

export default function ClinicTour() {
  let localImages: string[] = [];
  
  try {
    const imageDir = path.join(process.cwd(), 'public', 'images');
    if (fs.existsSync(imageDir)) {
      const files = fs.readdirSync(imageDir);
      localImages = files
        .filter(f => f.match(/\.(jpg|jpeg|png|webp)$/i))
        .map(f => `/images/${f}`);
    }
  } catch (e) {
    console.error("Could not read images directory", e);
  }

  // Use local images if they exist, otherwise use placeholders so layout doesn't break
  const displayImages = localImages.length > 0 ? localImages : [
    "https://picsum.photos/seed/clinic1/800/600",
    "https://picsum.photos/seed/clinic2/800/1200",
    "https://picsum.photos/seed/clinic3/800/600",
    "https://picsum.photos/seed/clinic4/800/800",
    "https://picsum.photos/seed/clinic5/800/600",
    "https://picsum.photos/seed/clinic6/800/800"
  ];

  return (
    <section id="gallery" className="py-24 bg-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4">
            The Space
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6">
            A Sanctuary of Precision.
          </h3>
          
          {localImages.length === 0 && (
            <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-dashed border-gold/50 text-white/80 text-sm max-w-lg mx-auto">
              <p className="font-semibold text-gold mb-2">Notice to Dr. Parijat:</p>
              <p>Drag and drop your real clinic photos into the <strong>public/images</strong> folder in the left sidebar to automatically replace these placeholders!</p>
            </div>
          )}
        </div>

        <ClinicTourClient images={displayImages} />
      </div>
    </section>
  );
}
