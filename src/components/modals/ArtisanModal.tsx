import React from 'react';
import { X, Sparkles, HeartHandshake, Compass, Award } from 'lucide-react';
import { artisanZardoziCraftsmanshipImg, artisanHandloomWeaverImg } from '../../assets/images';

interface ArtisanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreCollection?: () => void;
}

export const ArtisanModal: React.FC<ArtisanModalProps> = ({
  isOpen,
  onClose,
  onExploreCollection,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0A1535]/80 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-none max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#C9A34A]/50 z-10 flex flex-col">
        {/* Modal Header */}
        <div className="p-5 bg-[#0A1535] text-[#F8F5EF] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#E2C98A]" />
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#E2C98A]">Heirloom Guild</span>
              <h2 className="text-base sm:text-lg font-serif font-normal text-[#F8F5EF] tracking-wide">
                The Master Artisans of ZERÈLIA
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#F8F5EF]/70 hover:text-[#E2C98A] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 text-[#0A1535]">
          {/* Top Hero Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-[#0A1535] text-[#F8F5EF] p-5 sm:p-6 border border-[#C9A34A]/40 relative overflow-hidden">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-[#E2C98A] mb-2 font-medium">
                <span>✦</span>
                <span>Generational Custodians</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#F8F5EF] mb-2 leading-snug">
                Where Memory Becomes Gold
              </h3>
              <p className="text-xs text-[#F8F5EF]/80 font-light leading-relaxed">
                Behind every drape is a lineage of master weavers whose rhythmic shuttle movements, needlework, and Jacquard punch cards have been handed down through four generations.
              </p>
            </div>
            <div className="relative h-44 sm:h-36 overflow-hidden rounded-none border border-[#C9A34A]/30">
              <img
                src={artisanZardoziCraftsmanshipImg}
                alt="Artisan embroidering traditional zari"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 3 Pillars of Artisan Commitment */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white border border-[#C9A34A]/25 rounded-none shadow-sm">
              <HeartHandshake className="w-5 h-5 text-[#C9A34A] mb-2.5" />
              <h4 className="font-serif text-sm font-semibold text-[#0A1535] mb-1">
                Fair-Trade Patronage
              </h4>
              <p className="text-xs text-[#0A1535]/70 leading-relaxed font-light">
                Direct living-wage compensation, health security, and educational stipends for over 320 weaver families in Varanasi and Kanchipuram.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#C9A34A]/25 rounded-none shadow-sm">
              <Compass className="w-5 h-5 text-[#C9A34A] mb-2.5" />
              <h4 className="font-serif text-sm font-semibold text-[#0A1535] mb-1">
                Authentic GI Provenance
              </h4>
              <p className="text-xs text-[#0A1535]/70 leading-relaxed font-light">
                Each saree comes with its registered Geographical Indication (GI) and Silk Mark verification, guaranteeing zero machine duplication.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#C9A34A]/25 rounded-none shadow-sm">
              <Award className="w-5 h-5 text-[#C9A34A] mb-2.5" />
              <h4 className="font-serif text-sm font-semibold text-[#0A1535] mb-1">
                Slow Crafted Heritage
              </h4>
              <p className="text-xs text-[#0A1535]/70 leading-relaxed font-light">
                A single bridal heirloom requires between 180 and 420 uninterrupted hours of manual loom work, preserving sacred temple motifs.
              </p>
            </div>
          </div>

          {/* Weaver Highlight Quote */}
          <div className="p-5 bg-[#F8F5EF] border-l-2 border-[#C9A34A] text-xs text-[#0A1535]/80 italic">
            “When we weave gold thread into mulberry silk, we are not just making fabric — we are weaving prayers, ancestral songs, and pride for the daughter who wears it.”
            <span className="block not-italic font-semibold text-[#0A1535] mt-2 text-[11px] uppercase tracking-wider">
              — Master Weaver Ramdas Sharma, 4th Generation Banarasi Artisan
            </span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-[#C9A34A]/20">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs uppercase tracking-wider text-[#0A1535]/70 hover:text-[#0A1535] font-medium transition-colors cursor-pointer"
            >
              Close
            </button>
            {onExploreCollection && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreCollection();
                }}
                className="px-6 py-2.5 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow cursor-pointer"
              >
                View Handloom Sarees
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
