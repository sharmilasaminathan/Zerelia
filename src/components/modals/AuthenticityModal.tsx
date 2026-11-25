import React from 'react';
import { X, ShieldCheck, Award, FileCheck2, CheckCircle2 } from 'lucide-react';

interface AuthenticityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthenticityModal: React.FC<AuthenticityModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" />

      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#C9A34A]/40 z-10 flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#0A1535] text-[#F8F5ED] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#C9A34A]" />
            <h2 className="text-base font-serif font-bold uppercase tracking-wider text-[#F8F5ED]">
              Silk Mark India &amp; GI Authenticity Charter
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#F8F5ED]/70 hover:text-[#C9A34A] transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6 text-xs text-[#0A1535]/85">
          <div className="bg-[#0A1535] text-[#F8F5ED] p-5 rounded-sm border border-[#C9A34A]/40">
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck className="w-6 h-6 text-[#C9A34A]" />
              <div>
                <h3 className="text-sm font-serif font-bold text-[#C9A34A] uppercase tracking-wider">
                  Silk Mark Organization of India (SMOI)
                </h3>
                <p className="text-[11px] text-[#F8F5ED]/70">Supported by Central Silk Board, Ministry of Textiles, Govt. of India</p>
              </div>
            </div>
            <p className="text-xs text-[#F8F5ED]/80 leading-relaxed font-light">
              Every saree at Vrinda Luxe carries an individual, non-transferable Silk Mark hologram tag with a verifiable alphanumeric code certifying 100% natural pure silk fibers in both warp and weft.
            </p>
          </div>

          {/* 3 Verification Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white border border-[#C9A34A]/30 rounded">
              <FileCheck2 className="w-5 h-5 text-[#C9A34A] mb-2" />
              <h4 className="font-bold text-xs uppercase tracking-wide text-[#0A1535] mb-1">
                GI Tag Provenance
              </h4>
              <p className="text-[11px] text-[#0A1535]/70 leading-relaxed">
                Legally registered under Geographical Indications of Goods Act (Kanchipuram GI #46, Banarasi Brocade GI #99).
              </p>
            </div>

            <div className="p-4 bg-white border border-[#C9A34A]/30 rounded">
              <ShieldCheck className="w-5 h-5 text-[#C9A34A] mb-2" />
              <h4 className="font-bold text-xs uppercase tracking-wide text-[#0A1535] mb-1">
                24K Gold Zari Purity
              </h4>
              <p className="text-[11px] text-[#0A1535]/70 leading-relaxed">
                Certified silver wire (min 55% silver content) coated in real electroplated champagne gold. We never use plastic lurex imitations.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#C9A34A]/30 rounded">
              <CheckCircle2 className="w-5 h-5 text-[#C9A34A] mb-2" />
              <h4 className="font-bold text-xs uppercase tracking-wide text-[#0A1535] mb-1">
                Lab Micro-Burn Test
              </h4>
              <p className="text-[11px] text-[#0A1535]/70 leading-relaxed">
                Pure silk burns slowly with the authentic smell of singed hair leaving crushable dark ash, unlike synthetic polyesters which melt.
              </p>
            </div>
          </div>

          {/* Saree Care Instructions */}
          <div className="p-4 bg-[#F8F5ED] border border-[#C9A34A]/30 rounded space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#0A1535]">
              Preserving Your Heirloom for 50+ Years:
            </h4>
            <ul className="list-disc list-inside space-y-1 text-[11px] text-[#0A1535]/75 font-light">
              <li>Always dry clean by specialized silk heritage cleaners.</li>
              <li>Store wrapped exclusively in pure unbleached cotton muslin cloth (provided with your box).</li>
              <li>Never spray perfume or moisture directly onto the zari pallu or borders.</li>
              <li>Every 3 to 6 months, unfold the saree in gentle indoor shade and refold along fresh axes to prevent creasing strain.</li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-[#0A1535] text-[#C9A34A] font-bold text-xs uppercase tracking-widest rounded cursor-pointer"
          >
            Understood &amp; Return
          </button>
        </div>
      </div>
    </div>
  );
};
