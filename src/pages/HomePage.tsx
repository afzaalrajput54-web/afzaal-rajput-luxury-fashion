import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Scissors, 
  ShieldCheck, 
  Truck, 
  Star, 
  Crown, 
  CheckCircle2, 
  ChevronRight,
  ShoppingBag,
  Ruler,
  Layers,
  Sparkle
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const { 
    setCurrentPage, 
    setSelectedCategoryFilter, 
    products, 
    navigateToProduct, 
    formatPrice, 
    setIsSizeGuideOpen,
    heroBanners,
    categories: adminCategories
  } = useShop();

  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const [selectedFabricIndex, setSelectedFabricIndex] = useState(0);

  // Dynamic banners from Admin Panel (or default)
  const activeBanners = heroBanners && heroBanners.length > 0
    ? heroBanners.filter(b => b.active)
    : [];

  const heroMasterpieces = activeBanners.length > 0
    ? activeBanners.map(b => ({
        title: b.title,
        subtitle: b.subtitle,
        category: b.category,
        pricePKR: b.pricePKR,
        tag: b.tag,
        image: b.image,
        badge: b.badge,
        details: b.details
      }))
    : [
    {
      title: 'Midnight Velvet Prince Coat',
      subtitle: 'Imperial Italian Micro-Velvet with Hand-Carved Brass Monogram Crests',
      category: 'Prince Coat',
      pricePKR: 85000,
      tag: 'Walima & Evening Gala',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=90&w=1200',
      badge: 'Haute Velvet Edition',
      details: 'Hand-padded floating canvas • Pure silk lining • Hand-engraved crest buttons'
    },
    {
      title: 'The Royal Sovereign Sherwani',
      subtitle: 'Ivory Raw Mulberry Silk with Antique Dabka, Resham & Zardozi Needlework',
      category: 'Sherwani',
      pricePKR: 165000,
      tag: 'Barat Nuptials Groom',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=90&w=1200',
      badge: 'Heritage Heirloom',
      details: '280 hours master embroidery • Semi-precious stones • Bespoke custom tailoring'
    },
    {
      title: 'Egyptian 160s Giza Cotton Kurta',
      subtitle: 'Crisp White Long-Staple Cotton with Shadow Stitch & Mother-of-Pearl Buttons',
      category: 'Kurta Pajama',
      pricePKR: 28500,
      tag: 'Festive & Luxury Pret',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=90&w=1200',
      badge: 'Summer Sovereign',
      details: '100% Giza Egyptian Cotton • Hand-tailored collar • Includes matching churidar'
    },
    {
      title: 'Bespoke 3-Piece Tuxedo',
      subtitle: 'Super 150s Merino Wool with Hand-Stitched Silk Lapels & Hand-Cut Trousers',
      category: 'Bespoke Suits',
      pricePKR: 110000,
      tag: 'Black Tie & Reception',
      image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=90&w=1200',
      badge: 'Savile Row Standard',
      details: 'Full horsehair canvas • Horn buttons • Functional surgeon cuffs'
    }
  ];

  const fabricSwatches = [
    {
      name: 'Italian Micro-Velvet',
      origin: 'Como, Italy',
      weave: 'High-Density 650 GSM Silk Velvet',
      desc: 'Sumptuously dense velvet with a deep light-absorbing midnight lustre, crafted exclusively for imperial evening prince coats.',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600',
      specs: ['100% Silk Pile', 'Crush-Resistant', 'Natural Thermal Comfort']
    },
    {
      name: 'Pure Mulberry Raw Silk',
      origin: 'Varanasi & Lahore',
      weave: 'Hand-Spun 4-Ply Matka Silk',
      desc: 'Artisanal coarse-textured mulberry raw silk structured to support heavy bullion wire, dabka, and real zardozi embroidery without sagging.',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=600',
      specs: ['100% Natural Silk', 'Heirloom Longevity', 'Supports 5kg+ Embroidery']
    },
    {
      name: '160s Egyptian Giza Cotton',
      origin: 'Nile Delta, Egypt',
      weave: 'Ultra-Fine Two-Fold Sateen Weave',
      desc: 'The world\'s most revered extra-long-staple cotton fiber, celebrated for unparalleled silky softness, breathability, and crisp fall in the Pakistani climate.',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=600',
      specs: ['160/2 Thread Count', 'Featherweight Breathability', 'Silk-like Sheen']
    },
    {
      name: 'Grade-A Himalayan Pashmina',
      origin: 'Kashmir Valley',
      weave: 'Hand-Woven Diamond Twill Weave',
      desc: 'Hand-combed Changthangi mountain goat fleece spun by master weavers into cloud-soft doshalas finished with intricate sozni needlework.',
      image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=600',
      specs: ['Under 14 Micron Cashmere', 'Hand Sozni Borders', 'Generational Heirloom']
    }
  ];

  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const bestsellers = products.filter(p => p.isBestseller);

  const curatedCollections = (adminCategories && adminCategories.length > 0)
    ? adminCategories.map(cat => ({
        title: cat.name,
        subtitle: cat.description,
        filter: cat.name,
        image: cat.image,
        tag: cat.tag,
        count: `${cat.itemCount} Bespoke Pieces`
      }))
    : [
    {
      title: 'Embroidered Sherwanis',
      subtitle: 'Imperial Zardozi & Dabka on Pure Silk',
      filter: 'Sherwani',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
      tag: 'Barat & Groom Couture',
      count: '12 Exclusive Ensembles'
    },
    {
      title: 'Velvet Prince Coats',
      subtitle: 'Italian Micro-Velvet with Brass Monogram Crests',
      filter: 'Prince Coat',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
      tag: 'Walima & Evening Soiree',
      count: '8 Bespoke Cuts'
    },
    {
      title: 'Egyptian Cotton Kurtas',
      subtitle: '160s Giza Long-Staple Cotton with Shadow Stitch',
      filter: 'Kurta Pajama',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=800',
      tag: 'Festive & Luxury Pret',
      count: '16 Regal Silhouettes'
    },
    {
      title: 'Bespoke 3-Piece Suits',
      subtitle: 'Super 150s Merino Wool with Hand-Stitched Canvas',
      filter: 'Bespoke Suits',
      image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=800',
      tag: 'Black Tie & Reception',
      count: '10 Signature Fits'
    }
  ];

  const handleExploreCategory = (cat: string) => {
    setSelectedCategoryFilter(cat);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentPiece = heroMasterpieces[activeHeroTab];

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      
      {/* ========================================================================= */}
      {/* 1. ARTISTIC FLAIR LUXURY EDITORIAL HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#00234E] via-[#06295C] to-[#001736] text-white py-12 lg:py-16 border-b border-white/10">
        
        {/* Ambient atmospheric glows */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none animate-glow" />
        <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Hero Top Selector Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-8">
            <span className="text-[10px] font-bold text-amber-300 uppercase tracking-[0.3em] flex items-center gap-1.5 mr-2">
              <Crown className="w-3.5 h-3.5" />
              HAUTE COUTURE LOOKBOOK:
            </span>
            {heroMasterpieces.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveHeroTab(idx)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeHeroTab === idx
                    ? 'bg-white text-[#00234E] font-bold shadow-lg scale-105'
                    : 'bg-white/10 hover:bg-white/20 text-white/80 border border-white/20'
                }`}
              >
                {item.category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Hero Narrative */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-[10px] font-bold tracking-[0.25em] uppercase">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>AFZAAL RAJPUT • 2026 EDITORIAL</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold serif leading-[1.1] tracking-tight text-white">
                Sartorial Majesty & Imperial Craftsmanship.
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed">
                Generational master cutters in Old Lahore breathing life into hand-woven silk, Italian micro-velvet, and antique zardozi heirlooms.
              </p>

              {/* Dynamic Feature Card for Current Active Look */}
              <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl text-left max-w-xl mx-auto lg:mx-0">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-amber-300">
                    {currentPiece.tag}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-bold">
                    {currentPiece.badge}
                  </span>
                </div>
                <h3 className="serif text-xl sm:text-2xl font-bold text-white mb-1">
                  {currentPiece.title}
                </h3>
                <p className="text-xs text-white/70 mb-3">
                  {currentPiece.details}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/15">
                  <div>
                    <span className="text-[10px] uppercase text-white/50 block tracking-wider">Atelier Value</span>
                    <span className="text-lg sm:text-xl font-bold text-white">
                      {formatPrice(currentPiece.pricePKR)}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategoryFilter(currentPiece.category);
                      setCurrentPage('shop');
                    }}
                    className="px-4 py-2 rounded-full bg-white text-[#00234E] hover:bg-gray-100 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md active:scale-95"
                  >
                    <span>View Piece</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center lg:justify-start">
                <button
                  id="hero-explore-collection-btn"
                  onClick={() => {
                    setSelectedCategoryFilter(null);
                    setCurrentPage('shop');
                  }}
                  className="bg-white text-[#00234E] hover:bg-gray-100 px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Explore All Collections</span>
                </button>
                
                <button
                  id="hero-book-fitting-btn"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Ruler className="w-4 h-4 text-amber-300" />
                  <span>Bespoke Sizing & Guide</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15 text-center sm:text-left">
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">TCS Express</p>
                  <p className="text-[11px] text-white/60">2-4 Days Across Pakistan</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Master Fit</p>
                  <p className="text-[11px] text-white/60">Complimentary Alterations</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Easy COD</p>
                  <p className="text-[11px] text-white/60">EasyPaisa & JazzCash</p>
                </div>
              </div>

            </div>

            {/* Right Hero Visual Showcase */}
            <div className="lg:col-span-6 relative flex justify-center items-center">
              
              {/* Outer Framed Visual Card */}
              <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 group">
                <img
                  src={currentPiece.image}
                  alt={currentPiece.title}
                  className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
                />
                
                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#00234E] via-transparent to-transparent opacity-80" />

                {/* Floating Glassmorphic Atelier Badge */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#00234E] text-[10px] font-bold uppercase tracking-wider shadow-md">
                    {currentPiece.category}
                  </span>
                  <div className="flex items-center gap-1 bg-[#00234E]/90 backdrop-blur-md text-amber-300 px-3 py-1 rounded-full border border-white/20 text-[10px] font-bold">
                    <Star className="w-3 h-3 fill-amber-300" />
                    <span>5.0 Master Rated</span>
                  </div>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 inset-x-6 text-white space-y-1 bg-[#00234E]/80 backdrop-blur-xl p-4 rounded-2xl border border-white/20">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-amber-300 font-bold block">
                    {currentPiece.tag}
                  </span>
                  <h4 className="serif text-lg font-bold text-white truncate">
                    {currentPiece.title}
                  </h4>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-sm font-bold text-white">
                      {formatPrice(currentPiece.pricePKR)}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedCategoryFilter(currentPiece.category);
                        setCurrentPage('shop');
                      }}
                      className="text-xs font-bold text-amber-300 hover:text-white uppercase tracking-wider flex items-center gap-1 transition-colors"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INTERACTIVE HAUTE COUTURE FABRIC SWATCH ATELIER */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-bold text-[#00234E] uppercase tracking-[0.28em] px-3.5 py-1 rounded-full bg-white border border-gray-200 shadow-xs inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-500" />
              PURE NATURAL FIBERS
            </span>
            <h2 className="serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00234E]">
              The Afzaal Rajput Fabric Archive
            </h2>
            <p className="text-xs sm:text-sm text-[#00234E]/70 font-sans">
              Discover the foundational royal textiles that define our bespoke heirlooms, meticulously sourced from Como, the Nile Delta, and Old Lahore.
            </p>
          </div>

          {/* Interactive Fabric Tabs & Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Fabric Buttons */}
            <div className="lg:col-span-5 space-y-3">
              {fabricSwatches.map((fabric, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedFabricIndex(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                    selectedFabricIndex === idx
                      ? 'bg-[#00234E] text-white border-[#00234E] shadow-xl scale-[1.02]'
                      : 'bg-white text-[#00234E] border-gray-200 hover:border-[#00234E]/50 hover:bg-gray-50/50'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm sm:text-base serif">{fabric.name}</h4>
                      {selectedFabricIndex === idx && (
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      )}
                    </div>
                    <p className={`text-xs ${selectedFabricIndex === idx ? 'text-amber-200' : 'text-gray-500'}`}>
                      {fabric.origin} • {fabric.weave}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${selectedFabricIndex === idx ? 'text-amber-300 translate-x-1' : 'text-gray-400'}`} />
                </button>
              ))}
            </div>

            {/* Right Selected Fabric Details Card */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                
                <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-gray-200 relative group">
                  <img
                    src={fabricSwatches[selectedFabricIndex].image}
                    alt={fabricSwatches[selectedFabricIndex].name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00234E]/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                      Zoom Texture
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-600">
                      Provenance & Weave
                    </span>
                    <h3 className="serif text-xl sm:text-2xl font-bold text-[#00234E]">
                      {fabricSwatches[selectedFabricIndex].name}
                    </h3>
                    <p className="text-xs font-semibold text-[#00234E]/60">
                      Origin: {fabricSwatches[selectedFabricIndex].origin}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#00234E]/80 leading-relaxed font-sans">
                    {fabricSwatches[selectedFabricIndex].desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#00234E]/60">Key Specifications:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {fabricSwatches[selectedFabricIndex].specs.map((spec, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-gray-100 text-[#00234E] text-[11px] font-bold border border-gray-200">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedCategoryFilter(null);
                      setCurrentPage('shop');
                    }}
                    className="w-full mt-2 py-3 rounded-full bg-[#00234E] text-white hover:bg-[#08346E] font-bold text-xs uppercase tracking-wider transition-all shadow flex items-center justify-center gap-2"
                  >
                    <span>Browse Ensembles In This Fabric</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CURATED HAUTE COUTURE CATEGORIES */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-[11px] font-bold text-[#00234E] uppercase tracking-[0.28em] px-3.5 py-1 rounded-full bg-gray-100 border border-gray-200 shadow-xs inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            CURATED CATALOGUE
          </span>
          <h2 className="serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00234E]">
            The Bespoke Collections
          </h2>
          <p className="text-xs sm:text-sm text-[#00234E]/70">
            Tailored precision meeting centuries of authentic Lahore needlework and artisanal luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {curatedCollections.map((col, idx) => (
            <div
              key={idx}
              onClick={() => handleExploreCategory(col.filter)}
              className="group relative overflow-hidden aspect-[3/4] rounded-2xl bg-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-200/80 hover:border-[#00234E] transform hover:-translate-y-1.5"
            >
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00234E] via-[#00234E]/40 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                <span className="bg-white/90 backdrop-blur-md text-[#00234E] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md border border-white/40">
                  {col.tag}
                </span>
                <span className="text-[10px] text-white/80 font-semibold bg-[#00234E]/60 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                  {col.count}
                </span>
              </div>

              <div className="absolute bottom-5 inset-x-5 text-white space-y-1.5">
                <h3 className="serif text-xl font-bold text-white group-hover:text-amber-200 transition-colors">
                  {col.title}
                </h3>
                <p className="text-xs text-white/75 line-clamp-1">
                  {col.subtitle}
                </p>
                <div className="pt-2 flex items-center text-xs font-bold text-amber-300 group-hover:translate-x-1.5 transition-transform">
                  <span>Explore Atelier Collection</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FEATURED MASTERPIECES SHOWCASE */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-[#00234E] uppercase tracking-[0.28em] px-3.5 py-1 rounded-full bg-gray-100 border border-gray-200 shadow-xs inline-flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5 text-amber-500" />
              HEIRLOOM HIGHLIGHTS
            </span>
            <h2 className="serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00234E]">
              Signature Royal Ensembles
            </h2>
          </div>
          <button
            onClick={() => {
              setSelectedCategoryFilter(null);
              setCurrentPage('shop');
            }}
            className="px-6 py-3 rounded-full border border-[#00234E] text-[#00234E] hover:bg-[#00234E] hover:text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all group self-start md:self-auto shadow-xs"
          >
            <span>View Complete Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ATELIER HERITAGE & CRAFTSMANSHIP SPOTLIGHT */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-br from-[#00234E] via-[#072F67] to-[#001736] text-white py-20 relative overflow-hidden">
        
        {/* Ambient Blur */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Story */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-[10px] font-bold tracking-[0.2em] uppercase">
                <Scissors className="w-3.5 h-3.5" />
                <span>THE ATELIER TRADITION</span>
              </div>

              <h2 className="serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Where Centuries of Lahore Craftsmanship Meet Sartorial Perfection
              </h2>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                At Afzaal Rajput, every garment is treated as a bespoke heirloom. Generational master artisans in old Lahore hand-sew each bullion wire, dabka node, and brass monogram button onto hand-padded floating canvases.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider mb-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Pure Natural Fibers</span>
                  </div>
                  <p className="text-[11px] text-white/70">Grade-A Himalayan Pashmina, Mulberry Raw Silk, and 160s Egyptian Giza Cotton.</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md border border-white/15 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider mb-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Millimeter Sizing</span>
                  </div>
                  <p className="text-[11px] text-white/70">Complimentary custom bespoke sizing with virtual video consultations and Lahore studio fittings.</p>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => setCurrentPage('about')}
                  className="px-8 py-3.5 rounded-full bg-white text-[#00234E] hover:bg-gray-100 font-bold text-xs uppercase tracking-widest transition-all shadow-xl active:scale-95"
                >
                  Discover The Story
                </button>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md font-bold text-xs uppercase tracking-widest transition-all active:scale-95"
                >
                  Visit Flagship Ateliers
                </button>
              </div>
            </div>

            {/* Right Visual Collage */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800"
                    alt="Embroidered Detail"
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800"
                    alt="Velvet Tailoring"
                    className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=800"
                    alt="Kurta Threadwork"
                    className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="border border-white/20 bg-white/10 backdrop-blur-xl p-6 rounded-2xl flex flex-col justify-center text-white shadow-xl">
                  <Crown className="w-8 h-8 mb-2 text-amber-300" />
                  <h4 className="serif font-bold text-lg leading-tight">Master Guarantee</h4>
                  <p className="text-xs opacity-80 mt-1">Lifetime complimentary alterations across Lahore, Karachi & Islamabad salons.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. ROYAL BESTSELLERS GRID */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="text-[11px] font-bold text-[#00234E] uppercase tracking-[0.28em] px-3.5 py-1 rounded-full bg-gray-100 border border-gray-200 shadow-xs inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            PATRON FAVORITES
          </span>
          <h2 className="serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00234E]">
            Royal Bestsellers
          </h2>
          <p className="text-xs sm:text-sm text-[#00234E]/70 font-sans">
            Celebrated by grooms, dignitaries, and connoisseurs across Pakistan and overseas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. PAKISTANI VIP CHECKOUT & PAYMENT FEATURES BANNER */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-gray-50 via-blue-50/40 to-gray-50 p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            <div className="lg:col-span-2 space-y-4">
              <span className="text-[11px] font-bold text-[#00234E] uppercase tracking-[0.25em] px-3 py-1 rounded-full bg-white border border-gray-200 shadow-xs">
                Pakistani E-Commerce & Checkout Suite
              </span>
              <h3 className="serif text-2xl sm:text-3xl font-bold text-[#00234E]">
                Shop in PKR with Cash on Delivery, EasyPaisa & JazzCash
              </h3>
              <p className="text-xs sm:text-sm text-[#00234E]/80 leading-relaxed font-sans">
                Enjoy transparent pricing in Pakistani Rupees (PKR), zero hidden transaction fees, instant EasyPaisa and JazzCash digital wallet confirmation, and reliable Cash on Delivery (COD) to your doorstep via TCS Express.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  'Cash on Delivery (COD)', 
                  'EasyPaisa Mobile Wallet', 
                  'JazzCash Wallet', 
                  'Direct Bank IBFT Transfer', 
                  'Visa & Mastercard 3D Secure'
                ].map((method, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-bold text-[#00234E] shadow-xs">
                    {method}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#00234E] text-white p-7 rounded-3xl border border-white/20 shadow-xl space-y-4">
              <h4 className="serif text-lg font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span>Bespoke Styling Concierge</span>
              </h4>
              <p className="text-xs text-white/80 leading-relaxed font-sans">
                Our master stylists in Lahore are available on WhatsApp for virtual fittings, fabric swatches, and trousseau curation.
              </p>
              <button
                onClick={() => setCurrentPage('contact')}
                className="w-full py-3.5 rounded-full bg-white text-[#00234E] hover:bg-gray-100 font-bold text-xs uppercase tracking-widest transition-all shadow-md active:scale-95"
              >
                Contact Concierge Desk
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. PATRON REVIEWS & VOICES OF DISTINCTION */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-bold text-[#00234E] uppercase tracking-[0.28em] px-3.5 py-1 rounded-full bg-gray-100 border border-gray-200 shadow-xs inline-flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            PATRON TESTIMONIALS
          </span>
          <h2 className="serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00234E]">
            Voices of Distinction
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Hamza Tariq',
              city: 'Lahore (DHA Phase 6)',
              event: 'Barat Nuptials',
              review: 'The Royal Sovereign Sherwani was the centerpiece of my wedding. The antique zardozi caught every light on the stage, and the fit was millimeter perfect without a single alteration needed.'
            },
            {
              name: 'Barrister Shahrukh Khan',
              city: 'Islamabad (F-7)',
              event: 'Walima Gala',
              review: 'As someone who has worn bespoke suits in London and Milan, Afzaal Rajput’s Prussian Blue Velvet Prince Coat exceeded all expectations. Sublime shoulder structure.'
            },
            {
              name: 'Bilal Farooq',
              city: 'Karachi (Clifton)',
              event: 'Eid & Festive Gala',
              review: 'The Egyptian Giza cotton kurta sets are unmatched for Karachi climate. Featherweight, breathable, and finished with luxurious mother-of-pearl buttons.'
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200/80 hover:border-[#00234E] hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#00234E] leading-relaxed italic font-serif-lux">
                  "{item.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-[#00234E]">{item.name}</h4>
                  <p className="text-[11px] opacity-60 text-[#00234E]">{item.city}</p>
                </div>
                <span className="border border-gray-200 text-[#00234E] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gray-50">
                  {item.event}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
