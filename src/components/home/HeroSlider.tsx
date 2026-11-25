import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import {
  banner2Img,
  champagneGoldHeroBannerImg,
} from '../../assets/images';

interface Slide {
  id: string;
  alt: string;
  image: string;
  objectPosition?: string;
}

interface HeroSliderProps {
  onShopNow?: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onShopNow }) => {
  const slides: Slide[] = [
    {
      id: 'slide-1',
      alt: 'Champagne Gold Saree Elegance Banner',
      image: champagneGoldHeroBannerImg,
      objectPosition: 'object-[center_18%]',
    },
    {
      id: 'slide-2',
      alt: 'Royal Navy & Gold Silk Saree Elegance Banner',
      image: banner2Img,
      objectPosition: 'object-center',
    },
  ];

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6500);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  return (
    <section
      id="top"
      className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-[3/1] min-h-[260px] max-h-[680px] bg-[#0A1535] overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Pure Banner Images */}
      {slides.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === current ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={s.alt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${s.objectPosition || 'object-center'}`}
          />
        </div>
      ))}

      {/* Left & Right Slider Arrows Only */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous Banner Slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(201,163,74,0.55)] bg-[#0A1535]/45 hover:bg-[#0A1535]/80 text-[#E2C98A] hover:text-[#F8F5EF] flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next Banner Slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(201,163,74,0.55)] bg-[#0A1535]/45 hover:bg-[#0A1535]/80 text-[#E2C98A] hover:text-[#F8F5EF] flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-sm"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Floating Shop Now Call-To-Action */}
      {onShopNow && (
        <div className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 z-20">
          <button
            type="button"
            onClick={onShopNow}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-[#0A1535]/80 hover:bg-[#0A1535] text-[#E2C98A] hover:text-[#F8F5EF] border border-[#C9A34A] text-[11px] sm:text-xs uppercase tracking-[0.24em] font-semibold backdrop-blur-md transition-all duration-300 shadow-[0_6px_24px_rgba(0,0,0,0.6)] cursor-pointer group"
          >
            <span>SHOP NOW</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 text-[#C9A34A]" />
          </button>
        </div>
      )}
    </section>
  );
};
