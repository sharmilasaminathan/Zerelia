import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import heroSilkVideo from '../../assets/images/layouts/Silk_saree_flowing_in_breeze_716e4689_1080p (2).mp4';

interface HeroSliderProps {
  onShopNow?: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onShopNow }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // 1. Initial State: Paused on load at first frame (Does NOT auto-play at start)
    video.pause();
    try {
      video.currentTime = 0.05;
    } catch {}

    // 2. Play NORMALLY on the very first scroll touch or wheel
    const startNormalPlaybackOnScroll = () => {
      if (video) {
        video.play().then(() => {
          setIsPlaying(true);
          setHasStarted(true);
        }).catch(() => {});
      }
      // Remove listeners once video has started playing normally
      window.removeEventListener('scroll', startNormalPlaybackOnScroll);
      window.removeEventListener('wheel', startNormalPlaybackOnScroll);
      window.removeEventListener('touchmove', startNormalPlaybackOnScroll);
    };

    window.addEventListener('scroll', startNormalPlaybackOnScroll, { passive: true, once: true });
    window.addEventListener('wheel', startNormalPlaybackOnScroll, { passive: true, once: true });
    window.addEventListener('touchmove', startNormalPlaybackOnScroll, { passive: true, once: true });

    // 3. Pause when scrolled out of view to save resources; resume when back in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (hasStarted && video.paused) {
              video.play().catch(() => {});
              setIsPlaying(true);
            }
          } else {
            if (!video.paused) {
              video.pause();
              setIsPlaying(false);
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(video);

    return () => {
      window.removeEventListener('scroll', startNormalPlaybackOnScroll);
      window.removeEventListener('wheel', startNormalPlaybackOnScroll);
      window.removeEventListener('touchmove', startNormalPlaybackOnScroll);
      observer.disconnect();
    };
  }, [hasStarted]);

  // Click on banner to toggle play/pause if user wants
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => {
        setIsPlaying(true);
        setHasStarted(true);
      }).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      aria-label="Pure Silk Saree Hero Banner Video"
      onClick={togglePlay}
      className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[340px] sm:min-h-[480px] lg:min-h-[620px] max-h-[85vh] bg-[#0A1535] overflow-hidden select-none cursor-pointer group"
    >
      {/* Pristine 1080p Native Video (Hardware accelerated, Zero frame breaking, 100% full HD clarity) */}
      <video
        ref={videoRef}
        src={heroSilkVideo}
        muted
        playsInline
        loop
        preload="auto"
        className="w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Cinematic Soft Vignette for Luxurious Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#060D20]/80 via-transparent to-[#060D20]/40 pointer-events-none"
      />

      {/* Center Radial Soft Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(6,13,32,0.6)_100%)] pointer-events-none"
      />

      {/* Floating Center Content: Royal Typography & SHOP NOW Button */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 sm:px-8">
        
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#060D20]/80 backdrop-blur-md border border-[#C9A34A]/50 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E2C98A] font-semibold mb-3 sm:mb-4 shadow-xl">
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
          <div onClick={(e) => e.stopPropagation()}>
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

        {/* Initial Scroll Hint Indicator (Shows only before user scrolls) */}
        {!hasStarted && (
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none transition-opacity duration-300">
            <span className="text-[9.5px] sm:text-[10.5px] font-serif uppercase tracking-[0.24em] text-[#E2C98A] font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              Scroll to Experience
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#C9A34A] animate-bounce" />
          </div>
        )}

      </div>
    </section>
  );
};
