import { REVIEWS } from '../data/storeData';
import { translations } from '../data/translations';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

interface ReviewsProps {
  lang: 'fr' | 'en';
  darkMode: boolean;
}

export default function Reviews({ lang, darkMode }: ReviewsProps) {
  const t = translations[lang].reviews;

  return (
    <section 
      id="avis" 
      className={`py-24 relative transition-colors duration-500 ${
        darkMode ? 'bg-[#111111] text-white' : 'bg-white text-stone-900'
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

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`rounded-xl p-8 flex flex-col justify-between relative shadow-xl group transition-all duration-300 border ${
                darkMode 
                  ? 'bg-[#181818] border-white/10 hover:border-[#B89B5E]/40' 
                  : 'bg-stone-50 border-stone-200 hover:border-[#B89B5E]/40 shadow-stone-100'
              }`}
            >
              <div className="absolute top-6 right-6 text-[#B89B5E]/20 group-hover:text-[#B89B5E]/40 transition-colors">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#B89B5E] text-[#B89B5E]" />
                  ))}
                </div>

                <p className={`text-sm leading-relaxed mb-8 italic ${darkMode ? 'text-[#F7F3EC]/80' : 'text-stone-700'}`}>
                  "{review.content}"
                </p>
              </div>

              <div className={`pt-6 border-t flex items-center justify-between ${darkMode ? 'border-white/10' : 'border-stone-200'}`}>
                <div>
                  <h4 className={`font-serif font-bold text-base ${darkMode ? 'text-white' : 'text-stone-900'}`}>
                    {review.author}
                  </h4>
                  <span className={`text-xs ${darkMode ? 'text-[#F7F3EC]/50' : 'text-stone-500'}`}>
                    {review.date} · {review.source}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#B89B5E]/20 border border-[#B89B5E]/40 flex items-center justify-center text-[#B89B5E] font-serif font-bold text-sm">
                  {review.author.charAt(0)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
