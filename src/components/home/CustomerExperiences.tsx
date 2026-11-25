import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star, ShieldCheck } from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  highlight: string;
  author: string;
  role: string;
  location: string;
  sareeWorn: string;
  occasion: string;
  year: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    highlight: 'The drape felt regal yet effortless under the mandap lights.',
    quote:
      'The drape of the Rajghat Kanjeevaram felt regal yet completely weightless during my wedding ceremonies. The 24-karat dipped zari caught the ritual fire with a gentle, mellow luminescence that photographs like a dream. It is a genuine heirloom my daughters will cherish.',
    author: 'Radhika Singhania-Mehta',
    role: 'Heritage Bride',
    location: 'Rambagh Palace, Jaipur',
    sareeWorn: 'Rajghat Imperial Korvai Kanjeevaram',
    occasion: 'Royal Wedding Celebration',
    year: 'Winter 2025'
  },
  {
    id: '2',
    highlight: 'Finding authentic Kadwa weave outside Varanasi is an art.',
    quote:
      'As a textile conservator, I am exacting about warp counts and authentic silver-gilt thread. ZERÈLIA provided the complete Silk Mark assay alongside the master weaver’s family record. The tactile quality of the pure katan silk is unmatched in modern couture.',
    author: 'Dr. Ananya Roy',
    role: 'Textile Historian & Collector',
    location: 'Cambridge & South Mumbai',
    sareeWorn: 'Maharani Kadwa Brocade Bridal Banarasi',
    occasion: 'Curatorial Gala & Personal Trousseau',
    year: 'Autumn 2025'
  },
  {
    id: '3',
    highlight: 'The Pichwai organza stopped conversations across Lake Como.',
    quote:
      'We wanted our Italian destination celebration to showcase the highest Indian artistry. The hand-painted gold Pichwai motif on sheer organza was breath-taking. Guests from Paris to New York couldn’t stop marveling at the craftsmanship.',
    author: 'Meera Varma-Sood',
    role: 'Architect & Creative Director',
    location: 'Villa Balbiano, Lake Como',
    sareeWorn: 'Vrindavan Shrinathji Pichwai Organza',
    occasion: 'Sunset Sangeet & Reception',
    year: 'Spring 2025'
  },
  {
    id: '4',
    highlight: 'Pure pit-loom mulberry silk that breathes and moves like poetry.',
    quote:
      'The difference between power-loom substitutes and authentic Korvai pit-loom silk is night and day. You feel the artisan’s rhythm in every pleat. The private concierge video consultation made choosing bespoke blouse sizing seamless.',
    author: 'Pooja Krishnamurthy',
    role: 'Classical Musician & Patron',
    location: 'Bengaluru & London',
    sareeWorn: 'Devadasi Temple Border Pure Kanjeevaram',
    occasion: 'Music Academy Season Opening',
    year: 'December 2025'
  }
];

export const CustomerExperiences: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const current = TESTIMONIALS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 sm:py-32 bg-[#F8F5EF] text-[#0A1535] border-t border-[rgba(201,163,74,0.2)] overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-[rgba(201,163,74,0.25)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A34A]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[#735A22] font-medium">
                Patron Testimonials
              </span>
            </div>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl md:text-5xl font-light text-[#071B49] tracking-tight">
              Cherished in Moments of Significance
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-xs uppercase tracking-widest text-[#071B49] font-medium">
                4.98 / 5.0 Rating
              </div>
              <div className="text-[11px] text-[#556987]">
                Over 1,200+ Verified Heirloom Drapes
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-full border border-[rgba(201,163,74,0.4)] flex items-center justify-center text-[#071B49] hover:bg-[#071B49] hover:text-[#F8F5EF] transition-all cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-full border border-[rgba(201,163,74,0.4)] flex items-center justify-center text-[#071B49] hover:bg-[#071B49] hover:text-[#F8F5EF] transition-all cursor-pointer"
                aria-label="Next testimonial"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Testimonial Editorial Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Big Quote */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[#C9A34A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C9A34A] text-[#C9A34A]" />
                ))}
              </div>
              <span className="text-xs tracking-wider uppercase text-[#735A22] font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
                Verified Atelier Commission
              </span>
            </div>

            <p className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl lg:text-4xl italic text-[#0A1535] leading-snug">
              “{current.highlight}”
            </p>

            <blockquote className="text-[#334155] text-base sm:text-lg leading-relaxed font-light max-w-2xl">
              {current.quote}
            </blockquote>

            {/* Author Attribution */}
            <div className="pt-6 border-t border-[rgba(201,163,74,0.25)] flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-normal text-[#071B49]">
                  {current.author}
                </h3>
                <p className="text-xs tracking-wider text-[#556987] uppercase mt-0.5">
                  {current.role} &mdash; <span className="text-[#071B49] font-medium">{current.location}</span>
                </p>
              </div>

              <div className="text-right">
                <div className="text-xs uppercase tracking-widest text-[#735A22] font-medium">
                  {current.sareeWorn}
                </div>
                <div className="text-[11px] text-[#556987] mt-0.5">
                  {current.occasion} &bull; {current.year}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Patron Tabs & Quick Selector */}
          <div className="lg:col-span-4 bg-[#FFFFFF] border border-[rgba(201,163,74,0.3)] p-6 sm:p-8 rounded-sm shadow-[0_12px_40px_rgba(2,6,35,0.04)]">
            <div className="text-xs uppercase tracking-[0.22em] text-[#735A22] font-medium mb-6 pb-3 border-b border-[rgba(201,163,74,0.2)]">
              Patron Registry ({currentIndex + 1} / {TESTIMONIALS.length})
            </div>

            <div className="space-y-3">
              {TESTIMONIALS.map((t, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={t.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-full text-left p-4 transition-all duration-300 border rounded-sm cursor-pointer ${
                      isActive
                        ? 'border-[#C9A34A] bg-[#F8F5EF] shadow-sm'
                        : 'border-transparent hover:border-[rgba(201,163,74,0.25)] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs uppercase tracking-wider font-medium ${
                        isActive ? 'text-[#071B49]' : 'text-[#556987]'
                      }`}>
                        {t.author}
                      </span>
                      <span className="text-[10px] text-[#735A22] font-mono">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs text-[#556987] line-clamp-1 mt-1 font-light">
                      {t.sareeWorn}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(201,163,74,0.2)] text-center">
              <p className="text-xs text-[#556987] leading-relaxed">
                Have you celebrated an occasion in ZERÈLIA?
              </p>
              <a
                href="#contact"
                className="inline-block mt-2 text-xs uppercase tracking-widest text-[#071B49] hover:text-[#735A22] font-semibold border-b border-[#C9A34A] pb-0.5"
              >
                Share Your Heirloom Story &rarr;
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
