import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { SareeProduct } from '../../types';
import {
  artisanHandloomWeaverImg,
  banarasiBridalSareeImg,
  chanderiOrganzaSareeImg,
  kanjeevaramSilkSareeImg,
  luxurySareeHeroBannerImg,
} from '../../assets/images';

interface SareeCirclesShowcaseProps {
  sarees: SareeProduct[];
  onQuickView: (saree: SareeProduct) => void;
  onSelectCategory?: (category: string) => void;
}

interface CircleItem {
  id: string;
  image: string;
  alt: string;
  label: string;
  subtitle: string;
  category: string;
  sareeIndex: number;
  objectPosition: string;
  ringVariant: string;
  bezelBg: string;
}

export const SareeCirclesShowcase: React.FC<SareeCirclesShowcaseProps> = ({
  sarees,
  onQuickView,
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCircleIndex, setActiveCircleIndex] = useState(0);

  const circles: CircleItem[] = [
    {
      id: 'circle-kanjeevaram',
      image: kanjeevaramSilkSareeImg,
      alt: 'Kanjeevaram Pure Silk Saree',
      label: 'Kanjeevaram',
      subtitle: 'Pure Silk',
      category: 'Kanjeevaram Silk',
      sareeIndex: 0,
      objectPosition: 'object-[center_18%]',
      ringVariant: 'border border-[#C9A34A]/60 p-2',
      bezelBg: 'bg-[#F8F5EF]',
    },
    {
      id: 'circle-banarasi',
      image: banarasiBridalSareeImg,
      alt: 'Maharani Bridal Banarasi Brocade Saree',
      label: 'Banarasi',
      subtitle: 'Brocade',
      category: 'Banarasi Silk',
      sareeIndex: 1,
      objectPosition: 'object-[center_16%]',
      ringVariant: 'border-[1.5px] border-[#C9A34A]/75 p-2.5',
      bezelBg: 'bg-[#EFEADF]',
    },
    {
      id: 'circle-chanderi',
      image: chanderiOrganzaSareeImg,
      alt: 'Chanderi Tissue Organza Saree',
      label: 'Chanderi',
      subtitle: 'Tissue Silk',
      category: 'Chanderi Silk',
      sareeIndex: 2,
      objectPosition: 'object-[center_20%]',
      ringVariant: 'border border-[#C9A34A]/55 ring-1 ring-[#C9A34A]/30 ring-offset-4 ring-offset-[#F8F5EF] p-2',
      bezelBg: 'bg-[#FCFAF6]',
    },
    {
      id: 'circle-sapphire',
      image: luxurySareeHeroBannerImg,
      alt: 'Vrindavan Imperial Navy Zari Saree',
      label: 'Imperial Navy',
      subtitle: 'Royal Zari',
      category: 'Banarasi Silk',
      sareeIndex: 3,
      objectPosition: 'object-[center_24%]',
      ringVariant: 'border-[1.5px] border-[#C9A34A]/75 p-2.5',
      bezelBg: 'bg-[#EFEADF]',
    },
    {
      id: 'circle-handloom',
      image: artisanHandloomWeaverImg,
      alt: 'Heritage Pit-Loom Silk Weave',
      label: 'Handloom',
      subtitle: 'Master Weave',
      category: 'Kanjeevaram Silk',
      sareeIndex: 4,
      objectPosition: 'object-center',
      ringVariant: 'border border-[#C9A34A]/60 p-2',
      bezelBg: 'bg-[#F8F5EF]',
    },
  ];

  const scrollByAmount = (amount: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const itemWidth = 160;
      const index = Math.round(scrollLeft / itemWidth);
      setActiveCircleIndex(Math.min(Math.max(index, 0), circles.length - 1));
    }
  };

  return (
    <section
      id="showcase-circles"
      aria-label="Curated Saree Showcase"
      className="py-6 sm:py-8 md:py-12 bg-[#F8F5EF] select-none border-t border-[#0A1535]/6"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Section Header with Swipe Controls */}
        <div className="flex sm:hidden items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.22em] text-[#C9A34A] font-semibold">
            <Sparkles className="w-3 h-3 text-[#C9A34A]" />
            <span>Curated Silks · Tap to Explore</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByAmount(-160)}
              className="w-7 h-7 rounded-full border border-[#C9A34A]/40 flex items-center justify-center text-[#0A1535] active:bg-[#C9A34A]/20 transition-all cursor-pointer"
              aria-label="Previous showcase circle"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-[#C9A34A]" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(160)}
              className="w-7 h-7 rounded-full border border-[#C9A34A]/40 flex items-center justify-center text-[#0A1535] active:bg-[#C9A34A]/20 transition-all cursor-pointer"
              aria-label="Next showcase circle"
            >
              <ChevronRight className="w-3.5 h-3.5 text-[#C9A34A]" />
            </button>
          </div>
        </div>

        {/* Responsive Track: Mobile Slider / Desktop 5-Column Row */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex sm:grid sm:grid-cols-5 overflow-x-auto sm:overflow-visible gap-4 sm:gap-6 lg:gap-8 items-center px-2 sm:px-0 -mx-2 sm:mx-0 snap-x snap-mandatory no-scrollbar py-2"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {circles.map((item, idx) => {
            const targetSaree = sarees[item.sareeIndex] || sarees[0];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (onSelectCategory && item.category) {
                    onSelectCategory(item.category);
                  } else if (targetSaree) {
                    onQuickView(targetSaree);
                  }
                }}
                aria-label={item.alt}
                className="flex-none w-[145px] xs:w-[160px] sm:w-auto snap-center group relative flex flex-col items-center justify-center transition-all duration-500 ease-out cursor-pointer focus:outline-none shrink-0"
              >
                {/* Outer Champagne Gold Ring & Modern Bezel - Guaranteed 1:1 Perfect Circle */}
                <div
                  className={`relative w-[130px] h-[130px] xs:w-[145px] xs:h-[145px] sm:w-[170px] sm:h-[170px] md:w-[200px] md:h-[200px] lg:w-[225px] lg:h-[225px] rounded-full shrink-0 ${item.ringVariant} ${item.bezelBg} shadow-[0_10px_28px_rgba(10,21,53,0.09)] group-hover:shadow-[0_20px_44px_rgba(201,163,74,0.28)] group-hover:border-[#C9A34A] group-hover:-translate-y-1.5 transition-all duration-500 flex items-center justify-center`}
                  style={{ aspectRatio: '1 / 1' }}
                >
                  {/* Inner Circular Saree Image */}
                  <div 
                    className="relative w-full h-full rounded-full overflow-hidden bg-[#0A1535] ring-1 ring-inset ring-[#C9A34A]/35 shrink-0"
                    style={{ aspectRatio: '1 / 1' }}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover rounded-full ${item.objectPosition} transition-transform duration-700 ease-out group-hover:scale-110 pointer-events-none`}
                    />
                    <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/10 pointer-events-none" />
                  </div>

                  {/* Subtle Bottom Diamond Ornament */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#F8F5EF] border border-[#C9A34A] transition-transform duration-500 group-hover:scale-125 group-hover:bg-[#C9A34A]"
                  />
                </div>

                {/* Saree Collection Label underneath */}
                <div className="mt-3.5 text-center">
                  <span className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#0A1535] group-hover:text-[#C9A34A] transition-colors block">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-[#C9A34A] tracking-wider uppercase block font-medium mt-0.5">
                    {item.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Indicator Dots */}
        <div className="sm:hidden flex items-center justify-center gap-1.5 mt-2.5">
          {circles.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({ left: idx * 160, behavior: 'smooth' });
                }
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeCircleIndex === idx ? 'w-5 bg-[#C9A34A]' : 'w-1.5 bg-[#0A1535]/25'
              }`}
              aria-label={`Go to circle ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

