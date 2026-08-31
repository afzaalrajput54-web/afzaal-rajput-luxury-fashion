import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const WhatsAppConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('Hello Afzaal Rajput Atelier, I would like to inquire about bespoke sizing and bridal couture appointments.');
  const { showToast, storeSettings } = useShop();

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(message);
    const cleanNumber = storeSettings.whatsapp.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encoded}`;
    
    // In iframe or web preview, open safely
    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // fallback
    }
    showToast(`Connecting to Afzaal Rajput WhatsApp VIP Concierge (${storeSettings.whatsapp})...`, 'info');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Floating Trigger */}
      {!isOpen && (
        <button
          id="whatsapp-concierge-trigger-btn"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2 bg-[#00234E] text-white hover:bg-[#08346E] px-4 py-3 rounded-full shadow-2xl border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-sm">
            <MessageCircle className="w-4 h-4 fill-white" />
          </div>
          <div className="text-left pr-1 hidden sm:block">
            <div className="text-[10px] font-bold text-amber-300 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              VIP CONCIERGE
            </div>
            <div className="text-xs font-semibold text-white">
              Chat with Master Stylist
            </div>
          </div>
        </button>
      )}

      {/* Concierge Box */}
      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 w-80 sm:w-96 overflow-hidden animate-scaleUp">
          {/* Header */}
          <div className="bg-[#00234E] p-4 text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center font-bold text-sm">
                  AR
                </div>
                <span className="w-3 h-3 bg-emerald-400 border-2 border-[#00234E] rounded-full absolute bottom-0 right-0"></span>
              </div>
              <div>
                <h4 className="serif font-bold text-sm tracking-wider uppercase text-white">
                  Afzaal Rajput Concierge
                </h4>
                <p className="text-[10px] text-amber-300 font-medium flex items-center gap-1">
                  <span>●</span> Online | Master Stylist on Duty
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-gray-50 space-y-3">
            <div className="bg-white p-3.5 rounded-2xl border border-gray-200 text-xs text-gray-700 shadow-xs">
              <p className="font-semibold text-[#00234E] mb-1">Salam & Greetings from Afzaal Rajput Atelier,</p>
              <p className="text-gray-600 leading-relaxed font-sans">
                How may our master cutters assist your couture journey today? We can assist with custom sherwani fittings, express stitching, wedding trousseau bookings, or fabric samples.
              </p>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-1.5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Quick Inquiries:</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Book Barat Fitting Appointment',
                  'Inquire about International DHL Shipping',
                  'Request Custom Silk & Velvet Swatches',
                  'Verify Urgent Delivery Date'
                ].map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMessage(`Salam! ${prompt} for my upcoming event.`)}
                    className="text-[11px] bg-white border border-gray-200 hover:border-[#00234E] text-gray-700 hover:text-[#00234E] px-3 py-1 rounded-full transition-colors text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input & Send */}
            <form onSubmit={handleSendWhatsApp} className="pt-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="Type your bespoke couture inquiry..."
                className="w-full p-3 text-xs bg-white border border-gray-300 rounded-2xl focus:outline-none focus:border-[#00234E] resize-none text-gray-800"
              />
              <button
                type="submit"
                className="w-full mt-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Open WhatsApp Chat</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          <div className="px-4 py-2 bg-gray-100 text-center text-[10px] text-gray-500 border-t border-gray-200">
            Official Afzaal Rajput Atelier Line: +92 300 8492019
          </div>
        </div>
      )}
    </div>
  );
};
