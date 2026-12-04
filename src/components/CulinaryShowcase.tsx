import React, { useState, useRef } from 'react';
import { Utensils, Heart, ChevronLeft, ChevronRight, Sparkles, Flame, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import dishesData from '../data/dishes.json';
import { getDishImage } from '../data/images';

interface Dish {
  id: number;
  country: 'BR' | 'TH';
  flag: string;
  namePt: string;
  nameTh: string;
  nativeName?: string;
  category: 'Paulistano' | 'Tailandês' | 'Doces & Sobremesas';
  badgePt: string;
  badgeTh: string;
  /** Nome do arquivo em public/dishes (sem extensão) */
  image: string;
  descPt: string;
  descTh: string;
  coupleNotePt: string;
  coupleNoteTh: string;
  profile: {
    comfort: number;
    flavor: number;
    spicy?: number;
    sweet?: number;
  };
  initialLikes: number;
}

const dishes = dishesData as Dish[];

export const CulinaryShowcase: React.FC = () => {
  const { lang, t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [likes, setLikes] = useState<{ [key: number]: number }>(() =>
    Object.fromEntries(dishes.map((d) => [d.id, d.initialLikes]))
  );
  const [likedDishes, setLikedDishes] = useState<{ [key: number]: boolean }>({});

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleToggleLike = (id: number) => {
    setLikedDishes(prev => {
      const isLiked = !!prev[id];
      setLikes(currentLikes => ({
        ...currentLikes,
        [id]: currentLikes[id] + (isLiked ? -1 : 1)
      }));
      return { ...prev, [id]: !isLiked };
    });
  };

  const filteredDishes = dishes.filter(d => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'BR') return d.country === 'BR';
    if (selectedFilter === 'TH') return d.country === 'TH';
    if (selectedFilter === 'sweet') return d.category === 'Doces & Sobremesas';
    return true;
  });

  return (
    <section id="culinaria" className="relative w-full py-28 px-6 text-[#FAF8F5] overflow-hidden">
      {/* Floating Golden Subtle Top Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#d4a359]/35 to-transparent pointer-events-none z-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#d4a359]/20 pb-8">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <span className="w-2.5 h-2.5 rotate-45 bg-[#d4a359]" />
              <span className="text-xs font-mono tracking-[0.25em] text-[#d4a359] uppercase">
                {t.culinary.badge}
              </span>
              <span className="w-12 h-px bg-[#d4a359]/30" />
            </div>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-extrabold uppercase tracking-wide text-white">
              {t.culinary.titleLine1} <span className="text-gold-gradient">{t.culinary.titleHighlight}</span>
            </h2>
            <p className="text-sm sm:text-base text-stone-300/80 max-w-2xl mt-3 font-sans leading-relaxed">
              {t.culinary.subtitle}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label="Rolar para esquerda"
              className="w-11 h-11 rounded-full border border-[#d4a359]/40 bg-[#140e24]/80 hover:bg-[#d4a359] hover:text-[#090710] text-[#d4a359] flex items-center justify-center transition-all duration-300 shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label="Rolar para direita"
              className="w-11 h-11 rounded-full border border-[#d4a359]/40 bg-[#140e24]/80 hover:bg-[#d4a359] hover:text-[#090710] text-[#d4a359] flex items-center justify-center transition-all duration-300 shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 text-xs font-mono">
          <button
            type="button"
            aria-pressed={selectedFilter === 'all'}
            onClick={() => setSelectedFilter('all')}
            className={`px-5 py-2 rounded-full whitespace-nowrap transition-all border ${
              selectedFilter === 'all'
                ? 'bg-[#d4a359] text-[#090710] font-bold border-[#d4a359] shadow-md'
                : 'bg-[#140e24] text-stone-300 border-[#d4a359]/30 hover:border-[#d4a359]'
            }`}
          >
            {t.culinary.filterAll}
          </button>
          <button
            type="button"
            aria-pressed={selectedFilter === 'BR'}
            onClick={() => setSelectedFilter('BR')}
            className={`px-5 py-2 rounded-full whitespace-nowrap transition-all flex items-center gap-2 border ${
              selectedFilter === 'BR'
                ? 'bg-amber-600 text-white font-bold border-amber-400 shadow-md'
                : 'bg-[#140e24] text-stone-300 border-[#d4a359]/30 hover:border-[#d4a359]'
            }`}
          >
            <span aria-hidden="true">🇧🇷</span>
            <span>{t.culinary.filterSP}</span>
          </button>
          <button
            type="button"
            aria-pressed={selectedFilter === 'TH'}
            onClick={() => setSelectedFilter('TH')}
            className={`px-5 py-2 rounded-full whitespace-nowrap transition-all flex items-center gap-2 border ${
              selectedFilter === 'TH'
                ? 'bg-[#d4a359] text-[#090710] font-bold border-[#d4a359] shadow-md'
                : 'bg-[#140e24] text-stone-300 border-[#d4a359]/30 hover:border-[#d4a359]'
            }`}
          >
            <span aria-hidden="true">🇹🇭</span>
            <span>{t.culinary.filterBKK}</span>
          </button>
          <button
            type="button"
            aria-pressed={selectedFilter === 'sweet'}
            onClick={() => setSelectedFilter('sweet')}
            className={`px-5 py-2 rounded-full whitespace-nowrap transition-all flex items-center gap-2 border ${
              selectedFilter === 'sweet'
                ? 'bg-rose-700 text-white font-bold border-rose-400 shadow-md'
                : 'bg-[#140e24] text-stone-300 border-[#d4a359]/30 hover:border-[#d4a359]'
            }`}
          >
            <span aria-hidden="true">✨</span>
            <span>{t.culinary.filterSweet}</span>
          </button>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={scrollRef}
          role="region"
          aria-label="Carrossel de pratos"
          tabIndex={0}
          className="flex space-x-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredDishes.map((dish) => {
            const isLiked = !!likedDishes[dish.id];
            const currentLikes = likes[dish.id] || dish.initialLikes;
            const name = lang === 'th' ? dish.nameTh : dish.namePt;
            const badge = lang === 'th' ? dish.badgeTh : dish.badgePt;
            const desc = lang === 'th' ? dish.descTh : dish.descPt;
            const coupleNote = lang === 'th' ? dish.coupleNoteTh : dish.coupleNotePt;
            const dishImg = getDishImage(dish.image);

            return (
              <div
                key={dish.id}
                className="group relative flex-shrink-0 w-[320px] sm:w-[360px] rounded-2xl bg-black/60 backdrop-blur-md border border-[#d4a359]/35 hover:border-[#d4a359]/80 overflow-hidden flex flex-col justify-between transition-all duration-500 snap-start shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:-translate-y-2"
              >
                {/* Real Food Photography Banner with Exact Food Depiction */}
                <div className="relative w-full h-48 overflow-hidden bg-black/60 border-b border-[#d4a359]/20">
                  <img
                    src={dishImg.src}
                    srcSet={dishImg.srcSet}
                    sizes="(min-width: 640px) 360px, 320px"
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18112a] via-transparent to-black/50" />

                  {/* Top Flag & Likes Badge Over Image */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 bg-[#07050a]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#d4a359]/30 text-xs">
                      <span className="text-base">{dish.flag}</span>
                      <span className="font-mono text-[10px] uppercase text-[#e5b869] font-medium tracking-wider">
                        {dish.country === 'BR' ? (lang === 'th' ? 'บราซิล' : 'Brasil') : (lang === 'th' ? 'ไทย' : 'Tailândia')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleLike(dish.id)}
                      aria-pressed={isLiked}
                      aria-label={`${isLiked ? 'Remover curtida de' : 'Curtir'} ${name} (${currentLikes} curtidas)`}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono backdrop-blur-md transition-all duration-300 border ${
                        isLiked
                          ? 'bg-rose-600 text-white border-rose-400 shadow-md'
                          : 'bg-[#07050a]/80 text-[#FAF8F5] border-[#d4a359]/30 hover:border-rose-400'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white text-white' : 'text-rose-400'}`} />
                      <span>{currentLikes}</span>
                    </button>
                  </div>

                  {/* Category Pill Over Image Bottom */}
                  <div className="absolute bottom-2 left-3">
                    <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-[#d4a359] bg-[#07050a]/90 backdrop-blur-md border border-[#d4a359]/40 px-3 py-0.5 rounded-full">
                      {badge}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-cinzel font-bold text-lg sm:text-xl text-white group-hover:text-[#d4a359] transition-colors leading-snug">
                      {name}
                    </h3>
                    {dish.nativeName && lang !== 'th' && (
                      <span className="block text-xs font-sans text-amber-300/80 mt-0.5 font-medium">
                        {dish.nativeName}
                      </span>
                    )}

                    <p className="mt-3 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed line-clamp-3">
                      {desc}
                    </p>
                  </div>

                  {/* Bottom Couple Note & Metrics */}
                  <div className="mt-5 pt-4 border-t border-[#d4a359]/15 space-y-3">
                    <div className="p-3.5 rounded-xl bg-[#07050a]/60 border border-[#d4a359]/20">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#d4a359] mb-1">
                        <Sparkles className="w-3 h-3 text-[#d4a359]" />
                        <span className="tracking-wider">{t.culinary.coupleNoteLabel}</span>
                      </div>
                      <p className="text-xs text-stone-200/90 font-serif italic leading-relaxed">
                        "{coupleNote}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-stone-300/80 pt-1">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-[#d4a359] fill-[#d4a359]" />
                        {t.culinary.comfort}: {dish.profile.comfort}/10
                      </span>
                      <span className="flex items-center gap-1 text-amber-400">
                        {t.culinary.flavor}: {dish.profile.flavor}/10
                      </span>
                      {dish.profile.spicy && (
                        <span className="flex items-center gap-1 text-rose-400">
                          <Flame className="w-3 h-3" />
                          {t.culinary.spicy}: {dish.profile.spicy}/10
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
