import React, { useState } from 'react';
import { X, Sparkles, Truck, ShieldCheck, MessageCircle, Mail, Send, CheckCircle2 } from 'lucide-react';
import { sendSupportEmail } from '../../utils/emailNotifier';

interface InfoModalProps {
  type: 'about' | 'shipping' | 'contact' | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [reason, setReason] = useState('Order Status / Tracking');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  if (!type) return null;

  const isAbout = type === 'about';
  const isContact = type === 'contact';

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Please fill in your name, email/phone, and message.');
      return;
    }
    setError('');
    setSending(true);
    sendSupportEmail(`Contact Us (${reason}) - ${name.trim()}`, {
      Name: name.trim(),
      Contact: contact.trim(),
      Reason: reason,
      Message: message.trim(),
      Source: 'Footer Contact Us Form',
    });
    setSending(false);
    setSent(true);
    setName('');
    setContact('');
    setMessage('');
  };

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
            ) : isContact ? (
              <Mail className="w-5 h-5 text-[#C9A34A]" />
            ) : (
              <Truck className="w-5 h-5 text-[#C9A34A]" />
            )}
            <h2 className="text-base sm:text-lg font-serif font-bold uppercase tracking-wider">
              {isAbout ? 'About Zerelia' : isContact ? 'Contact Us' : 'Shipping Policy'}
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
          ) : isContact ? (
            sent ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-base font-serif font-bold text-[#0A1535]">Message Sent!</h3>
                <p className="text-xs text-[#0A1535]/75">
                  Thank you for reaching out. Our team at <strong>support@zerelia.shop</strong> will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    onClose();
                  }}
                  className="px-5 py-2 rounded-xl bg-[#0A1535] text-[#FDFBF7] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <p className="text-xs text-[#0A1535]/75">
                  Have a question about a saree, order, or custom draping? Send us a message and it goes straight to <strong>support@zerelia.shop</strong>.
                </p>
                {error && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
                )}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535]/80 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Divya Krishnan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0A1535]/20 text-xs focus:outline-none focus:border-[#C9A34A]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535]/80 mb-1">
                    Email or WhatsApp Number *
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="e.g. name@email.com or +91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0A1535]/20 text-xs focus:outline-none focus:border-[#C9A34A]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535]/80 mb-1">
                    Reason for Contact *
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0A1535]/20 text-xs focus:outline-none focus:border-[#C9A34A]"
                  >
                    <option value="Order Status / Tracking">Order Status / Tracking</option>
                    <option value="Payment Verification">Payment Verification</option>
                    <option value="Product / Saree Inquiry">Product / Saree Inquiry</option>
                    <option value="Bulk / Bridal Order">Bulk / Bridal Order</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535]/80 mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0A1535]/20 text-xs focus:outline-none focus:border-[#C9A34A] resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-2.5 rounded-xl bg-[#0A1535] hover:bg-[#132557] text-[#FDFBF7] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#C9A34A]" />
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )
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
