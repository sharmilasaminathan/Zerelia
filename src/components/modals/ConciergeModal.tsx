import React, { useState, useRef } from 'react';
import { X, Sparkles, CheckCircle2, Phone, Video, Calendar, Mic, MicOff, Volume2 } from 'lucide-react';
import { SAREES_DATA, SareeProduct } from '../../data/sareesData';

interface ConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConciergeModal: React.FC<ConciergeModalProps> = ({
  isOpen,
  onClose
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-11-20');
  const [timeSlot, setTimeSlot] = useState('11:00 AM - 12:00 PM (IST)');
  const [interest, setInterest] = useState('Bridal Trousseau Curation');
  const [submitted, setSubmitted] = useState(false);
  const [mode, setMode] = useState<'voice' | 'booking'>('voice');
  const [voiceLang, setVoiceLang] = useState<'en-IN' | 'ta-IN'>('en-IN');
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiReply, setAiReply] = useState('Namaste! Tap the mic and ask me anything — e.g. "Kalyani cotton under 1000", "Shipping free ya?", or switch to தமிழ்.');
  const [matchedSarees, setMatchedSarees] = useState<SareeProduct[]>([]);
  const recognitionRef = useRef<any>(null);

  if (!isOpen) return null;

  const speakText = (text: string, lang: 'en-IN' | 'ta-IN') => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = 1;
      window.speechSynthesis.speak(utter);
    }
  };

  const processVoiceQuery = async (spoken: string, lang: 'en-IN' | 'ta-IN') => {
    const q = spoken.toLowerCase();
    const isTamil = lang === 'ta-IN' || /[\u0B80-\u0BFF]/.test(spoken);
    const replyLang: 'en-IN' | 'ta-IN' = isTamil ? 'ta-IN' : 'en-IN';

    const priceMatch = q.match(/(\d{3,5})/);
    const maxPrice = priceMatch ? Number(priceMatch[1]) : null;
    const matches = SAREES_DATA.filter((s) => {
      const text = `${s.name} ${s.category} ${s.fabric} ${s.color} ${s.description}`.toLowerCase();
      const words = q.split(/\s+/).filter((w) => w.length > 2 && !['under', 'below', 'saree', 'sarees', 'show', 'want', 'for', 'with'].includes(w));
      const wordMatch = words.length === 0 || words.some((w) => text.includes(w));
      const priceOk = !maxPrice || s.priceINR <= maxPrice;
      return wordMatch && priceOk;
    }).slice(0, 4);
    setMatchedSarees(matches);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (apiKey) {
      try {
        setAiReply(isTamil ? 'சிந்திக்கிறேன்...' : 'Thinking...');
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are Zerelia (ZERÈLIA) AI Voice Stylist for an Indian luxury handloom saree brand (zerelia.shop).
Brand facts:
- Pure pattu & handloom sarees are crafted by master weavers in Elampillai, Salem & Kanchipuram clusters in Tamil Nadu using pure mulberry silk yarn & tested zari.
- Collections: Gubbera / Kubera Pattu, Kanjeevaram Silk, Silk Cotton (Buy 2 Get 1 Free offer), Kalyani Cotton, Linen Cotton.
- Free insured pan-India shipping (4-6 business days). Support: WhatsApp +91 79047 57469, email support@zerelia.shop.
- Rule: Reply in 2-3 short, warm sentences suitable for voice speech. ALWAYS reply in the EXACT language the customer used (if Tamil, reply in Tamil script; if English, reply in English; etc.).
Customer asked (${isTamil ? 'Tamil' : 'English'}): "${spoken}"`,
                    },
                  ],
                },
              ],
            }),
          }
        );
        const data = await res.json();
        const geminiText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (geminiText) {
          setAiReply(geminiText);
          speakText(geminiText, replyLang);
          return;
        }
      } catch (err) {
        console.warn('[AI Voice] Gemini fallback:', err);
      }
    }

    // Fallback if API key is not configured
    const reply =
      matches.length > 0
        ? isTamil
          ? `உங்கள் தேவைக்கு ஏற்ற ${matches.length} ஜெரிலியா புடவைகள் உள்ளன. ஆரம்ப விலை ₹${Math.min(...matches.map((m) => m.priceINR)).toLocaleString('en-IN')}.`
          : `I found ${matches.length} curated Zerelia sarees for you, starting at ₹${Math.min(...matches.map((m) => m.priceINR)).toLocaleString('en-IN')}.`
        : isTamil
        ? 'ஜெரிலியா புடவைகள் தமிழ்நாட்டின் இளம்பிள்ளை மற்றும் காஞ்சிபுரம் நெசவாளர்களால் தூய பட்டு நூல் மற்றும் ஜரிகை கொண்டு தயாரிக்கப்படுகின்றன.'
        : 'Zerelia sarees are woven by master artisans in Elampillai and Kanchipuram using pure silk yarn and zari, with free pan-India delivery.';
    setAiReply(reply);
    speakText(reply, replyLang);
  };

  const toggleVoiceCall = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setAiReply('Voice recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = voiceLang;
    rec.interimResults = false;
    rec.onstart = () => setIsListening(true);
    rec.onresult = (e: any) => {
      const text = e.results?.[0]?.[0]?.transcript || '';
      setTranscript(text);
      processVoiceQuery(text, voiceLang);
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
    rec.start();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" />

      <div className="relative bg-[#FCFAF6] text-[#0A1535] rounded-sm max-w-lg w-full overflow-hidden shadow-2xl border border-[#C9A34A]/40 z-10 flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#0A1535] text-[#F8F5ED] flex items-center justify-between border-b border-[#C9A34A]/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C9A34A]" />
            <h2 className="text-base font-serif font-bold uppercase tracking-wider text-[#F8F5ED]">
              Zerelia AI Voice Stylist
            </h2>
          </div>
          <button
            onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              onClose();
            }}
            className="p-1 text-[#F8F5ED]/70 hover:text-[#C9A34A] transition-colors"
            aria-label="Close concierge"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 border-b border-[#0A1535]/10 bg-white text-xs font-bold uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setMode('voice')}
            className={`py-2.5 flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'voice' ? 'bg-[#0A1535] text-[#C9A34A]' : 'text-[#0A1535]/60 hover:text-[#0A1535]'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>AI Voice Call</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('booking')}
            className={`py-2.5 flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'booking' ? 'bg-[#0A1535] text-[#C9A34A]' : 'text-[#0A1535]/60 hover:text-[#0A1535]'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Book Video Call</span>
          </button>
        </div>

        {mode === 'voice' ? (
          <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4 text-center">
            <div className="inline-flex rounded-full bg-[#0A1535]/8 p-1 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setVoiceLang('en-IN')}
                className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                  voiceLang === 'en-IN' ? 'bg-[#0A1535] text-[#C9A34A]' : 'text-[#0A1535]/70'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setVoiceLang('ta-IN')}
                className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                  voiceLang === 'ta-IN' ? 'bg-[#0A1535] text-[#C9A34A]' : 'text-[#0A1535]/70'
                }`}
              >
                தமிழ்
              </button>
            </div>
            <button
              type="button"
              onClick={toggleVoiceCall}
              className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer ${
                isListening
                  ? 'bg-rose-600 text-white animate-pulse ring-4 ring-rose-300'
                  : 'bg-[#0A1535] text-[#C9A34A] hover:bg-[#132557]'
              }`}
            >
              {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </button>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0A1535]/60">
              {isListening ? 'Listening... Speak now' : 'Tap Mic to Talk with Zerelia AI'}
            </p>

            {transcript && (
              <div className="p-2.5 rounded-lg bg-white border border-[#0A1535]/10 text-xs text-left">
                <span className="font-bold text-[#0A1535]">You:</span> {transcript}
              </div>
            )}

            <div className="p-3 rounded-lg bg-[#0A1535]/5 border border-[#C9A34A]/30 text-xs text-left flex items-start gap-2">
              <Volume2 className="w-4 h-4 text-[#C9A34A] shrink-0 mt-0.5" />
              <span>{aiReply}</span>
            </div>

            {matchedSarees.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5 pt-2 text-left">
                {matchedSarees.map((s) => (
                  <div key={s.id} className="p-2 rounded-lg bg-white border border-[#0A1535]/10 flex gap-2 items-center">
                    <img src={s.image} alt={s.name} className="w-10 h-12 rounded object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#0A1535] truncate">{s.name}</p>
                      <p className="text-[10px] text-[#C9A34A] font-bold">₹{s.priceINR.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : submitted ? (
          <div className="p-8 text-center bg-[#FCFAF6]">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0A1535] mb-2">
              Appointment Scheduled
            </h3>
            <p className="text-xs text-[#0A1535]/70 mb-4 font-light">
              Our Senior Royal Saree Stylist will connect with you on WhatsApp at <span className="font-semibold">{phone}</span> for your private HD video consultation.
            </p>
            <div className="p-3 bg-[#F8F5ED] border border-[#C9A34A]/30 rounded text-xs text-left mb-6 space-y-1">
              <p><strong>Patron:</strong> {name}</p>
              <p><strong>Scheduled Slot:</strong> {date} · {timeSlot}</p>
              <p><strong>Topic:</strong> {interest}</p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="w-full py-3 bg-[#0A1535] text-[#C9A34A] font-bold text-xs uppercase tracking-widest rounded cursor-pointer"
            >
              Return to Boutique
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="text-xs text-[#0A1535]/75 font-light leading-relaxed">
              Experience a private virtual walkthrough of our Varanasi &amp; Kanchipuram loom archives with our master draper. Complimentary for discerning brides &amp; patrons.
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Radhika Merchant"
                className="w-full bg-white border border-[#C9A34A]/40 rounded p-2.5 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                WhatsApp Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210 (or international code)"
                className="w-full bg-white border border-[#C9A34A]/40 rounded p-2.5 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-white border border-[#C9A34A]/40 rounded p-2 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                  Time Slot (IST)
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-white border border-[#C9A34A]/40 rounded p-2 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
                >
                  <option value="11:00 AM - 12:00 PM (IST)">11:00 AM - 12:00 PM</option>
                  <option value="03:00 PM - 04:00 PM (IST)">03:00 PM - 04:00 PM</option>
                  <option value="06:00 PM - 07:00 PM (IST)">06:00 PM - 07:00 PM</option>
                  <option value="08:30 PM - 09:30 PM (IST)">08:30 PM - 09:30 PM (US/UK friendly)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1535] mb-1">
                Consultation Focus
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full bg-white border border-[#C9A34A]/40 rounded p-2.5 text-xs text-[#0A1535] focus:outline-none focus:border-[#0A1535]"
              >
                <option value="Bridal Trousseau Curation">Bridal Trousseau Curation (Varanasi / Kanjeevaram)</option>
                <option value="Live Saree Draping & Pleating Masterclass">Live Saree Draping &amp; Pleating Masterclass</option>
                <option value="Authentic 24K Zari & Silk Inspection">Authentic 24K Zari &amp; Silk Inspection</option>
                <option value="Custom Blouse Embroidery & Sizing">Custom Blouse Embroidery &amp; Sizing</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-[#C9A34A] hover:bg-[#E2C98A] text-[#0A1535] font-bold text-xs uppercase tracking-widest rounded shadow transition-colors cursor-pointer"
              >
                Confirm Video Consultation Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
