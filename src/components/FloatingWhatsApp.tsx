import { STORE_INFO } from '../data/storeData';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce duration-1000">
      <a
        href={STORE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-2xl transition-transform hover:scale-110 overflow-hidden border-2 border-[#25D366]"
        aria-label="Discuter sur WhatsApp"
        title="Contactez DsKA Costumes sur WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#25D366] text-[9px] font-bold text-white items-center justify-center">!</span>
        </span>
        <img
          src="/public/assets/aistudio/logo-whatsapp_9cc6efdd.jpg"
          alt="WhatsApp Logo"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Tooltip on hover */}
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-black text-white text-xs font-semibold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Écrivez-nous sur WhatsApp (+228 99 40 47 08)
        </span>
      </a>
    </div>
  );
}
