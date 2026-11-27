import { STORE_INFO } from '../data/storeData';
import { translations } from '../data/translations';
import { MapPin, Phone, MessageCircle, Clock, Navigation } from 'lucide-react';

interface ContactProps {
  lang: 'fr' | 'en';
  darkMode: boolean;
}

export default function Contact({ lang, darkMode }: ContactProps) {
  const t = translations[lang].contact;

  return (
    <section id="contact" className={`py-24 relative transition-colors duration-500 ${
      darkMode ? 'bg-[#111111] text-white' : 'bg-white text-stone-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Info & Hours */}
          <div className={`border rounded-2xl p-8 shadow-2xl ${
            darkMode ? 'bg-[#181818] border-white/10' : 'bg-stone-50 border-stone-200'
          }`}>
            <h3 className={`text-2xl font-serif font-bold mb-6 ${darkMode ? 'text-white' : 'text-stone-900'}`}>
              {lang === 'fr' ? 'Coordonnées & Horaires' : 'Contact & Hours'}
            </h3>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg border border-[#B89B5E]/30 flex items-center justify-center text-[#B89B5E] shrink-0 mt-1 ${
                  darkMode ? 'bg-black' : 'bg-white shadow-sm'
                }`}>
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-stone-900'}`}>{t.addressTitle}</h4>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-[#F7F3EC]/70' : 'text-stone-600'}`}>{STORE_INFO.address}</p>
                  <p className="text-xs text-[#B89B5E] mt-0.5">{STORE_INFO.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg border border-[#B89B5E]/30 flex items-center justify-center text-[#B89B5E] shrink-0 mt-1 ${
                  darkMode ? 'bg-black' : 'bg-white shadow-sm'
                }`}>
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-stone-900'}`}>{t.phoneTitle}</h4>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-[#F7F3EC]/70' : 'text-stone-600'}`}>{STORE_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg border border-[#B89B5E]/30 flex items-center justify-center text-[#B89B5E] shrink-0 mt-1 ${
                  darkMode ? 'bg-black' : 'bg-white shadow-sm'
                }`}>
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <h4 className={`font-semibold text-sm mb-3 ${darkMode ? 'text-white' : 'text-stone-900'}`}>{t.hoursTitle}</h4>
                  <div className="space-y-2 text-xs">
                    {STORE_INFO.hours.map((h, i) => (
                      <div key={i} className={`flex justify-between py-1 border-b ${darkMode ? 'border-white/5' : 'border-stone-200'}`}>
                        <span className={`font-medium ${darkMode ? 'text-[#F7F3EC]/80' : 'text-stone-700'}`}>{h.day}</span>
                        <span className={h.open ? "text-[#B89B5E] font-semibold" : "text-red-500 font-semibold"}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#B89B5E] hover:bg-[#DFBE77] text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-black" />
                <span>{t.whatsappBtn}</span>
              </a>
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-medium uppercase tracking-wider rounded-lg transition-colors border ${
                  darkMode 
                    ? 'bg-white/10 hover:bg-white/20 text-white border-white/20' 
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-900 border-stone-300'
                }`}
              >
                <Phone className="w-4 h-4 text-[#B89B5E]" />
                <span>{t.callBtn}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Embed */}
          <div className={`border rounded-2xl overflow-hidden shadow-2xl h-[520px] flex flex-col ${
            darkMode ? 'bg-[#181818] border-white/10' : 'bg-stone-50 border-stone-200'
          }`}>
            <div className={`p-4 border-b flex items-center justify-between ${
              darkMode ? 'bg-black/60 border-white/10 text-white' : 'bg-stone-100 border-stone-200 text-stone-900'
            }`}>
              <div className="flex items-center gap-2 text-xs font-medium">
                <Navigation className="w-4 h-4 text-[#B89B5E]" />
                <span>Agoè Minamadou 1, Lomé, Togo</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=6.225933,1.1931042`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#B89B5E] hover:underline flex items-center gap-1 font-semibold"
              >
                <span>{t.openMaps}</span>
              </a>
            </div>
            <div className="flex-1 w-full relative">
              <iframe
                title="DsKA Costumes Localisation Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2995543!2d1.1931042!3d6.225933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMzMuNCJOIDHCsDExJzM1LjIiRQ!5e0!3m2!1sfr!2stg!4v1650000000000!5m2!1sfr!2stg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={`w-full h-full ${darkMode ? 'filter contrast-125 invert-90 hue-rotate-180' : ''}`}
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
