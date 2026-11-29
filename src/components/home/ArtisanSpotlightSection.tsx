import React, { useState, useEffect } from 'react';
import { artisanZardoziCraftsmanshipImg } from '../../assets/images';
import artisanWeavingVideo from '../../assets/images/layouts/Weaver_weaving_silk_saree_on_2390ee4a_1080p (1).mp4';

interface ArtisanSpotlightSectionProps {
  onMeetArtisans: () => void;
}

export const ArtisanSpotlightSection: React.FC<ArtisanSpotlightSectionProps> = ({
  onMeetArtisans,
}) => {
  // Concise, poetic artisan highlights (Reduced text)
  const stories = [
    {
      eyebrow: 'ARTISAN SPOTLIGHT',
      titleMain: 'Handcrafted',
      titleAccent: 'with Heritage',
      description: 'Preserving India’s handloom virtuosity, every drape carries generational soul.',
    },
    {
      eyebrow: 'SACRED KANJEEVARAM',
      titleMain: 'Pure Gold Zari,',
      titleAccent: 'Woven by Hand',
      description: 'Real silver dipped in 24k gold, brought to life on ancestral wooden pitlooms.',
    },
    {
      eyebrow: 'ROYAL BANARASI',
      titleMain: 'Centuries of',
      titleAccent: 'Imperial Brocade',
      description: 'Intricate kadhwa motifs and royal silk weaves passed through seven generations.',
    },
    {
      eyebrow: 'WEAVER COMMUNITY',
      titleMain: 'Empowering',
      titleAccent: 'Weaver Families',
      description: 'Supporting 200+ artisan households with fair wages and ethical silk sourcing.',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  // Auto-change text continuously every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % stories.length);
        setIsFading(false);
      }, 350);
    }, 4000);

    return () => clearInterval(interval);
  }, [stories.length]);

  const current = stories[currentIndex];

  return (
    <section
      id="artisan-spotlight"
      aria-label="Artisan Spotlight — Handcrafted with Heritage"
      className="py-6 sm:py-8 lg:py-12 bg-[#F8F5EF] text-[#0A1535] relative select-none"
    >
      <div className="w-full max-w-[1560px] 2xl:max-w-[1680px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Single Unified Section: Full-Width Video Banner (Clickable) */}
        <div
          onClick={onMeetArtisans}
          className="relative group overflow-hidden border border-[#C9A34A]/40 shadow-[0_14px_35px_rgba(2,6,35,0.18)] bg-[#0A1535] min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] flex items-center cursor-pointer"
        >
          {/* Subtle Outer Gold Hairline Inset */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-1.5 border border-[#C9A34A]/25 pointer-events-none z-20"
          />

          {/* Full-Bleed Video Background across the ENTIRE banner */}
          <video
            src={artisanWeavingVideo}
            poster={artisanZardoziCraftsmanshipImg}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center transform transition-transform duration-1000 ease-out group-hover:scale-103"
          />

          {/* Localized Left Backdrop: Soft shade ONLY behind the text area (Right side is 100% shade-free pure video) */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-full sm:w-[58%] lg:w-[46%] bg-gradient-to-r from-[#060D20]/85 via-[#060D20]/50 to-transparent pointer-events-none z-10"
          />

          {/* Compact Text Content Overlay (Continuously Auto-Changing) */}
          <div className="relative z-20 max-w-xl px-6 sm:px-10 lg:px-14 py-8 sm:py-12 text-[#F8F5EF] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
            
            {/* Auto-Changing Text Block */}
            <div
              className={`transition-all duration-350 ease-out transform ${
                isFading ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
              }`}
            >
              {/* Eyebrow Tag */}
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#E2C98A] font-semibold mb-2 sm:mb-3">
                <span className="text-[#C9A34A]/70">—</span>
                <span className="text-[#E2C98A]">✦</span>
                <span>{current.eyebrow}</span>
                <span className="text-[#E2C98A]">✦</span>
                <span className="text-[#C9A34A]/70">—</span>
              </div>

              {/* Main Heading (Punchy & Short) */}
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-normal text-[#F8F5EF] leading-[1.12] tracking-tight mb-2.5">
                <span>{current.titleMain} </span>
                <span className="italic font-light text-[#E2C98A]">{current.titleAccent}</span>
              </h2>

              {/* Gold Divider Accent */}
              <div className="w-12 h-[1.5px] bg-[#C9A34A] mb-3" />

              {/* Reduced Short Description (1 Crisp Sentence) */}
              <p className="text-xs sm:text-sm text-[#F8F5EF]/85 font-light leading-relaxed max-w-md">
                {current.description}
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
