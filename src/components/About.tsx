import { STORE_INFO } from '../data/storeData';
import { translations } from '../data/translations';
import { MapPin, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  lang: 'fr' | 'en';
  darkMode: boolean;
}

export default function About({ lang, darkMode }: AboutProps) {
  const t = translations[lang].about;

  return (
    <section id="apropos" className={`py-24 border-t transition-colors duration-500 ${
      darkMode ? 'bg-[#141414] border-white/5 text-white' : 'bg-stone-50 border-stone-200 text-stone-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image / Store Interior */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#B89B5E]/30 shadow-2xl">
              <img
                src="/src/assets/images/store_interior_1795780114620.jpg"
                alt="Boutique DsKA Costumes à Lomé"
                className="w-full h-[480px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-xs uppercase font-semibold text-[#B89B5E] tracking-widest mb-1">
                  Maison Fondée à Lomé
                </span>
                <h3 className="text-2xl font-serif font-bold text-white">
                  Agoè Minamadou 1 · Près station TOTAL
                </h3>
              </div>
            </div>
          </div>

          {/* Right Column: Story Text */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="text-xs uppercase font-semibold text-[#B89B5E] tracking-widest mb-3">
              {t.tag}
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
              {t.title}
            </h2>
            <div className="w-16 h-0.5 bg-[#B89B5E] mb-6" />

            <p className={`text-base leading-relaxed mb-6 ${darkMode ? 'text-[#F7F3EC]/80' : 'text-stone-700'}`}>
              {t.p1}
            </p>

            <p className={`text-sm sm:text-base leading-relaxed mb-8 ${darkMode ? 'text-[#F7F3EC]/70' : 'text-stone-600'}`}>
              {t.p2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              <div className={`border p-4 rounded-xl flex items-center gap-3 ${darkMode ? 'bg-[#1A1A1A] border-white/10' : 'bg-white border-stone-200'}`}>
                <CheckCircle2 className="w-5 h-5 text-[#B89B5E] shrink-0" />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-stone-900'}`}>{t.feat1}</span>
              </div>
              <div className={`border p-4 rounded-xl flex items-center gap-3 ${darkMode ? 'bg-[#1A1A1A] border-white/10' : 'bg-white border-stone-200'}`}>
                <CheckCircle2 className="w-5 h-5 text-[#B89B5E] shrink-0" />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-stone-900'}`}>{t.feat2}</span>
              </div>
            </div>

            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#B89B5E] hover:bg-[#DFBE77] text-black text-xs font-bold uppercase tracking-wider rounded-lg shadow-xl transition-all"
            >
              <MapPin className="w-4 h-4" />
              <span>{t.btn}</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
