import { useState } from 'react';
import { GALLERY_IMAGES } from '../data/storeData';
import { translations } from '../data/translations';
import { Maximize2, X } from 'lucide-react';
import { motion } from 'motion/react';

interface GalleryProps {
  lang: 'fr' | 'en';
  darkMode: boolean;
}

export default function Gallery({ lang, darkMode }: GalleryProps) {
  const t = translations[lang].gallery;
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <section 
      id="galerie" 
      className={`py-24 border-t transition-colors duration-500 ${
        darkMode ? 'bg-[#141414] border-white/5 text-white' : 'bg-stone-50 border-stone-200 text-stone-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs uppercase font-semibold text-[#B89B5E] tracking-widest block mb-3">
            {t.tag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">
            {t.title}
          </h2>
          <div className="w-16 h-0.5 bg-[#B89B5E] mx-auto mb-6" />
          <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-[#F7F3EC]/70' : 'text-stone-600'}`}>
            {t.desc}
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              onClick={() => setActiveImage(img.url)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`group relative h-80 rounded-xl overflow-hidden cursor-pointer shadow-xl transition-all duration-300 border ${
                darkMode 
                  ? 'bg-black/60 border-white/10 hover:border-[#B89B5E]/60' 
                  : 'bg-white border-stone-200 hover:border-[#B89B5E]/60 shadow-stone-200'
              }`}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-[11px] font-bold text-[#B89B5E] uppercase tracking-widest mb-1">
                  {img.category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-serif font-bold text-white">
                    {img.title}
                  </h3>
                  <div className="w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#B89B5E] group-hover:text-black transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-200"
        >
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 text-white p-3 rounded-full bg-white/10 hover:bg-white/25 transition-colors z-10"
            aria-label="Fermer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl max-h-[85vh] overflow-hidden rounded-xl border border-[#B89B5E]/30 shadow-2xl">
            <img
              src={activeImage}
              alt="Agrandissement galerie"
              className="w-full h-full object-contain max-h-[80vh]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
}
