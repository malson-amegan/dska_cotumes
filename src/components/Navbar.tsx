import { useState, useEffect } from 'react';
import { MessageCircle, Menu, X, Phone, Globe, Sun, Moon } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { translations } from '../data/translations';
import { motion, useScroll, useSpring } from 'motion/react';

interface NavbarProps {
  lang: 'fr' | 'en';
  setLang: (l: 'fr' | 'en') => void;
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
}

export default function Navbar({ lang, setLang, darkMode, setDarkMode }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang].nav;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar at the very top (Sticky) */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
        <motion.div
          className="h-full bg-gradient-to-r from-[#DFBE77] via-[#B89B5E] to-[#DFBE77] origin-left"
          style={{ scaleX }}
        />
      </div>

      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 mt-1 ${
        isScrolled 
          ? darkMode ? 'bg-black/95 border-b border-[#B89B5E]/20 py-3 shadow-xl' : 'bg-white/95 border-b border-stone-200 py-3 shadow-xl' 
          : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          
          {/* Zone 1: Brand Wordmark with SVG Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#B89B5E] bg-black shadow-md flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform p-0.5">
              <img
                src="/public/assets/aistudio/logo-dska-costumes_7f6500f8.svg"
                alt="DsKA Costumes Logo"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-lg sm:text-xl font-bold tracking-wider ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                DsKA <span className="text-[#B89B5E] font-sans text-[10px] uppercase tracking-widest block font-semibold">Costumes · Lomé</span>
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className={`hidden lg:flex items-center gap-7 text-sm font-medium tracking-wide ${darkMode ? 'text-[#F7F3EC]/80' : 'text-stone-700'}`}>
            <a href="#collections" className="hover:text-[#B89B5E] transition-colors whitespace-nowrap shrink-0">{t.collections}</a>
            <a href="#atouts" className="hover:text-[#B89B5E] transition-colors whitespace-nowrap shrink-0">{t.excellence}</a>
            <a href="#galerie" className="hover:text-[#B89B5E] transition-colors whitespace-nowrap shrink-0">{t.gallery}</a>
            <a href="#avis" className="hover:text-[#B89B5E] transition-colors whitespace-nowrap shrink-0">{t.reviews}</a>
            <a href="#apropos" className="hover:text-[#B89B5E] transition-colors whitespace-nowrap shrink-0">{t.about}</a>
            <a href="#contact" className="hover:text-[#B89B5E] transition-colors whitespace-nowrap shrink-0">{t.contact}</a>
          </nav>

          {/* Zone 3: Controls (Lang, DarkMode, WhatsApp) */}
          <div className="flex items-center gap-3 shrink-0">
            
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border ${
                darkMode 
                  ? 'bg-stone-900 border-stone-800 text-[#F7F3EC] hover:border-[#B89B5E]' 
                  : 'bg-stone-100 border-stone-200 text-stone-800 hover:border-[#B89B5E]'
              }`}
              title="Changer de langue / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#B89B5E]" />
              <span>{lang.toUpperCase()}</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-all border ${
                darkMode 
                  ? 'bg-stone-900 border-stone-800 text-yellow-400 hover:bg-stone-800' 
                  : 'bg-stone-100 border-stone-200 text-stone-800 hover:bg-stone-200'
              }`}
              aria-label="Basculer le mode sombre/clair"
              title="Mode Sombre / Clair"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* WhatsApp CTA Button */}
            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black bg-[#B89B5E] hover:bg-[#DFBE77] rounded-full transition-all shadow-md hover:shadow-lg whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>{t.whatsapp}</span>
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${darkMode ? 'text-white hover:bg-white/10' : 'text-stone-900 hover:bg-black/5'}`}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className={`lg:hidden absolute top-full left-0 right-0 border-b px-6 py-6 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top duration-200 ${
            darkMode ? 'bg-stone-950 border-stone-800 text-white' : 'bg-white border-stone-200 text-stone-900'
          }`}>
            <nav className="flex flex-col gap-4 text-base font-medium">
              <a
                href="#collections"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-stone-700/20 hover:text-[#B89B5E]"
              >
                {t.collections}
              </a>
              <a
                href="#atouts"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-stone-700/20 hover:text-[#B89B5E]"
              >
                {t.excellence}
              </a>
              <a
                href="#galerie"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-stone-700/20 hover:text-[#B89B5E]"
              >
                {t.gallery}
              </a>
              <a
                href="#avis"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-stone-700/20 hover:text-[#B89B5E]"
              >
                {t.reviews}
              </a>
              <a
                href="#apropos"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-stone-700/20 hover:text-[#B89B5E]"
              >
                {t.about}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#B89B5E]"
              >
                {t.contact}
              </a>
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href={STORE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#B89B5E] text-black font-bold uppercase text-xs tracking-wider rounded-lg shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 fill-black" />
                  <span>WhatsApp (+228 99 40 47 08)</span>
                </a>
                <a
                  href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-stone-800 text-white font-medium text-xs tracking-wider rounded-lg hover:bg-stone-700"
                >
                  <Phone className="w-4 h-4 text-[#B89B5E]" />
                  <span>{STORE_INFO.phone}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
