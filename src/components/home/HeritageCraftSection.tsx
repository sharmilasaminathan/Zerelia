import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';

// 16 Custom Luxury Flatlay Images (100% Pure Saree Structure & Weave — Zero Models, Zero Statues/Mannequins)
import craftKanjeevaramImg from '../../assets/images/craft/craft_kanjeevaram.webp';
import craftGubbaraPattuImg from '../../assets/images/craft/craft_gubbara_pattu.webp';
import craftSemiSoftSilkImg from '../../assets/images/craft/craft_semi_soft_silk.webp';
import craftRoyalBridalImg from '../../assets/images/craft/craft_royal_bridal.webp';
import craftElegantHandloomImg from '../../assets/images/craft/craft_elegant_handloom.webp';
import craftBanarasiImg from '../../assets/images/craft/craft_banarasi.webp';
import craftSilkCottonImg from '../../assets/images/craft/craft_silk_cotton.webp';
import craftKanchiCottonImg from '../../assets/images/craft/craft_kanchi_cotton.webp';
import craftJodhpuriCottonImg from '../../assets/images/craft/craft_jodhpuri_cotton.webp';
import craftKuberaSilkImg from '../../assets/images/craft/craft_kubera_silk.webp';
import craftViscoseSilkImg from '../../assets/images/craft/craft_viscose_silk.webp';
import craftLinenCottonImg from '../../assets/images/craft/craft_linen_cotton.webp';
import craftVairaOosiImg from '../../assets/images/craft/craft_vaira_oosi.webp';
import craftKalyaniCottonImg from '../../assets/images/craft/craft_kalyani_cotton.webp';
import craftSatinChiffonImg from '../../assets/images/craft/craft_satin_chiffon.webp';
import craftCrushedGeorgetteImg from '../../assets/images/craft/craft_crushed_georgette.webp';

interface CraftItem {
  id: string;
  badgeName: string;
  accentTitle: string;
  subLabel: string;
  category: string;
  image: string;
}

interface HeritageCraftSectionProps {
  onSelectCategory: (category: string) => void;
}

