import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  Scissors, 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Send,
  Sparkles,
  ArrowRight,
  Lock
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PageType } from '../types';

export const Footer: React.FC = () => {
  const { setCurrentPage, setSelectedCategoryFilter, showToast, storeSettings } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNav = (page: PageType, catFilter?: string) => {
    if (catFilter !== undefined) {
      setSelectedCategoryFilter(catFilter);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address', 'warning');
      return;
    }
    showToast('Subscribed! Use code ARVIP10 at checkout for 10% off', 'success');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-gradient-to-b from-[#00234E] via-[#06295B] to-[#001736] text-white/80 pt-16 pb-12 border-t border-white/10 font-sans relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />
      
      {/* Brand Value Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 border-b border-white/15 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-inner">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white serif font-bold text-sm tracking-wider uppercase mb-1">Master Bespoke Tailoring</h4>
              <p className="text-xs text-white/70 leading-relaxed">Hand-cut floating canvases, zardozi needlework, and custom millimeter fit by generational artisans.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-inner">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white serif font-bold text-sm tracking-wider uppercase mb-1">Express Pakistan & Global Delivery</h4>
              <p className="text-xs text-white/70 leading-relaxed">2-4 days tracked delivery across Pakistan via TCS Express. 5-7 days worldwide via DHL.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-inner">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white serif font-bold text-sm tracking-wider uppercase mb-1">Pakistani Payment Channels</h4>
              <p className="text-xs text-white/70 leading-relaxed">Cash on Delivery (COD), EasyPaisa, JazzCash, IBFT Bank Transfer & Card payments.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center flex-shrink-0 shadow-inner">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white serif font-bold text-sm tracking-wider uppercase mb-1">100% Pure Luxury Guarantee</h4>
              <p className="text-xs text-white/70 leading-relaxed">Pure Raw Silks, Egyptian Giza Cotton, and Italian Micro-Velvet with lifetime alteration care.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-white/80 bg-white/10 backdrop-blur-md text-white flex items-center justify-center serif font-bold text-sm shadow-md">
                AR
              </div>
              <div>
                <span className="serif text-xl font-bold tracking-[0.16em] text-white">
                  AFZAAL RAJPUT
                </span>
                <p className="text-[10px] tracking-[0.28em] text-amber-300 uppercase font-semibold">HAUTE COUTURE & BESPOKE</p>
              </div>
            </div>

            <p className="text-xs text-white/75 leading-relaxed pr-6">
              Afzaal Rajput embodies the pinnacle of Pakistani regal menswear and bespoke haute couture. Combining centuries-old Mughal craftsmanship with contemporary sartorial precision, every garment is an heirloom crafted for life’s most celebrated milestones.
            </p>

            {/* Newsletter Input with Rounded Pill */}
            <div className="pt-2">
              <p className="text-xs font-bold text-white uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Join The Privileged Aristocrat Circle
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-1 max-w-md focus-within:border-white transition-all">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="w-full bg-transparent px-4 py-2 text-xs text-white placeholder-white/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-white text-[#00234E] hover:bg-gray-100 font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md flex-shrink-0 active:scale-95"
                >
                  <span>Join</span>
                  <Send className="w-3 h-3" />
                </button>
              </form>
              <p className="text-[10px] text-white/60 mt-2 pl-2">Receive private previews and enjoy 10% off your initial order with code <span className="text-amber-300 font-bold">ARVIP10</span>.</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs serif font-bold text-white uppercase tracking-widest mb-4">Couture Collections</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('shop', 'Sherwani')} className="hover:text-amber-300 transition-colors">
                  Bespoke Sherwanis
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop', 'Prince Coat')} className="hover:text-amber-300 transition-colors">
                  Velvet Prince Coats
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop', 'Kurta Pajama')} className="hover:text-amber-300 transition-colors">
                  Egyptian Cotton Kurtas
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop', 'Bespoke Suits')} className="hover:text-amber-300 transition-colors">
                  3-Piece Tuxedos & Suits
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop', 'Luxury Shawls')} className="hover:text-amber-300 transition-colors">
                  Pure Pashmina Doshalas
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop', 'Footwear & Accessories')} className="hover:text-amber-300 transition-colors">
                  Handmade Velvet Khussas
                </button>
              </li>
            </ul>
          </div>

          {/* Client Concierge & Support */}
          <div>
            <h4 className="text-xs serif font-bold text-white uppercase tracking-widest mb-4">Client Care</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('tracking')} className="hover:text-amber-300 transition-colors">
                  Track Consignment
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('faq')} className="hover:text-amber-300 transition-colors">
                  Custom Sizing & FAQ
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-amber-300 transition-colors">
                  Book Atelier Appointment
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-amber-300 transition-colors">
                  The Heritage Story
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('privacy')} className="hover:text-amber-300 transition-colors">
                  Privacy & Security
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('dashboard')} className="hover:text-amber-300 transition-colors">
                  Client Dashboard
                </button>
              </li>
              <li className="pt-2 border-t border-white/10">
                <button 
                  onClick={() => handleNav('admin')} 
                  className="text-amber-300/80 hover:text-amber-300 transition-colors flex items-center gap-1.5 font-bold"
                >
                  <Lock className="w-3 h-3" />
                  <span>Master Atelier Admin</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Flagship Ateliers */}
          <div>
            <h4 className="text-xs serif font-bold text-white uppercase tracking-widest mb-4">Flagship Ateliers</h4>
            <div className="space-y-3 text-xs text-white/80">
              <div>
                <p className="font-semibold text-amber-300">Lahore Haute Atelier</p>
                <p className="text-[11px] text-white/60">{storeSettings.addressLahore}</p>
              </div>
              <div>
                <p className="font-semibold text-amber-300">Karachi Bridal Lounge</p>
                <p className="text-[11px] text-white/60">{storeSettings.addressKarachi}</p>
              </div>
              <div>
                <p className="font-semibold text-amber-300">Islamabad Salon</p>
                <p className="text-[11px] text-white/60">{storeSettings.addressIslamabad}</p>
              </div>
              <div className="pt-2 flex items-center gap-3">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/20 hover:border-white hover:bg-white hover:text-[#00234E] flex items-center justify-center transition-all text-white">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full border border-white/20 hover:border-white hover:bg-white hover:text-[#00234E] flex items-center justify-center transition-all text-white">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href={`tel:${storeSettings.phone.replace(/[^0-9+]/g, '')}`} className="w-8 h-8 rounded-full border border-white/20 hover:border-white hover:bg-white hover:text-[#00234E] flex items-center justify-center transition-all text-white">
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Pakistani Payment Methods Banner & Legal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/15 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-white/60 font-semibold uppercase tracking-wider mr-2">Payment Channels:</span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold text-amber-300">
              Cash on Delivery (COD)
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold text-emerald-300">
              EasyPaisa
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold text-red-300">
              JazzCash
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white">
              Visa / Mastercard
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white">
              Bank Transfer (IBFT)
            </span>
          </div>

          <div className="text-center md:text-right text-[11px] text-white/60">
            <p>© {new Date().getFullYear()} Afzaal Rajput Atelier. All Rights Reserved.</p>
            <p className="text-[10px] text-white/40 mt-0.5">Artistic Flair Theme • Haute Couture & Bespoke Menswear</p>
          </div>

        </div>
      </div>
    </footer>
  );
};

