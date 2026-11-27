import { MessageCircle, ArrowRight, MapPin, Clock, Star, ShieldCheck } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { translations } from '../data/translations';

interface HeroProps {
  lang: 'fr' | 'en';
  darkMode: boolean;
}

export default function Hero({ lang, darkMode }: HeroProps) {
  const t = translations[lang].hero;

  return (
    <section className={`relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden ${darkMode ? 'bg-[#0A0A0A]' : 'bg-stone-100'}`}>
      {/* Background Image with Cinematic Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_mens_suit_1795780114159.jpg"
          alt="DsKA Costumes - Prêt-à-porter masculin de luxe à Lomé"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-pulse duration-[10000ms]"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-t from-[#111111] via-[#111111]/70 to-black/50' : 'bg-gradient-to-t from-stone-900/90 via-stone-900/60 to-stone-900/40'}`} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 flex flex-col items-center lg:items-start">
            
            {/* Location Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#B89B5E]/40 text-[#DFBE77] text-xs font-medium tracking-widest uppercase mb-6 backdrop-blur-md shadow-lg">
              <MapPin className="w-3.5 h-3.5 text-[#B89B5E]" />
              <span>{t.locationBadge}</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight leading-[1.1] mb-6 max-w-3xl text-balance">
              {t.titlePre} <span className="text-gold-gradient italic">{t.titleHighlight}</span> {t.titlePost}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#F7F3EC]/80 max-w-2xl font-light leading-relaxed mb-10">
              {t.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a
                href="#collections"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#B89B5E] hover:bg-[#DFBE77] text-black font-semibold text-sm tracking-wider uppercase rounded-lg transition-all shadow-xl hover:shadow-[#B89B5E]/20"
              >
                <span>{t.discoverBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium text-sm tracking-wider uppercase rounded-lg border border-white/20 backdrop-blur-md transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#B89B5E] fill-[#B89B5E]" />
                <span>{t.whatsappBtn}</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6 text-left w-full max-w-2xl">
              <div className="flex items-start gap-3">
                <Star className="w-5 h-5 text-[#B89B5E] shrink-0 mt-0.5 fill-[#B89B5E]" />
                <div>
                  <div className="text-white text-sm font-semibold">{t.reviewsCount}</div>
                  <div className="text-xs text-[#F7F3EC]/60">{t.reviewsLabel}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#B89B5E] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white text-sm font-semibold">{t.bespokeLabel}</div>
                  <div className="text-xs text-[#F7F3EC]/60">{t.bespokeSub}</div>
                </div>
              </div>
              <div className="hidden sm:flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#B89B5E] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white text-sm font-semibold">{t.hoursLabel}</div>
                  <div className="text-xs text-[#F7F3EC]/60">{t.hoursSub}</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Featured Preview Card */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden border border-[#B89B5E]/30 bg-black/40 p-3 shadow-2xl backdrop-blur-md transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="relative h-[420px] rounded-xl overflow-hidden">
                <img
                  src="/src/assets/images/collection_costumes_1795780114700.jpg"
                  alt="Costume DsKA"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <span className="text-xs font-semibold text-[#B89B5E] uppercase tracking-widest mb-1">Collection Prestige</span>
                  <h3 className="text-xl font-serif font-bold text-white">Costumes & Cérémonie</h3>
                  <p className="text-xs text-[#F7F3EC]/70 mt-1">L'art de l'habillage masculin à Lomé.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
