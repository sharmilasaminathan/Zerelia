import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import archBridalSilkImg from '../../assets/images/arch/arch_bridal_silk.webp';
import archKanjeevaramImg from '../../assets/images/arch/arch_kanjeevaram.webp';
import archBanarasiImg from '../../assets/images/arch/arch_banarasi.webp';
import archSoftSilkImg from '../../assets/images/arch/arch_soft_silk.webp';
import archChiffonImg from '../../assets/images/arch/arch_chiffon.webp';
import archHandloomCottonImg from '../../assets/images/arch/arch_handloom_cotton.webp';

interface ArchCategory {
  id: string;
  name: string;
  displayLabel: string;
  image: string;
  category: string;
}

interface ArchCategorySectionProps {
  onSelectCategory: (category: string) => void;
}

export const ArchCategorySection: React.FC<ArchCategorySectionProps> = ({
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories: ArchCategory[] = [
    {
      id: 'bridal-silks',
      name: 'Bridal Silks',
      displayLabel: 'Bridal Silks',
      image: archBridalSilkImg,
      category: 'Royal Bridal Silk Sarees',
    },
    {
      id: 'kanjeevaram-silks',
      name: 'Kanjeevaram',
      displayLabel: 'Kanjeevaram',
      image: archKanjeevaramImg,
      category: 'Fusion Semi Kanchi Silk',
    },
    {
      id: 'banarasi-brocades',
      name: 'Banarasi',
      displayLabel: 'Banarasi',
      image: archBanarasiImg,
      category: 'Premium Designer Sarees',
    },
    {
      id: 'viscose-silk',
      name: 'Soft Silks',
      displayLabel: 'Soft Silks',
      image: archSoftSilkImg,
      category: 'Viscose Silk',
    },
    {
      id: 'chiffon-sarees',
      name: 'Chiffon & Georgette',
      displayLabel: 'Chiffon & Georgette',
      image: archChiffonImg,
      category: 'Satin Chiffon Sarees',
    },
    {
      id: 'mul-cotton',
      name: 'Handloom Cotton',
      displayLabel: 'Handloom Cotton',
      image: archHandloomCottonImg,
      category: 'Kanchi Cotton Sarees',
    },
  ];

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 260;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="showcase-circles" className="py-8 sm:py-12 lg:py-14 bg-[#F8F6F0] text-[#0A1535] overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-7 sm:mb-10">
          <span className="block text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#0A1535]/60 font-semibold mb-1.5">
            SHOP BY CATEGORY
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#0A1535] tracking-tight">
            Find Your Perfect Style
          </h2>
        </div>

        {/* Arch Cards Row (Horizontal Scroll on Mobile / 6 Columns on Desktop) */}
        <div className="relative group/track">
          
          {/* Mobile Scroll Arrow Controls */}
          <button
            type="button"
            onClick={() => handleScroll('left')}
            className="sm:hidden absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur border border-stone-200/80 shadow-md flex items-center justify-center text-[#0A1535] opacity-0 group-hover/track:opacity-100 transition-opacity"
            aria-label="Previous categories"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => handleScroll('right')}
            className="sm:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur border border-stone-200/80 shadow-md flex items-center justify-center text-[#0A1535] opacity-0 group-hover/track:opacity-100 transition-opacity"
            aria-label="Next categories"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div
            ref={scrollRef}
            className="flex sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-6 overflow-x-auto sm:overflow-visible pb-3 sm:pb-0 no-scrollbar snap-x snap-mandatory"
          >
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.category)}
                className="flex-shrink-0 w-36 sm:w-auto snap-center group cursor-pointer flex flex-col items-center"
              >
                {/* ARCH SILHOUETTE CARD */}
                <div className="w-full aspect-[3/4.6] rounded-t-full rounded-b-2xl overflow-hidden p-1 sm:p-1.5 border-[2px] sm:border-[2.5px] border-[#8A9A86] group-hover:border-[#5E6D55] bg-white transition-all duration-300 shadow-2xs group-hover:shadow-md">
                  <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden bg-stone-100 relative">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover object-top sm:object-center transform transition-transform duration-500 ease-out group-hover:scale-108"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* LABEL WITH ARROW BELOW */}
                <div className="mt-3 flex items-center justify-center gap-1 text-xs sm:text-sm font-medium text-[#0A1535] group-hover:text-[#5E6D55] transition-colors">
                  <span className="truncate">{cat.displayLabel}</span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
