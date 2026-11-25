import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  showSubtitle = true,
  className = ''
}) => {
  // Brand colours: Royal Navy Blue #0A1535, Champagne Gold #C9A34A, Ivory White #F8F5ED
  const goldColor = '#C9A34A';
  const textColor = variant === 'dark' ? '#0A1535' : variant === 'light' ? '#F8F5ED' : '#C9A34A';
  const subtextColor = variant === 'dark' ? '#5E6B87' : variant === 'light' ? '#C9A34A' : '#C9A34A';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-14 h-14'
  };

  const textSizes = {
    sm: 'text-base tracking-[0.25em]',
    md: 'text-xl md:text-2xl tracking-[0.28em]',
    lg: 'text-3xl md:text-4xl tracking-[0.32em]'
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Imperial Heritage Saree Motif Insignia: Intricate Lotus & Royal Zari Peacock Crest */}
      <div className={`relative ${iconSizes[size]} shrink-0 flex items-center justify-center`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_2px_8px_rgba(214,183,121,0.25)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Royal Arch & Petals */}
          <circle cx="50" cy="50" r="46" stroke={goldColor} strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="50" cy="50" r="41" stroke={goldColor} strokeWidth="0.8" />
          
          {/* Diamond Royal Motif */}
          <rect x="50" y="16" width="48" height="48" transform="rotate(45 50 16)" stroke={goldColor} strokeWidth="0.75" />
          
          {/* Central Sacred Lotus / Peacock Weave Crest */}
          <path
            d="M50 24 C55 35, 66 42, 66 54 C66 64, 58 72, 50 74 C42 72, 34 64, 34 54 C34 42, 45 35, 50 24 Z"
            fill="none"
            stroke={goldColor}
            strokeWidth="1.8"
          />
          <path
            d="M50 34 C53 42, 60 48, 60 56 C60 62, 55 68, 50 70 C45 68, 40 62, 40 56 C40 48, 47 42, 50 34 Z"
            fill={goldColor}
            fillOpacity="0.18"
            stroke={goldColor}
            strokeWidth="1.2"
          />
          
          {/* Side Lotus Petals (Zari Weave Filigree) */}
          <path
            d="M34 56 C28 50, 22 55, 23 62 C24 67, 30 70, 38 69"
            stroke={goldColor}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M66 56 C72 50, 78 55, 77 62 C76 67, 70 70, 62 69"
            stroke={goldColor}
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Central Imperial Gem & Warp-Weft Loom Axis */}
          <circle cx="50" cy="53" r="3.2" fill={goldColor} />
          <line x1="50" y1="20" x2="50" y2="78" stroke={goldColor} strokeWidth="1" strokeLinecap="round" />
          <line x1="24" y1="53" x2="76" y2="53" stroke={goldColor} strokeWidth="0.8" />
        </svg>
      </div>

      {/* Typography: Royal Display Serif */}
      <div className="flex flex-col">
        <span
          className={`font-['Cinzel',serif] font-bold uppercase transition-colors leading-none ${textSizes[size]}`}
          style={{ color: textColor }}
        >
          VRINDA
        </span>
        {showSubtitle && (
          <span
            className="text-[9px] md:text-[10px] uppercase font-medium tracking-[0.38em] mt-1 font-['Plus_Jakarta_Sans',sans-serif]"
            style={{ color: subtextColor }}
          >
            HAUTE SAREE ATELIER
          </span>
        )}
      </div>
    </div>
  );
};
