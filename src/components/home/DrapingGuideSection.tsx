import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ChevronRight, Video, Scissors } from 'lucide-react';
import { DRAPING_STYLES_DATA } from '../../data/sareesData';

interface DrapingGuideSectionProps {
  onOpenConcierge: () => void;
}

export const DrapingGuideSection: React.FC<DrapingGuideSectionProps> = ({
  onOpenConcierge
}) => {
  const [selectedDrapeId, setSelectedDrapeId] = useState(DRAPING_STYLES_DATA[0].id);
  const activeDrape = DRAPING_STYLES_DATA.find((d) => d.id === selectedDrapeId) || DRAPING_STYLES_DATA[0];

  return (
    <section id="draping-guide" className="py-20 md:py-28 bg-[#FCFAF6] text-[#0A1535] border-t border-[#C9A34A]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase text-[#C9A34A] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A34A]" />
            <span>The Art of the Six Yards</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-[#0A1535] tracking-tight mb-4">
            The Royal Draping Masterclass
          </h2>

          <p className="text-sm text-[#0A1535]/70 font-light leading-relaxed">
            The beauty of an authentic handloom lies in how it frames the human silhouette. 
            Discover timeless royal drapes tailored to your chosen weave.
          </p>
        </div>

        {/* Interactive Draping Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Draping Style Selector (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#C9A34A] block mb-2">
              Select Royal Style
            </span>
            {DRAPING_STYLES_DATA.map((style) => {
              const isSelected = style.id === activeDrape.id;
              return (
                <button
                  key={style.id}
                  onClick={() => setSelectedDrapeId(style.id)}
                  className={`w-full text-left p-4 rounded-sm border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0A1535] text-[#F8F5ED] border-[#0A1535] shadow-md'
                      : 'bg-white text-[#0A1535] border-[#C9A34A]/30 hover:border-[#C9A34A] hover:bg-[#F8F5ED]'
                  }`}
                >
                  <div>
                    <h3 className={`text-base font-serif font-semibold ${isSelected ? 'text-[#C9A34A]' : 'text-[#0A1535]'}`}>
                      {style.name}
                    </h3>
                    <p className={`text-xs mt-0.5 ${isSelected ? 'text-[#F8F5ED]/70' : 'text-[#0A1535]/60'}`}>
                      {style.region}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#C9A34A]' : 'text-[#0A1535]/40'}`} />
                </button>
              );
            })}

            {/* Video Consultation Callout Box */}
            <div className="p-5 mt-6 bg-[#0A1535] text-[#F8F5ED] rounded-sm border border-[#C9A34A]/30">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A34A] mb-2">
                <Video className="w-4 h-4" />
                <span>Virtual Draper Session</span>
              </div>
              <p className="text-xs text-[#F8F5ED]/80 leading-relaxed font-light mb-4">
                Schedule a 1-on-1 virtual styling session with our in-house draper to practice pleat symmetry for your bridal event.
              </p>
              <button
                onClick={onOpenConcierge}
                className="w-full py-2.5 px-4 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                Book 1-on-1 Session (Complimentary)
              </button>
            </div>
          </div>

          {/* Right: Step-by-Step Technique Card (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-[#C9A34A]/30 p-8 lg:p-10 rounded-sm shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#C9A34A]/20 mb-6">
              <div>
                <span className="text-[11px] font-semibold tracking-widest uppercase text-[#C9A34A] block mb-1">
                  Technique Blueprint
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#0A1535]">
                  {activeDrape.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 bg-[#0A1535] text-[#C9A34A] rounded font-medium">
                  {activeDrape.difficulty}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#0A1535]/60 mb-1">Recommended Weave:</h4>
              <p className="text-sm font-medium text-[#0A1535]">{activeDrape.bestFor}</p>
            </div>

            <p className="text-sm text-[#0A1535]/80 leading-relaxed font-light mb-8">
              {activeDrape.description}
            </p>

            {/* Steps List */}
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#0A1535] mb-4">
              Step-by-Step Draping Guide:
            </h4>
            <div className="space-y-4 mb-8">
              {activeDrape.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#C9A34A] text-[#0A1535] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-[#0A1535]/85 leading-relaxed font-light">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            {/* Fall & Pico Care Note */}
            <div className="p-4 bg-[#F8F5ED] border border-[#C9A34A]/20 rounded flex items-center gap-3">
              <Scissors className="w-4 h-4 text-[#C9A34A] shrink-0" />
              <p className="text-xs text-[#0A1535]/75 leading-relaxed">
                <strong>Atelier Assurance:</strong> Every saree ships with custom matching silk thread fall and delicate pico edges pre-stitched, ready to drape straight out of the box.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
