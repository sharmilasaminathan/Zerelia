import React from 'react';
import { X, Sparkles, Truck, ShieldCheck, MessageCircle } from 'lucide-react';

interface InfoModalProps {
  type: 'about' | 'shipping' | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const isAbout = type === 'about';

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 animate-fadeIn">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0A1535]/75 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-lg bg-[#FDFBF7] text-[#0A1535] rounded-2xl border border-[#C9A34A]/40 shadow-2xl overflow-hidden">
        <div className="p-5 bg-[#0A1535] text-[#FDFBF7] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div className="flex items-center gap-2">
            {isAbout ? (
              <Sparkles className="w-5 h-5 text-[#C9A34A]" />
            ) : (
              <Truck className="w-5 h-5 text-[#C9A34A]" />
            )}
            <h2 className="text-base sm:text-lg font-serif font-bold uppercase tracking-wider">
              {isAbout ? 'About Zerelia' : 'Shipping Policy'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#FDFBF7]/70 hover:text-[#C9A34A] rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs sm:text-sm text-[#0A1535]/85 leading-relaxed">
          {isAbout ? (
            <>
              <p>
                We have just begun our journey with a big dream — to grow{' '}
                <strong className="text-[#0A1535]">ZERÈLIA</strong> into a trusted luxury saree brand.
              </p>
              <p>
                We started online with one clear purpose: during festive seasons, many shoppers end up paying high prices for low-quality sarees. At Zerelia, we bring honest pricing, hand-picked quality, and timeless luxury silk, traditional, bridal, and designer sarees directly to you.
              </p>
              <div className="p-3.5 rounded-xl bg-white border border-[#C9A34A]/30 flex items-center gap-2.5 text-xs">
                <ShieldCheck className="w-4 h-4 text-[#C9A34A] shrink-0" />
                <span>Every saree is quality-checked before dispatch for complete peace of mind.</span>
              </div>
            </>
          ) : (
            <>
              <p>
                <strong className="text-[#0A1535]">Free Pan-India Shipping:</strong> Enjoy complimentary insured shipping on every order across India.
              </p>
              <p>
                <strong className="text-[#0A1535]">Verification &amp; Dispatch:</strong> Once your UPI payment is verified, your saree is carefully quality-checked, packed in protective wrapping, and dispatched through trusted courier partners.
              </p>
              <p>
                <strong className="text-[#0A1535]">Live Tracking:</strong> Track your shipment anytime with your AWB tracking number inside <em>My Orders</em> and receive direct WhatsApp updates.
              </p>
              <a
                href="https://wa.me/917904757469"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Support (+91 79047 57469)</span>
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
