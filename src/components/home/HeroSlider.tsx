import React, { useRef, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroSilkVideo from '../../assets/images/layouts/Silk_saree_flowing_in_breeze_716e4689_1080p (2).mp4';
import heroSilkPoster from '../../assets/images/layouts/hero_silk_poster.webp';

interface HeroSliderProps {
  onShopNow?: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onShopNow }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure immediate, continuous autoplay without pausing/stopping
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback for strict browser policies
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, []);

  return (
    <section
      id="top"
      aria-label="Pure Silk Saree Hero Banner Video"
      className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[340px] sm:min-h-[480px] lg:min-h-[620px] max-h-[85vh] overflow-hidden select-none group"
    >
      {/* 
        Pristine 1080p Native Video with Instant First-Frame Poster:
        - poster={heroSilkPoster}: Eliminates initial blue/blank loading screen completely.
        - Continuous smooth autoplay & seamless loop (never stops).
      */}
      <video
        ref={videoRef}
        src={heroSilkVideo}
        poster={heroSilkPoster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Subtle Neutral Dark Contrast Overlay (No blue tint, preserves true saree colors) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/35 pointer-events-none"
      />

      {/* Floating Center Content: Royal Typography & SHOP NOW Button */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 sm:px-8">
        
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-[#C9A34A]/50 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E2C98A] font-semibold mb-3 sm:mb-4 shadow-xl">
          <Sparkles className="w-3 h-3 text-[#C9A34A]" />
          <span>ZERÈLIA HAUTE COUTURE</span>
          <Sparkles className="w-3 h-3 text-[#C9A34A]" />
        </div>

        {/* Main Royal Heading */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FDFBF7] tracking-tight leading-[1.1] mb-2.5 sm:mb-3.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
          The Poetry of <br />
          <span className="italic font-light text-[#E2C98A] drop-shadow-[0_4px_20px_rgba(201,163,74,0.45)]">
            Pure Handloom Silk
          </span>
        </h1>

        {/* Gold Hairline Divider */}
        <div className="w-14 h-[1.5px] bg-[#C9A34A] mx-auto mb-3 sm:mb-3.5 shadow-sm" />

        {/* Short Description */}
        <p className="text-xs sm:text-sm lg:text-base text-[#FDFBF7]/90 font-light leading-relaxed max-w-xl mx-auto mb-6 sm:mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          Centuries of royal handloom virtuosity, woven into every flowing drape of 24k gold zari and pure mulberry silk.
        </p>

        {/* "SHOP NOW" Button */}
        {onShopNow && (
          <div>
            <button
              type="button"
              onClick={onShopNow}
              className="inline-flex items-center gap-2.5 px-8 sm:px-10 py-3 sm:py-3.5 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] text-xs sm:text-[13px] uppercase tracking-[0.22em] font-semibold transition-all duration-300 shadow-[0_8px_30px_rgba(201,163,74,0.45)] hover:shadow-[0_12px_40px_rgba(201,163,74,0.65)] hover:scale-105 active:scale-98 cursor-pointer group rounded-sm"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
