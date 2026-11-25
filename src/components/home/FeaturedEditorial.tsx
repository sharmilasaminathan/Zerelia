import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { kanjeevaramSilkSareeImg } from '../../assets/images';

interface FeaturedEditorialProps {
  onDiscoverClick: () => void;
}

export const FeaturedEditorial: React.FC<FeaturedEditorialProps> = ({ onDiscoverClick }) => {
  return (
    <section id="story" className="py-20 md:py-32 bg-[#EFEADF] text-[#0A1535] border-t border-[rgba(10,21,53,0.12)]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Model Fashion Editorial Photograph (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto overflow-hidden bg-[#071B49] border border-[#C9A34A] shadow-[0_24px_50px_rgba(10,21,53,0.14)] group">
              <img
                src={kanjeevaramSilkSareeImg}
                alt="Editorial Portrait: Kanjeevaram Temple Border Silk Saree"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-103"
              />

              {/* Offset Decorative Outer Hairline Frame */}
              <div className="absolute inset-3 border border-[rgba(201,163,74,0.4)] pointer-events-none" />

              {/* Editorial Caption Tag */}
              <div className="absolute bottom-6 left-6 bg-[#F8F5EF] text-[#0A1535] px-5 py-3 shadow-md border-l-2 border-[#C9A34A]">
                <span className="block font-serif text-base font-semibold">
                  Temple Zari Kanjeevaram
                </span>
                <span className="block text-[0.66rem] uppercase tracking-[0.2em] text-[#C9A34A] font-medium">
                  Guild Archive No. 842
                </span>
              </div>
            </div>

            {/* Subtle floating gold stamp indicator */}
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-[#071B49] border border-[#C9A34A] text-[#E2C98A] hidden sm:flex items-center justify-center text-center p-2 text-[9px] uppercase tracking-wider font-medium shadow-lg">
              Silk Mark India
            </div>
          </div>

          {/* Right Column: Sophisticated Editorial Text (6 cols) */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="flex items-center gap-2 text-[0.72rem] tracking-[0.28em] uppercase text-[#C9A34A] font-normal mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
              <span>Atelier Philosophy · Slow Couture</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#0A1535] leading-[1.08] tracking-tight mb-6 text-balance">
              An Expression of Timeless Grace.
            </h2>

            <div className="w-16 h-[1.5px] bg-[#C9A34A] mb-8" />

            <div className="space-y-4 text-sm sm:text-base text-[#4B5068] font-light leading-relaxed mb-8">
              <p>
                A saree is not merely woven; it is composed like classical chamber music. 
                At <strong>ZERÈLIA</strong>, every single six-yard piece begins with pure Mulberry silk 
                filaments spun for maximum tensile density, hand-interlocked with liquid gold-dipped silver zari.
              </p>
              <p>
                Our master weavers in Varanasi and Kanchipuram reject mechanical power-loom shortcuts. 
                Using the ancient Kadwa technique, each floral motif is hand-engraved individually with zero 
                loose float threads on the reverse side. The result is a saree that falls effortlessly like 
                a second skin, carrying prayers and memories that endure across three generations.
              </p>
            </div>

            {/* Editorial Metadata Strip (Zero-Pill discipline) */}
            <div className="pt-6 border-t border-[rgba(10,21,53,0.14)] grid grid-cols-3 gap-4 mb-10 text-left">
              <div>
                <span className="block font-mono text-xl font-medium text-[#0A1535]">260+</span>
                <span className="text-[0.7rem] uppercase tracking-wider text-[#4B5068] font-light">Loom Hours</span>
              </div>
              <div>
                <span className="block font-mono text-xl font-medium text-[#0A1535]">100%</span>
                <span className="text-[0.7rem] uppercase tracking-wider text-[#4B5068] font-light">Mulberry Silk</span>
              </div>
              <div>
                <span className="block font-mono text-xl font-medium text-[#0A1535]">24K</span>
                <span className="text-[0.7rem] uppercase tracking-wider text-[#4B5068] font-light">Gold Dipped Zari</span>
              </div>
            </div>

            {/* Discovery Button */}
            <button
              onClick={onDiscoverClick}
              className="inline-flex items-center justify-center font-['Jost',sans-serif] text-[0.76rem] tracking-[0.22em] uppercase font-medium px-8 py-4 bg-[#0A1535] hover:bg-[#C9A34A] text-[#F8F5EF] transition-all duration-300 cursor-pointer group shadow-sm"
            >
              <span>Discover the Weaving Archive</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
