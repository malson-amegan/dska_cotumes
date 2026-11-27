import { STORE_INFO } from '../data/storeData';
import { MessageCircle, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`border-t py-16 transition-colors duration-500 ${
      darkMode ? 'bg-black border-white/10 text-[#F7F3EC]' : 'bg-stone-900 border-stone-800 text-stone-300'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-[#B89B5E] bg-black shadow-md flex items-center justify-center shrink-0 p-0.5">
                <img
                  src="/public/assets/aistudio/logo-dska-costumes_7f6500f8.svg"
                  alt="DsKA Costumes Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                DsKA Costumes
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-6">
              Boutique de prêt-à-porter masculin et sur-mesure d'exception à Lomé (Agoè Minamadou 1).
            </p>
            <div className="flex items-center gap-3">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#B89B5E]/20 border border-[#B89B5E]/40 flex items-center justify-center text-[#B89B5E] hover:bg-[#B89B5E] hover:text-black transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                aria-label="Téléphone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-serif font-bold text-white text-lg mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><a href="#collections" className="hover:text-[#B89B5E] transition-colors">Collections</a></li>
              <li><a href="#atouts" className="hover:text-[#B89B5E] transition-colors">L'Excellence DsKA</a></li>
              <li><a href="#galerie" className="hover:text-[#B89B5E] transition-colors">Galerie Photos</a></li>
              <li><a href="#avis" className="hover:text-[#B89B5E] transition-colors">Avis Clients</a></li>
              <li><a href="#apropos" className="hover:text-[#B89B5E] transition-colors">À propos</a></li>
            </ul>
          </div>

          {/* Col 3: Collections */}
          <div>
            <h4 className="font-serif font-bold text-white text-lg mb-4">Nos Articles</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><a href="#collections" className="hover:text-[#B89B5E] transition-colors">Costumes Sur-Mesure</a></li>
              <li><a href="#collections" className="hover:text-[#B89B5E] transition-colors">Chemises Italiennes</a></li>
              <li><a href="#collections" className="hover:text-[#B89B5E] transition-colors">Pantalons & Kaki</a></li>
              <li><a href="#collections" className="hover:text-[#B89B5E] transition-colors">Chaussures en Cuir</a></li>
              <li><a href="#collections" className="hover:text-[#B89B5E] transition-colors">Accessoires & Montres</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Summary */}
          <div>
            <h4 className="font-serif font-bold text-white text-lg mb-4">Contact Direct</h4>
            <p className="text-sm text-stone-400 mb-3 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#B89B5E] shrink-0 mt-1" />
              <span>Agoè Minamadou 1 (près station TOTAL), Lomé, Togo</span>
            </p>
            <p className="text-sm text-stone-400 mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#B89B5E] shrink-0" />
              <span>{STORE_INFO.phone}</span>
            </p>
            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B89B5E] hover:underline"
            >
              <MessageCircle className="w-4 h-4 fill-[#B89B5E]" />
              <span>Écrire à M. Dominique</span>
            </a>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {currentYear} DsKA Costumes (Lomé, Togo). Tous droits réservés.</p>
          <p className="flex items-center gap-1">
            Élégance masculine et sur-mesure d'exception
          </p>
        </div>

      </div>
    </footer>
  );
}
