import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  Sparkles, 
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ContactPage: React.FC = () => {
  const { showToast, storeSettings } = useShop();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Bespoke Wedding Consultation');
  const [city, setCity] = useState('Lahore');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) {
      showToast('Please fill all mandatory contact fields', 'warning');
      return;
    }

    setIsSubmitted(true);
    showToast('Inquiry received! Our senior stylist will WhatsApp you shortly.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded">
          Atelier Relations
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#071530]">
          Connect with Afzaal Rajput Concierge
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Book private fitting appointments in Lahore, Karachi & Islamabad, or request virtual bridal styling worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left 2 Columns: Interactive Form */}
        <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="font-display font-bold text-xl text-[#071530]">Send a Direct Atelier Message</h2>
              <p className="text-xs text-slate-500">Response within 2 business hours guaranteed.</p>
            </div>
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>

          {isSubmitted ? (
            <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3 animate-fadeIn">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-display font-bold text-lg text-emerald-950">Inquiry Dispatched to Senior Stylist</h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>. Master Stylist Afzaal Rajput has received your brief. We will reach out via WhatsApp at <strong>{phone}</strong> to confirm your fitting appointment.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-5 py-2 bg-emerald-700 text-white text-xs font-bold rounded-lg uppercase tracking-wider hover:bg-emerald-800"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Daniyal Khan"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:outline-none focus:border-blue-900"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp Mobile Number *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0300 8492019"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:outline-none focus:border-blue-900"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. daniyal@example.com"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:outline-none focus:border-blue-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Inquiry Purpose</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:outline-none focus:border-blue-900"
                  >
                    <option value="Bespoke Wedding Consultation">Bespoke Wedding / Groom Sherwani</option>
                    <option value="Prince Coat & Formal Suits">Prince Coat & Formal Suits</option>
                    <option value="Virtual Video Consultation">Virtual Video Consultation (Overseas)</option>
                    <option value="Alteration & Fitting Support">Alteration & Fitting Support</option>
                    <option value="Corporate & Diplomatic Wardrobe">Corporate & Diplomatic Wardrobe</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">City of Preference</label>
                <div className="flex flex-wrap gap-2">
                  {['Lahore Flagship', 'Karachi DHA', 'Islamabad F-6', 'Overseas / International'].map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setCity(c)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        city === c
                          ? 'bg-[#071530] text-white border-[#071530]'
                          : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Message & Event Date *</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Share details regarding your event date, preferred colors, fabric preferences, or sizing queries..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:outline-none focus:border-blue-900"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#071530] hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>Submit Inquiry to Atelier</span>
              </button>
            </form>
          )}
        </div>

        {/* Right 1 Column: Direct Contact Details & WhatsApp */}
        <div className="space-y-6">
          
          {/* WhatsApp Direct Card */}
          <div className="bg-emerald-900 text-white p-6 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-emerald-300 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 fill-emerald-300 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg">Instant VIP WhatsApp</h3>
              <p className="text-xs text-emerald-200 mt-1">
                Chat directly with our master stylist for urgent order updates or fabric photos.
              </p>
            </div>
            <a
              href={`https://wa.me/${storeSettings.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="block w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl text-center shadow transition-colors"
            >
              Start WhatsApp ({storeSettings.whatsapp})
            </a>
          </div>

          {/* Studio Contact Information */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-xs text-slate-600">
            <h3 className="font-display font-bold text-base text-[#071530] pb-2 border-b border-slate-100">
              Atelier Operating Details
            </h3>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-blue-900 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Direct Helpline</p>
                <p>{storeSettings.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-blue-900 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Official Correspondence</p>
                <p>{storeSettings.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-blue-900 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Private Salon Hours</p>
                <p>Monday – Saturday: 11:30 AM – 10:00 PM (PST)</p>
                <p>Sunday: By Prior Appointment Only</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-blue-900 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Lahore Head Atelier</p>
                <p>{storeSettings.addressLahore}</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