export const HeritageCraftSection: React.FC<HeritageCraftSectionProps> = ({
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // All 16 Official Store Categories in a Single Smooth Row — Pure Structure & Weave Architecture
  const crafts: CraftItem[] = [
    {
      id: 'fusion-semi-kanchi',
      badgeName: 'ROYAL',
      accentTitle: 'SEMI KANCHI',
      subLabel: 'Kanchi Fusion Silks',
      category: 'Fusion Semi Kanchi Silk',
      image: craftKanjeevaramImg,
    },
    {
      id: 'gubbara-pattu',
      badgeName: 'ARTISANAL',
      accentTitle: 'GUBBARA PATTU',
      subLabel: 'Gubbara Silk Fancy',
      category: 'Gubbara Pattu Silk Sarees',
      image: craftGubbaraPattuImg,
    },
    {
      id: 'semi-soft-silk',
      badgeName: 'LUSTROUS',
      accentTitle: 'SEMI SOFT SILK',
      subLabel: 'Salem Soft Silks',
      category: 'Semi Soft Silk Material',
      image: craftSemiSoftSilkImg,
    },
    {
      id: 'royal-bridal-silk',
      badgeName: 'MUHURTHAM',
      accentTitle: 'BRIDAL SILK',
      subLabel: 'Bridal Muhurtham Silks',
      category: 'Royal Bridal Silk Sarees',
      image: craftRoyalBridalImg,
    },
    {
      id: 'elegant-handloom',
      badgeName: 'HERITAGE',
      accentTitle: 'HANDLOOM SILK',
      subLabel: 'Ancestral Handloom',
      category: 'Elegant Handloom Silk Sarees',
      image: craftElegantHandloomImg,
    },
    {
      id: 'premium-designer',
      badgeName: 'MAHARANI',
      accentTitle: 'BANARASI BROCADE',
      subLabel: 'Brocade & Designer',
      category: 'Premium Designer Sarees',
      image: craftBanarasiImg,
    },
    {
      id: 'silk-cotton',
      badgeName: 'ORGANIC',
      accentTitle: 'SILK COTTON',
      subLabel: 'Salem Silk Cotton',
      category: 'Silk Cotton Sarees',
      image: craftSilkCottonImg,
    },
    {
      id: 'kanchi-cotton',
      badgeName: 'TEMPLE WEAVE',
      accentTitle: 'KANCHI COTTON',
      subLabel: 'Kanchi Handloom Cottons',
      category: 'Kanchi Cotton Sarees',
      image: craftKanchiCottonImg,
    },
    {
      id: 'soft-jodhpuri-cotton',
      badgeName: 'BLOCK PRINT',
      accentTitle: 'JODHPURI COTTON',
      subLabel: 'Soft Artisanal Cottons',
      category: 'Soft Jodhpuri Cotton',
      image: craftJodhpuriCottonImg,
    },
    {
      id: 'kubera-silk-fancy',
      badgeName: 'AUSPICIOUS',
      accentTitle: 'KUBERA PATTU',
      subLabel: 'Kubera Fancy Silks',
      category: 'Kubera Silk Fancy Design Sarees',
      image: craftKuberaSilkImg,
    },
    {
      id: 'viscose-silk',
      badgeName: 'ETHEREAL',
      accentTitle: 'VISCOSE SILK',
      subLabel: 'Fluid Viscose Drapes',
      category: 'Viscose Silk',
      image: craftViscoseSilkImg,
    },
    {
      id: 'linen-cotton',
      badgeName: 'AIRY BREEZE',
      accentTitle: 'LINEN COTTON',
      subLabel: 'Organic Linen Weaves',
      category: 'Linen Cotton Sarees',
      image: craftLinenCottonImg,
    },
    {
      id: 'vaira-oosi-silk',
      badgeName: 'IMPERIAL',
      accentTitle: 'VAIRA OOSI',
      subLabel: 'Needle Zari Silks',
      category: 'Vaira Oosi Silk Sarees',
      image: craftVairaOosiImg,
    },
    {
      id: 'kalyani-cotton',
      badgeName: 'TRADITIONAL',
      accentTitle: 'KALYANI COTTON',
      subLabel: 'Temple Checks Cotton',
      category: 'Kalyani Cotton Sarees',
      image: craftKalyaniCottonImg,
    },
    {
      id: 'satin-chiffon',
      badgeName: 'FLOWING',
      accentTitle: 'SATIN CHIFFON',
      subLabel: 'Featherlight Chiffon',
      category: 'Satin Chiffon Sarees',
      image: craftSatinChiffonImg,
    },
    {
      id: 'crushed-georgette',
      badgeName: 'COUTURE',
      accentTitle: 'CRUSHED GEORGETTE',
      subLabel: 'Micro-Pleated Georgette',
      category: 'Crushed Georgette Sarees',
      image: craftCrushedGeorgetteImg,
    },
  ];

  // Dynamic Scroll Handler (Slides by 1 viewport or ~3 cards)
  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollAmount = container.clientWidth * 0.75;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  // Track scroll position to update bottom gold progress bar
  const updateScrollProgress = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll > 0) {
      const progress = (container.scrollLeft / maxScroll) * 100;
      setScrollProgress(Math.min(Math.max(progress, 0), 100));
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollProgress, { passive: true });
    return () => el.removeEventListener('scroll', updateScrollProgress);
  }, []);

  // Exact cartouche silhouette with elegant vertical height (200 x 220 coordinate system)
  const cartouchePath =
    'M 56.1,5.3 L 62.7,5.3 L 69.3,5.3 L 75.9,5.3 L 82.5,5.3 L 89.1,5.3 L 95.7,5.3 L 102.4,5.3 L 109.0,5.3 L 115.6,5.3 L 122.2,5.3 L 128.8,5.3 L 135.4,5.3 L 142.0,5.3 L 148.7,7.2 L 155.3,9.1 L 161.9,12.9 L 167.5,17.6 L 173.2,23.3 L 178.9,26.2 L 182.7,31.0 L 187.4,37.6 L 193.1,36.7 L 194.0,41.4 L 194.0,48.1 L 194.0,54.7 L 194.0,61.4 L 194.0,68.0 L 194.0,74.7 L 194.0,81.3 L 194.0,88.0 L 194.0,94.7 L 194.0,145.3 L 194.0,152.0 L 194.0,158.6 L 194.0,165.3 L 194.0,171.9 L 194.0,178.6 L 191.2,179.5 L 184.6,183.3 L 181.7,190.0 L 176.1,191.9 L 170.4,197.6 L 164.7,203.3 L 158.1,207.1 L 151.5,210.0 L 144.9,211.9 L 138.3,213.8 L 131.6,214.7 L 125.0,214.7 L 118.4,214.7 L 111.8,214.7 L 105.2,213.8 L 98.6,212.8 L 92.0,214.7 L 85.4,214.7 L 78.7,214.7 L 72.1,214.7 L 65.5,213.8 L 58.9,212.8 L 52.3,210.9 L 45.7,209.0 L 39.1,205.2 L 32.5,201.4 L 26.8,194.8 L 21.1,191.9 L 17.3,187.1 L 12.6,180.5 L 6.9,181.4 L 6.0,175.7 L 6.0,169.1 L 6.0,162.4 L 6.0,155.8 L 6.0,149.1 L 6.0,98.5 L 6.0,91.8 L 6.0,85.1 L 6.0,78.5 L 6.0,71.8 L 6.0,65.2 L 6.0,58.5 L 6.0,51.9 L 6.0,45.2 L 6.0,38.6 L 8.8,38.6 L 15.4,34.8 L 18.3,28.1 L 23.9,26.2 L 28.7,20.5 L 34.3,15.7 L 41.0,11.0 L 47.6,8.1 L 54.2,6.2 Z';

  return (
    <section id="shop-by-craft" className="bg-[#F8F5EE] text-[#0A1535] relative overflow-hidden select-none border-y border-[#0A1535]/15">
      
      {/* Traditional Saree Lace Border Band - TOP (Exact Match to Reference Screenshot in Navy Theme) */}
      <div className="w-full h-7 overflow-hidden select-none pointer-events-none opacity-80">
        <svg className="w-full h-full block">
          <defs>
            <pattern id="saree-lace-pattern-top" width="32" height="28" patternUnits="userSpaceOnUse">
              {/* Top divider line */}
              <line x1="0" y1="2" x2="32" y2="2" stroke="#0A1535" strokeWidth="1" strokeOpacity="0.4" />
              {/* Row 1: Interlocking circular chains */}
              <ellipse cx="16" cy="8" rx="10" ry="4.5" fill="none" stroke="#0A1535" strokeWidth="0.8" strokeOpacity="0.4" />
              <ellipse cx="0" cy="8" rx="10" ry="4.5" fill="none" stroke="#0A1535" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx="16" cy="8" r="1.6" fill="#C9A34A" fillOpacity="0.75" />
              <circle cx="0" cy="8" r="1.6" fill="#C9A34A" fillOpacity="0.75" />
              {/* Middle rule */}
              <line x1="0" y1="14" x2="32" y2="14" stroke="#0A1535" strokeWidth="0.8" strokeOpacity="0.25" />
              {/* Row 2: Interlocking diamond/oval loop lace */}
              <ellipse cx="16" cy="20" rx="8" ry="4.5" fill="none" stroke="#0A1535" strokeWidth="0.8" strokeOpacity="0.4" />
              <ellipse cx="0" cy="20" rx="8" ry="4.5" fill="none" stroke="#0A1535" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx="16" cy="20" r="1.4" fill="#0A1535" fillOpacity="0.6" />
              <circle cx="0" cy="20" r="1.4" fill="#0A1535" fillOpacity="0.6" />
              {/* Bottom divider line */}
              <line x1="0" y1="26" x2="32" y2="26" stroke="#0A1535" strokeWidth="1" strokeOpacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="28" fill="url(#saree-lace-pattern-top)" />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Section Header: Left-aligned "Shop by Craft" with underline (Exact Match to Screenshot) */}
        <div className="mb-7 sm:mb-9">
          <div className="inline-block">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[32px] font-normal text-[#0A1535] tracking-tight">
              Shop by Craft
            </h2>
            <div className="h-[2px] w-full bg-[#0A1535] mt-1.5 opacity-85" />
          </div>
        </div>

        {/* Carousel Container with Global Left & Right Navigation Arrows */}
        <div className="relative group/track px-1">
          
          {/* Prominent Left Arrow Button (Desktop Only — Hidden on Mobile) */}
          <button
            type="button"
            onClick={() => handleScroll('left')}
            className="hidden sm:flex absolute -left-2 sm:-left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-[#0A1535] hover:bg-[#0A1535] hover:text-[#C9A34A] border border-[#0A1535]/25 shadow-xl items-center justify-center transition-all cursor-pointer active:scale-95"
            aria-label="Previous crafts"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Prominent Right Arrow Button (Desktop Only — Hidden on Mobile) */}
          <button
            type="button"
            onClick={() => handleScroll('right')}
            className="hidden sm:flex absolute -right-2 sm:-right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-[#0A1535] hover:bg-[#0A1535] hover:text-[#C9A34A] border border-[#0A1535]/25 shadow-xl items-center justify-center transition-all cursor-pointer active:scale-95"
            aria-label="Next crafts"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* SINGLE HORIZONTAL ROW CAROUSEL (Never wraps into row 2) */}
          <div
            ref={scrollRef}
            className="flex flex-nowrap gap-4 sm:gap-6 lg:gap-7 overflow-x-auto pt-4 sm:pt-6 pb-4 no-scrollbar snap-x snap-mandatory scroll-smooth items-start"
          >
            {crafts.map((craft) => (
              <div
                key={craft.id}
                onClick={() => onSelectCategory(craft.category)}
                className="flex-shrink-0 w-44 sm:w-52 lg:w-[calc(20%-1.4rem)] snap-start group cursor-pointer flex flex-col items-center"
              >
                {/* MEDALLION SHAPE CONTAINER (Balanced Luxury Proportion 200/220) */}
                <div className="relative w-full aspect-[200/220] transition-transform duration-500 ease-out group-hover:-translate-y-2.5 filter drop-shadow-[0_8px_16px_rgba(10,21,53,0.18)]">
                  
                  <svg
                    viewBox="0 -4 200 228"
                    className="w-full h-full block overflow-visible"
                  >
                    <defs>
                      {/* Individual clip path for this card */}
                      <clipPath id={`single-row-clip-${craft.id}`}>
                        <path d={cartouchePath} />
                      </clipPath>

                      {/* Rich Midnight Navy vignette gradient for screenshot-accurate contrast */}
                      <linearGradient id={`single-row-fade-${craft.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="30%" stopColor="#050B1C" stopOpacity="0" />
                        <stop offset="68%" stopColor="#0A1535" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#050B1C" stopOpacity="0.95" />
                      </linearGradient>

                      {/* Silk Zari Light Glint / Shimmer Beam (Replaces image zoom) */}
                      <linearGradient id={`silk-shimmer-${craft.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                        <stop offset="50%" stopColor="#FFF2B8" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Saree Weave Image (Static - No zoom, pure crisp fabric view) */}
                    <image
                      href={craft.image}
                      width="200"
                      height="220"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#single-row-clip-${craft.id})`}
                      className="origin-center transition-opacity duration-300"
                    />

                    {/* Dark gradient overlay for typography readability */}
                    <rect
                      x="0"
                      y="0"
                      width="200"
                      height="220"
                      fill={`url(#single-row-fade-${craft.id})`}
                      clipPath={`url(#single-row-clip-${craft.id})`}
                      className="transition-opacity duration-300 group-hover:opacity-85"
                    />

                    {/* Royal Silk Zari Shimmer Glint Effect on Hover (Sweeps across fabric) */}
                    <rect
                      x="-140"
                      y="0"
                      width="90"
                      height="220"
                      fill={`url(#silk-shimmer-${craft.id})`}
                      transform="skewX(-22)"
                      clipPath={`url(#single-row-clip-${craft.id})`}
                      className="pointer-events-none transition-transform duration-1000 ease-out group-hover:translate-x-[420px]"
                    />

                    {/* Outer Navy Border Outline with Royal Gold Hover Aura */}
                    <path
                      d={cartouchePath}
                      fill="none"
                      stroke="#0A1535"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      className="transition-all duration-300 group-hover:stroke-[#C9A34A] group-hover:drop-shadow-[0_0_8px_rgba(10,21,53,0.4)]"
                    />

                    {/* Inner Double White/Ivory Contour with Champagne Glow on Hover */}
                    <g transform="translate(100, 110) scale(0.94) translate(-100, -110)">
                      <path
                        d={cartouchePath}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        strokeOpacity="0.85"
                        strokeLinejoin="round"
                        className="transition-colors duration-300 group-hover:stroke-[#FFF1C5]"
                      />
                    </g>

                    {/* Text Overlay: Top Eyebrow */}
                    <text
                      x="100"
                      y="152"
                      textAnchor="middle"
                      fill="#E2C98A"
                      fontSize="8.5"
                      fontWeight="700"
                      letterSpacing="2.2"
                      className="uppercase select-none"
                    >
                      {craft.badgeName}
                    </text>

                    {/* Text Overlay: Main Craft Name */}
                    <text
                      x="100"
                      y="170"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10.8"
                      fontFamily="Cinzel, serif"
                      fontWeight="700"
                      letterSpacing="1.2"
                      className="uppercase select-none"
                    >
                      {craft.accentTitle}
                    </text>

                    {/* Laurel Wreath Flourish beneath title */}
                    <g transform="translate(68, 176) scale(0.64)" fill="#FFFFFF" opacity="0.9">
                      <path d="M 50,2 C 43,2 35,5 28,10 C 23,14 18,17 10,18 C 16,19 22,17 27,14 C 33,10 41,7 48,7 C 49,7 49,6 50,6 C 51,6 51,7 52,7 C 59,7 67,10 73,14 C 78,17 84,19 90,18 C 82,17 77,14 72,10 C 65,5 57,2 50,2 Z" />
                      <circle cx="50" cy="5" r="2.2" />
                    </g>
                  </svg>

                </div>

                {/* Sub-label Below the Medallion (Clean font matching screenshot) */}
                <div className="mt-3.5 text-center">
                  <span className="text-xs sm:text-[13px] font-serif font-normal text-[#0A1535] group-hover:text-[#C9A34A] transition-colors block tracking-wide">
                    {craft.subLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Screenshot-Accurate Horizontal Indicator Line across carousel */}
          <div className="mt-8 sm:mt-10 max-w-full h-[2px] bg-[#0A1535]/15 relative overflow-hidden">
            <div
              className="h-full bg-[#0A1535] transition-all duration-200"
              style={{
                width: '25%',
                transform: `translateX(${scrollProgress * 3}%)`,
              }}
            />
          </div>

        </div>

      </div>

      {/* Traditional Saree Lace Border Band - BOTTOM (Exact Match to Reference Screenshot in Navy Theme) */}
      <div className="w-full h-7 overflow-hidden select-none pointer-events-none opacity-80">
        <svg className="w-full h-full block">
          <use href="#saree-lace-pattern-top" />
          <rect width="100%" height="28" fill="url(#saree-lace-pattern-top)" />
        </svg>
      </div>

    </section>
  );
};
