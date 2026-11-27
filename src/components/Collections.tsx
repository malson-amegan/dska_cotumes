import { COLLECTIONS, STORE_INFO } from '../data/storeData';
import { translations } from '../data/translations';
import { MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface CollectionsProps {
  lang: 'fr' | 'en';
  darkMode: boolean;
}

export default function Collections({ lang, darkMode }: CollectionsProps) {
  const t = translations[lang].collections;

  const getWhatsAppLink = (productName: string) => {
    const text = encodeURIComponent(`Bonjour DsKA Costumes, je souhaite avoir des informations / commander l'article suivant : ${productName}`);
    return `https://wa.me/22899404708?text=${text}`;
  };

  return (
    <section 
      id="collections" 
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

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`group rounded-xl overflow-hidden border transition-all duration-500 flex flex-col justify-between shadow-xl ${
                darkMode 
                  ? 'bg-[#1A1A1A] border-white/10 hover:border-[#B89B5E]/50' 
                  : 'bg-white border-stone-200 hover:border-[#B89B5E]/50 shadow-stone-200'
              }`}
            >
              <div>
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-black/50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  
                  {/* Badge */}
                  {item.badge && (
                    <div className="absolute top-4 left-4 bg-[#B89B5E] text-black text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                      {item.badge}
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#B89B5E] uppercase tracking-wider bg-black/60 px-2.5 py-1 rounded backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="text-xs font-semibold text-white bg-black/60 px-2.5 py-1 rounded backdrop-blur-sm">
                      {item.priceNote}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className={`text-xl font-serif font-bold mb-2 group-hover:text-[#B89B5E] transition-colors ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                    {item.name}
                  </h3>
                  <p className={`text-sm leading-relaxed line-clamp-3 ${darkMode ? 'text-[#F7F3EC]/70' : 'text-stone-600'}`}>
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Card Footer / Action */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <a
                  href={getWhatsAppLink(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#B89B5E] hover:bg-[#DFBE77] text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-black" />
                  <span>{t.orderBtn}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`mt-16 rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl border ${
            darkMode 
              ? 'bg-gradient-to-r from-[#1A1A1A] via-[#222222] to-[#1A1A1A] border-[#B89B5E]/30 text-white' 
              : 'bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 border-[#B89B5E]/40 text-white'
          }`}
        >
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-[#B89B5E]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <Sparkles className="w-8 h-8 text-[#B89B5E] mx-auto mb-4" />
            <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-3">
              {t.bannerTitle}
            </h3>
            <p className="text-sm text-[#F7F3EC]/80 mb-8 leading-relaxed">
              {t.bannerDesc}
            </p>
            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#B89B5E] hover:bg-[#DFBE77] text-black text-xs font-bold uppercase tracking-wider rounded-lg shadow-xl transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>{t.bannerBtn}</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
