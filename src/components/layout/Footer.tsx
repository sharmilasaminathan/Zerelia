import React from 'react';
import { MessageCircle, Mail, Instagram, Sparkles, ShieldCheck } from 'lucide-react';
import { ZERELIA_LOGO_BASE64 } from '../../assets/zereliaLogo';

interface FooterProps {
  onNavigate?: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="site-foot select-none bg-[#0A1535] text-[#FDFBF7] border-t border-[#C9A34A]/30 pt-10 sm:pt-14 pb-24 sm:pb-8">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Brand Identity & Mission (Full width on mobile, 4 cols on desktop) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a 
              className="block w-36 sm:w-44 mb-3.5" 
              href="#top" 
              aria-label="ZERÈLIA home" 
              onClick={(e) => handleClick(e, 'top')}
            >
              <img
                src={ZERELIA_LOGO_BASE64}
                alt="ZERÈLIA"
                width={900}
                height={310}
                className="max-h-[46px] sm:max-h-[52px] w-auto object-contain mix-blend-lighten"
              />
            </a>
            
            <p className="text-xs sm:text-sm text-[#D9D4C8]/85 font-light leading-relaxed max-w-sm mb-4">
              Royal luxury handloom silk sarees, meticulously hand-picked from India’s master weaving clusters for weddings and cherished celebrations.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C9A34A]/10 border border-[#C9A34A]/30 text-[10px] tracking-wider uppercase text-[#E2C98A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C9A34A]" />
              <span>100% Handloom Silk Mark Certified</span>
            </div>
          </div>

          {/* Links Section: 2 Columns Side-by-Side on Mobile (6 cols on desktop) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Column 1: Shop */}
            <div>
              <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C9A34A] font-semibold mb-3.5 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#C9A34A]" />
                <span>Shop</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-[#D9D4C8]/90 font-light">
                <li>
                  <a href="#all-products" onClick={(e) => handleClick(e, 'all-products')} className="hover:text-[#C9A34A] transition-colors">
                    All Silk Sarees
                  </a>
                </li>
                <li>
                  <a href="#showcase-circles" onClick={(e) => handleClick(e, 'showcase-circles')} className="hover:text-[#C9A34A] transition-colors">
                    Kanjeevaram Silks
                  </a>
                </li>
                <li>
                  <a href="#showcase-circles" onClick={(e) => handleClick(e, 'showcase-circles')} className="hover:text-[#C9A34A] transition-colors">
                    Banarasi Brocades
                  </a>
                </li>
                <li>
                  <a href="#bestsellers" onClick={(e) => handleClick(e, 'bestsellers')} className="hover:text-[#C9A34A] transition-colors">
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="#artisan-spotlight" onClick={(e) => handleClick(e, 'artisan-spotlight')} className="hover:text-[#C9A34A] transition-colors">
                    Heritage Weaves
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Help & Care */}
            <div>
              <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C9A34A] font-semibold mb-3.5 flex items-center gap-1.5">
                <span>Help &amp; Care</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-[#D9D4C8]/90 font-light">
                <li>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A34A] transition-colors">
                    Order on WhatsApp
                  </a>
                </li>
                <li>
                  <a href="#top" onClick={(e) => handleClick(e, 'top')} className="hover:text-[#C9A34A] transition-colors">
                    Insured Shipping
                  </a>
                </li>
                <li>
                  <a href="#top" onClick={(e) => handleClick(e, 'top')} className="hover:text-[#C9A34A] transition-colors">
                    Silk Mark Guarantee
                  </a>
                </li>
                <li>
                  <a href="#top" onClick={(e) => handleClick(e, 'top')} className="hover:text-[#C9A34A] transition-colors">
                    Saree Care Guide
                  </a>
                </li>
                <li>
                  <a href="#top" onClick={(e) => handleClick(e, 'top')} className="hover:text-[#C9A34A] transition-colors">
                    Easy Return Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Direct Atelier Concierge & Contact (3 cols on desktop) */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C9A34A] font-semibold mb-3.5 flex items-center gap-1.5">
              <span>Atelier Concierge</span>
            </h4>
            
            <div className="space-y-3 text-xs text-[#D9D4C8]/90 font-light">
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2 rounded-lg bg-[#0A1535] border border-[#C9A34A]/25 hover:border-[#C9A34A] text-[#FDFBF7] hover:text-[#C9A34A] transition-all group"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <div>
                  <p className="text-[10px] text-[#C9A34A] uppercase tracking-wider font-semibold">WhatsApp Atelier</p>
                  <p className="text-xs font-normal">+91 98765 43210</p>
                </div>
              </a>

              <a 
                href="mailto:atelier@zerelia.com"
                className="flex items-center gap-2.5 p-2 rounded-lg bg-[#0A1535] border border-[#C9A34A]/25 hover:border-[#C9A34A] text-[#FDFBF7] hover:text-[#C9A34A] transition-all group"
              >
                <Mail className="w-4 h-4 text-[#C9A34A] shrink-0" />
                <div>
                  <p className="text-[10px] text-[#C9A34A] uppercase tracking-wider font-semibold">Email Concierge</p>
                  <p className="text-xs font-normal">atelier@zerelia.com</p>
                </div>
              </a>

              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2 rounded-lg bg-[#0A1535] border border-[#C9A34A]/25 hover:border-[#C9A34A] text-[#FDFBF7] hover:text-[#C9A34A] transition-all group"
              >
                <Instagram className="w-4 h-4 text-[#E2C98A] shrink-0" />
                <div>
                  <p className="text-[10px] text-[#C9A34A] uppercase tracking-wider font-semibold">Instagram</p>
                  <p className="text-xs font-normal">@zerelia.couture</p>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Legal & Copyright Bar with Bottom Padding Safe Area */}
        <div className="mt-8 sm:mt-12 pt-5 border-t border-[#C9A34A]/25 flex items-center justify-center text-[11px] text-[#D9D4C8]/70 tracking-wider text-center">
          <p>© 2026 ZERÈLIA Haute Couture Silk. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};
