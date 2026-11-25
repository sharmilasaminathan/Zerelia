import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { artisanZardoziCraftsmanshipImg } from '../../assets/images';

interface ArtisanSpotlightSectionProps {
  onMeetArtisans: () => void;
}

export const ArtisanSpotlightSection: React.FC<ArtisanSpotlightSectionProps> = ({
  onMeetArtisans,
}) => {
  return (
    <section
      id="artisan-spotlight"
      aria-label="Artisan Spotlight — Handcrafted with Heritage"
      className="py-6 sm:py-8 lg:py-12 bg-[#F8F5EF] text-[#0A1535] relative select-none"
    >
      <div className="w-full max-w-[1560px] 2xl:max-w-[1680px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Banner Card Container */}
        <div className="relative group overflow-hidden border border-[#C9A34A]/40 shadow-[0_14px_35px_rgba(2,6,35,0.18)] bg-[#0A1535]">
          
          {/* Subtle Outer Gold Hairline Inset */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-1.5 border border-[#C9A34A]/25 pointer-events-none z-20"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[300px] sm:min-h-[350px] lg:min-h-[390px] xl:min-h-[420px]">
            {/* Left Column: Royal Midnight Navy Editorial Panel */}
            <div className="lg:col-span-5 xl:col-span-4 relative z-10 flex flex-col justify-center px-5 py-6 sm:px-8 sm:py-7 lg:pl-12 lg:pr-8 xl:pl-14 bg-[#0A1535] text-[#F8F5EF] order-2 lg:order-1">
              
              {/* Traditional Mandala Watermark in Background */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="absolute -right-20 -top-20 w-80 h-80 text-[#E2C98A] opacity-[0.07] pointer-events-none"
              >
                <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="1" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="200"
                    y1="20"
                    x2="200"
                    y2="380"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    transform={`rotate(${deg} 200 200)`}
                  />
                ))}
              </svg>

              {/* Eyebrow Tag */}
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#E2C98A] font-medium mb-3 sm:mb-4">
                <span className="text-[#C9A34A]/60">—</span>
                <span className="text-[#E2C98A]">✦</span>
                <span>ARTISAN SPOTLIGHT</span>
                <span className="text-[#E2C98A]">✦</span>
                <span className="text-[#C9A34A]/60">—</span>
              </div>

              {/* Main Heading */}
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#F8F5EF] leading-[1.1] tracking-tight mb-4">
                Handcrafted <br />
                <span className="italic font-light text-[#E2C98A]">with Heritage</span>
              </h2>

              {/* Gold Divider Accent */}
              <div className="w-14 h-[1.5px] bg-[#C9A34A] mb-4 sm:mb-5" />

              {/* Description */}
              <p className="text-sm sm:text-[15px] text-[#F8F5EF]/85 font-light leading-relaxed max-w-sm mb-6 sm:mb-8">
                Each piece is a labor of love, made by skilled artisans across India. Preserving centuries of handloom virtuosity, every drape embodies generational craftsmanship.
              </p>

              {/* Call to Action Button */}
              <div>
                <button
                  type="button"
                  onClick={onMeetArtisans}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-[0_6px_24px_rgba(201,163,74,0.35)] hover:shadow-[0_8px_30px_rgba(201,163,74,0.5)] cursor-pointer group"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#0A1535]" />
                  <span>MEET OUR ARTISANS</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right Column: Master Artisan Craft Photograph */}
            <div className="lg:col-span-7 xl:col-span-8 relative overflow-hidden min-h-[280px] sm:min-h-[360px] lg:min-h-full order-1 lg:order-2">
              <img
                src={artisanZardoziCraftsmanshipImg}
                alt="Master Indian artisan embroidering intricate golden zari on pure silk saree loom"
                className="w-full h-full object-cover object-center transform transition-transform duration-1000 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Soft Gradient Feathering from left midnight navy panel into photograph on desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 left-0 w-40 xl:w-52 bg-gradient-to-r from-[#0A1535] via-[#0A1535]/80 to-transparent pointer-events-none"
              />

              {/* Subtle Vignette on edges */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
