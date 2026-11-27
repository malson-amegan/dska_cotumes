import { PILLARS } from '../data/storeData';
import { Shield, Sparkles, Scissors, Users } from 'lucide-react';

interface WhyUsProps {
  lang: 'fr' | 'en';
  darkMode: boolean;
}

export default function WhyUs({ lang, darkMode }: WhyUsProps) {
  const icons = [
    <Sparkles className="w-6 h-6 text-[#B89B5E]" />,
    <Users className="w-6 h-6 text-[#B89B5E]" />,
    <Scissors className="w-6 h-6 text-[#B89B5E]" />,
    <Shield className="w-6 h-6 text-[#B89B5E]" />
  ];

  return (
    <section id="atouts" className={`py-24 relative overflow-hidden transition-colors duration-500 ${
      darkMode ? 'bg-[#111111] text-white' : 'bg-white text-stone-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-semibold text-[#B89B5E] tracking-widest block mb-3">
            {lang === 'fr' ? 'Pourquoi Choisir DsKA Costumes' : 'Why Choose DsKA Costumes'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">
            {lang === 'fr' ? "L'Art de l'Habillage Masculin" : "The Art of Men's Tailoring"}
          </h2>
          <div className="w-16 h-0.5 bg-[#B89B5E] mx-auto mb-6" />
          <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-[#F7F3EC]/70' : 'text-stone-600'}`}>
            {lang === 'fr' 
              ? "Reconnu à Lomé pour notre exigence et notre service irréprochable, chaque client repart avec la certitude d'une élégance absolue."
              : "Recognized in Lomé for our uncompromising standards and impeccable service, every client leaves with absolute elegance."
            }
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              className={`border p-8 rounded-xl transition-all duration-300 flex flex-col justify-between group shadow-xl ${
                darkMode 
                  ? 'bg-[#181818] border-white/10 hover:border-[#B89B5E]/40' 
                  : 'bg-stone-50 border-stone-200 hover:border-[#B89B5E]/40 shadow-stone-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-lg border border-[#B89B5E]/30 flex items-center justify-center group-hover:scale-110 transition-transform ${darkMode ? 'bg-black/60' : 'bg-white shadow-sm'}`}>
                    {icons[idx]}
                  </div>
                  <span className="font-serif text-3xl font-bold text-[#B89B5E]/40 group-hover:text-[#B89B5E] transition-colors">
                    {pillar.number}
                  </span>
                </div>
                <h3 className={`text-xl font-serif font-bold mb-3 group-hover:text-[#B89B5E] transition-colors ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                  {pillar.title}
                </h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-[#F7F3EC]/70' : 'text-stone-600'}`}>
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center text-xs text-[#B89B5E] font-semibold uppercase tracking-wider">
                <span>DsKA Standard</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
