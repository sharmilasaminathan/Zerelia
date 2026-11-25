import React, { useState } from 'react';
import { X, Mail, Smartphone, CheckCircle2, ShieldCheck, LogOut, MessageCircle, ExternalLink, User } from 'lucide-react';
import { logPatronLoginToSupabase } from '../../lib/supabase';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistCount?: number;
  onOpenWishlist?: () => void;
  onOpenConcierge?: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Saved patron state from localStorage
  const [savedEmail, setSavedEmail] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_email') || '';
    }
    return '';
  });

  const [savedPhone, setSavedPhone] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_phone') || '';
    }
    return '';
  });

  const [savedName, setSavedName] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('zerelia_patron_name') || '';
    }
    return '';
  });

  // Form input state
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  // Create WhatsApp Welcome URL
  const getWelcomeWhatsAppUrl = (rawDigits: string, patronName: string = '') => {
    const cleanNumber = rawDigits.replace(/\D/g, '').slice(-10);
    const welcomeMsg = `Namaste ${patronName || 'Patron'}! 🙏✨\n\nWelcome to ZERÈLIA Royal Silk Atelier.\nYour patron account is now verified with +91 ${cleanNumber}.\n\n✦ 100% Handloom Silk Mark Certified Pure Silk\n✦ Complimentary Insured Air Shipping on all orders\n✦ Master Pitloom Weaves from Kanchipuram & Salem\n\nWe look forward to serving you with heirloom sarees woven for generations. For personalized styling or bridal inquiries, reply to this chat anytime!`;
    return `https://wa.me/91${cleanNumber}?text=${encodeURIComponent(welcomeMsg)}`;
  };

  // Handle Email + Compulsory Mobile Sign-In
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate Email
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }

    // Validate Compulsory Mobile Number
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number (Compulsory for delivery & WhatsApp updates).');
      return;
    }

    setIsSubmitting(true);

    const displayName = name.trim() || cleanEmail.split('@')[0];

    // Save details to localStorage for checkout prefill & persistence
    localStorage.setItem('zerelia_patron_email', cleanEmail);
    localStorage.setItem('zerelia_patron_phone', cleanPhone);
    localStorage.setItem('zerelia_patron_name', displayName);

    setSavedEmail(cleanEmail);
    setSavedPhone(cleanPhone);
    setSavedName(displayName);

    // Log patron to Supabase
    logPatronLoginToSupabase(`+91 ${cleanPhone}`, `${displayName} (${cleanEmail})`);

    // Auto-trigger WhatsApp Welcome Chat
    const welcomeUrl = getWelcomeWhatsAppUrl(cleanPhone, displayName);
    try {
      window.open(welcomeUrl, '_blank');
    } catch (e) {
      console.warn('Popup blocked, WhatsApp button visible on screen.');
    }

    setIsSubmitting(false);
  };

  // Sign out / switch account
  const handleLogout = () => {
    localStorage.removeItem('zerelia_patron_email');
    localStorage.removeItem('zerelia_patron_phone');
    localStorage.removeItem('zerelia_patron_name');
    setSavedEmail('');
    setSavedPhone('');
    setSavedName('');
    setEmail('');
    setPhone('');
    setName('');
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-xl max-w-sm w-full overflow-hidden shadow-2xl border border-[#C9A34A]/40 z-10 flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#0A1535] text-[#F8F5ED] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div className="flex items-center gap-2.5">
            <Mail className="w-5 h-5 text-[#C9A34A]" />
            <div>
              <h2 className="text-sm font-serif font-bold uppercase tracking-wider text-[#F8F5ED]">
                Patron Access
              </h2>
              <p className="text-[10px] text-[#C9A34A] tracking-wider">
                Email &amp; Mobile Registration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#F8F5ED]/70 hover:text-[#C9A34A] transition-colors cursor-pointer rounded-lg hover:bg-white/10"
            aria-label="Close login"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {savedEmail || savedPhone ? (
            /* Logged In State */
            <div className="text-center py-2 space-y-3.5">
              <div className="w-14 h-14 bg-[#0A1535] text-[#C9A34A] border border-[#C9A34A]/40 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8 text-[#C9A34A]" />
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A34A] block mb-0.5">
                  Verified Patron Account
                </span>
                <h3 className="font-serif text-lg font-bold text-[#0A1535]">
                  {savedName || 'Valued Patron'}
                </h3>
                <p className="text-xs text-[#0A1535]/80 mt-1 font-mono">
                  {savedEmail}
                </p>
                <p className="text-xs text-[#0A1535]/65 mt-0.5">
                  Mobile: <strong>+91 {savedPhone}</strong>
                </p>
              </div>

              <div className="space-y-2 pt-1">
                {/* 1-Click WhatsApp Welcome Chat */}
                <a
                  href={getWelcomeWhatsAppUrl(savedPhone, savedName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Open WhatsApp Welcome Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2 px-4 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 text-[11px] font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  Sign In with Another Account
                </button>
              </div>
            </div>
          ) : (
            /* Registration Form: Email + Compulsory Mobile */
            <form onSubmit={handleSignIn} className="space-y-3.5">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Patron Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#0A1535]/40 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarohi Deshmukh"
                    className="w-full bg-white border border-[#0A1535]/20 rounded-lg p-2.5 pl-9 text-xs font-medium text-[#0A1535] focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>
              </div>

              {/* Email Address (Primary) */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#0A1535]/40 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patron@example.com"
                    autoFocus
                    className="w-full bg-white border border-[#0A1535]/20 rounded-lg p-2.5 pl-9 text-xs font-medium text-[#0A1535] focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>
                <p className="text-[10px] text-[#0A1535]/50 mt-0.5">
                  Order receipts and atelier notifications will be sent here.
                </p>
              </div>

              {/* Mobile Number (Compulsory) */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  WhatsApp Mobile Number *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs font-bold text-[#0A1535]/50">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="98765 43210"
                    className="w-full bg-white border border-[#0A1535]/20 rounded-lg p-2.5 pl-11 text-xs font-semibold text-[#0A1535] focus:outline-none focus:border-[#C9A34A]"
                  />
                </div>
                <p className="text-[10px] text-amber-800 font-medium mt-0.5">
                  Compulsory for courier dispatch &amp; WhatsApp order bills.
                </p>
              </div>

              {error && (
                <p className="text-xs text-rose-700 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#0A1535] hover:bg-[#0E1E4A] text-[#C9A34A] border border-[#C9A34A]/40 font-bold text-xs uppercase tracking-widest rounded-lg transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Connecting...' : 'Sign In & Connect WhatsApp'}</span>
              </button>

              <div className="p-2.5 bg-[#0A1535]/5 rounded-lg border border-[#C9A34A]/20 flex items-center gap-2 text-[10.5px] text-[#0A1535]/70">
                <ShieldCheck className="w-4 h-4 text-[#C9A34A] shrink-0" />
                <span>Zero spam guarantee. 100% private &amp; encrypted.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
