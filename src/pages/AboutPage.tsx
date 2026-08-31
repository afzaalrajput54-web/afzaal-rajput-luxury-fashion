import React from 'react';
import { 
  Sparkles, 
  Scissors, 
  Award, 
  Crown, 
  ShieldCheck, 
  MapPin, 
  Heart,
  ArrowRight
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AboutPage: React.FC = () => {
  const { setCurrentPage } = useShop();

  return (
    <div className="space-y-16 py-10">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071530] text-white rounded-3xl p-8 sm:p-14 border border-blue-900 shadow-2xl relative overflow-hidden text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-900/80 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>ESTABLISHED IN LAHORE • HERITAGE ATELIER</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-tight">
            The Regal Architecture of Modern Pakistani Haute Couture
          </h1>

          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            At Afzaal Rajput, we sculpt menswear that bridges three centuries of subcontinental royal sartorial tradition with razor-sharp contemporary bespoke tailoring.
          </p>
        </div>
      </section>

      {/* Founder's Philosophy & Heritage Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded">
              Artisan Lineage
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071530] leading-tight">
              Honoring the Masters of Zardozi, Raw Silk & Velvet Drape
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Founded on the belief that a man's attire should command respect without uttering a syllable, <strong>Afzaal Rajput</strong> represents the pinnacle of luxury menswear in Pakistan. Each silhouette is born in our private Lahore atelier, where master pattern cutters calculate proportions to the millimeter.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              From our signature midnight-blue velvet Prince Coats embroidered with genuine metallic dabka threads, to 400-thread count Egyptian cotton kurtas woven for discerning statesmen, our creations are heirloom pieces crafted to be passed down through generations.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <p className="font-display text-2xl font-bold text-blue-900">40+ Hours</p>
                <p className="text-xs text-slate-500 mt-0.5">Hand Zardozi on Each Sherwani</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <p className="font-display text-2xl font-bold text-blue-900">10,000+</p>
                <p className="text-xs text-slate-500 mt-0.5">Bespoke Grooms & Patrons Dressed</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80"
                alt="Master Tailoring Atelier"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#071530] text-white p-6 rounded-2xl shadow-xl border border-blue-800 max-w-xs hidden sm:block">
              <Sparkles className="w-5 h-5 text-amber-300 mb-2" />
              <p className="font-display font-bold text-sm text-amber-300">Generational Craft</p>
              <p className="text-xs text-slate-300 mt-1">Preserving indigenous Pakistani weaving & embroidery arts.</p>
            </div>
          </div>

        </div>
      </section>

      {/* The 4 Pillars of Excellence */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-blue-900 uppercase tracking-widest">
              Uncompromising Standards
            </span>
            <h2 className="font-display text-3xl font-bold text-[#071530]">
              The Afzaal Rajput Code of Craft
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <Scissors className="w-6 h-6 text-blue-900" />
              <h3 className="font-display font-bold text-base text-slate-900">Millimeter Bespoke Cut</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We reject standard off-the-rack templates. Every bespoke client receives a custom chest, shoulder, and torso blueprint tailored to their posture.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <Award className="w-6 h-6 text-amber-600" />
              <h3 className="font-display font-bold text-base text-slate-900">Certified Pure Yarns</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Raw silks from Punjab, authentic Kashmiri pashmina wool, and long-staple Giza cotton imported directly with zero synthetic blends.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <Crown className="w-6 h-6 text-blue-900" />
              <h3 className="font-display font-bold text-base text-slate-900">Hand-Cast Crest Buttons</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our jackets and sherwanis feature custom die-cast brass buttons plated in 24k antique gold with the Afzaal Rajput heraldic emblem.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <h3 className="font-display font-bold text-base text-slate-900">Lifetime Alteration</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your body may evolve, but your couture stays timeless. We offer complimentary fitting adjustments at any of our flagship salons.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Flagship Boutiques in Pakistan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded">
            Private Salons
          </span>
          <h2 className="font-display text-3xl font-bold text-[#071530]">
            Experience Our Boutiques in Pakistan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <MapPin className="w-5 h-5 text-blue-900" />
            <h3 className="font-bold text-base text-slate-900">Lahore Flagship Atelier</h3>
            <p className="text-xs text-slate-600">Plot 14-C, Main MM Alam Road, Gulberg III, Lahore</p>
            <p className="text-xs font-bold text-blue-900 pt-2">+92 300 8492019</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <MapPin className="w-5 h-5 text-blue-900" />
            <h3 className="font-bold text-base text-slate-900">Karachi Salon Privé</h3>
            <p className="text-xs text-slate-600">Main 26th Street, Phase V, DHA, Karachi</p>
            <p className="text-xs font-bold text-blue-900 pt-2">+92 321 4455667</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <MapPin className="w-5 h-5 text-blue-900" />
            <h3 className="font-bold text-base text-slate-900">Islamabad Diplomatic Suite</h3>
            <p className="text-xs text-slate-600">Beverly Centre, Blue Area, F-6/1, Islamabad</p>
            <p className="text-xs font-bold text-blue-900 pt-2">+92 301 9988776</p>
          </div>
        </div>
      </section>

    </div>
  );
};
