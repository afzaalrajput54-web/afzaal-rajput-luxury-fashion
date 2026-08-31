import React, { useState } from 'react';
import { 
  Star, 
  Heart, 
  ShoppingBag, 
  Ruler, 
  Truck, 
  ShieldCheck, 
  Scissors, 
  MessageCircle, 
  Sparkles, 
  ChevronRight, 
  Plus, 
  Minus,
  CheckCircle2,
  Check,
  Share2,
  Info,
  Calendar
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Measurements, Review } from '../types';
import { INITIAL_REVIEWS } from '../data/mockData';

export const ProductDetailsPage: React.FC = () => {
  const { 
    activeProduct, 
    products, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    formatPrice, 
    setIsSizeGuideOpen, 
    setCurrentPage,
    showToast,
    user
  } = useShop();

  if (!activeProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold font-display">Garment Not Found</h2>
        <button onClick={() => setCurrentPage('shop')} className="mt-4 px-6 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg">
          Return to Shop
        </button>
      </div>
    );
  }

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(activeProduct.availableSizes[0]);
  const [selectedColor, setSelectedColor] = useState(activeProduct.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'craftsmanship' | 'tailoring' | 'shipping' | 'care'>('craftsmanship');
  const [isBespokeFormOpen, setIsBespokeFormOpen] = useState(false);

  // Custom Bespoke measurements state
  const [customMeasurements, setCustomMeasurements] = useState<Measurements>(() => {
    return user?.measurements || {
      collar: 16,
      chest: 40,
      waist: 34,
      hip: 40,
      shoulder: 18,
      sleeveLength: 25,
      kurtaLength: 42,
      trouserLength: 40,
      fitPreference: 'Tailored Classic',
      customNotes: ''
    };
  });

  // Reviews state
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState(user?.name || '');
  const [newReviewCity, setNewReviewCity] = useState('Lahore');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  const isFavorited = isInWishlist(activeProduct.id);
  const relatedProducts = products.filter(p => p.id !== activeProduct.id && p.category === activeProduct.category).slice(0, 4);
  const fallbackRelated = relatedProducts.length > 0 ? relatedProducts : products.filter(p => p.id !== activeProduct.id).slice(0, 4);

  const handleAddToCart = () => {
    const measurementsToAttach = (selectedSize === 'Custom Bespoke' || isBespokeFormOpen) ? customMeasurements : undefined;
    addToCart(activeProduct, selectedSize, selectedColor, quantity, measurementsToAttach);
  };

  const handleBuyNow = () => {
    const measurementsToAttach = (selectedSize === 'Custom Bespoke' || isBespokeFormOpen) ? customMeasurements : undefined;
    addToCart(activeProduct, selectedSize, selectedColor, quantity, measurementsToAttach);
    setCurrentPage('checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) {
      showToast('Please fill all review fields', 'warning');
      return;
    }
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId: activeProduct.id,
      author: newReviewAuthor,
      city: newReviewCity,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      comment: newReviewComment,
      sizePurchased: selectedSize,
      verifiedPurchase: true
    };
    setReviews([newRev, ...reviews]);
    setNewReviewComment('');
    setIsReviewFormOpen(false);
    showToast('Thank you! Your verified patron review has been published.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button onClick={() => setCurrentPage('home')} className="hover:text-blue-900">Home</button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => setCurrentPage('shop')} className="hover:text-blue-900">Shop</button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => setCurrentPage('shop')} className="hover:text-blue-900">{activeProduct.category}</button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-bold truncate max-w-xs">{activeProduct.title}</span>
      </nav>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        
        {/* Left Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-md">
            <img
              src={activeProduct.images[selectedImage] || activeProduct.images[0]}
              alt={activeProduct.title}
              className="w-full h-full object-cover object-center"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              {activeProduct.isBestseller && (
                <span className="bg-[#071530] text-amber-300 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded shadow-md border border-amber-400/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  ROYAL SIGNATURE
                </span>
              )}
              {activeProduct.originalPricePKR && (
                <span className="bg-red-700 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded shadow">
                  SAVE {Math.round(((activeProduct.originalPricePKR - activeProduct.pricePKR) / activeProduct.originalPricePKR) * 100)}%
                </span>
              )}
            </div>

            {/* Wishlist button */}
            <button
              onClick={() => toggleWishlist(activeProduct.id)}
              className={`absolute top-4 right-4 p-3 rounded-full shadow-lg transition-all ${
                isFavorited ? 'bg-red-50 text-red-600 scale-110' : 'bg-white/90 text-slate-700 hover:text-red-600'
              }`}
              title="Save to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-600 text-red-600' : ''}`} />
            </button>
          </div>

          {/* Thumbnail list */}
          {activeProduct.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {activeProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === idx ? 'border-blue-900 shadow-md scale-105' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info & Actions */}
        <div className="space-y-6">
          
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-md">
                {activeProduct.collection} Collection
              </span>
              <span className="text-xs text-slate-400 font-mono">SKU: {activeProduct.sku}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#071530] leading-tight">
              {activeProduct.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              {activeProduct.tagline}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">{activeProduct.rating} / 5.0</span>
              <span className="text-xs text-slate-400">({activeProduct.reviewCount} Verified Patron Reviews)</span>
            </div>
          </div>

          {/* Pricing in PKR */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-baseline justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold font-display text-[#071530]">
                {formatPrice(activeProduct.pricePKR)}
              </span>
              {activeProduct.originalPricePKR && (
                <span className="text-base text-slate-400 line-through">
                  {formatPrice(activeProduct.originalPricePKR)}
                </span>
              )}
            </div>
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
              In Stock & Ready for Tailoring
            </span>
          </div>

          {/* Color Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Selected Hue: <span className="text-blue-900 font-bold">{selectedColor}</span>
            </label>
            <div className="flex items-center gap-3">
              {activeProduct.colors.map((c, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColor(c.name)}
                  className={`group flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                    selectedColor === c.name ? 'border-blue-900 bg-blue-50/50 shadow-xs' : 'border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full border border-slate-300 shadow-xs" style={{ backgroundColor: c.hex }} />
                  <span className="text-xs font-medium text-slate-800">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sizing Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Select Sizing
              </label>
              <button
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-xs text-blue-900 hover:text-blue-950 font-bold flex items-center gap-1 underline"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Pakistani Size Chart</span>
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {activeProduct.availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                    if (size === 'Custom Bespoke') {
                      setIsBespokeFormOpen(true);
                    }
                  }}
                  className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-all text-center ${
                    selectedSize === size
                      ? 'bg-[#071530] text-white border-[#071530] shadow-md'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-blue-900'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Bespoke Tailoring Measurements Accordion / Form */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scissors className="w-4 h-4 text-amber-800" />
                <span className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                  Custom Bespoke Tailoring
                </span>
              </div>
              <button
                onClick={() => setIsBespokeFormOpen(!isBespokeFormOpen)}
                className="text-xs text-amber-900 hover:text-amber-950 font-bold underline"
              >
                {isBespokeFormOpen ? 'Hide Measurements' : 'Enter My Exact Sizing'}
              </button>
            </div>

            <p className="text-[11px] text-amber-800 leading-relaxed">
              No extra charge for made-to-measure tailoring. Our master tailors will verify all dimensions before cutting the fabric.
            </p>

            {isBespokeFormOpen && (
              <div className="pt-3 border-t border-amber-200 space-y-4 animate-fadeIn">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Chest (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={customMeasurements.chest || ''}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, chest: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-amber-300 rounded-md text-xs"
                      placeholder="e.g. 40"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Collar (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={customMeasurements.collar || ''}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, collar: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-amber-300 rounded-md text-xs"
                      placeholder="e.g. 16.5"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Shoulder (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={customMeasurements.shoulder || ''}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, shoulder: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-amber-300 rounded-md text-xs"
                      placeholder="e.g. 18.5"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Sleeve Length</label>
                    <input
                      type="number"
                      step="0.5"
                      value={customMeasurements.sleeveLength || ''}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, sleeveLength: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-amber-300 rounded-md text-xs"
                      placeholder="e.g. 25.5"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Kurta/Coat Length</label>
                    <input
                      type="number"
                      step="0.5"
                      value={customMeasurements.kurtaLength || ''}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, kurtaLength: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-amber-300 rounded-md text-xs"
                      placeholder="e.g. 42"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Waist (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={customMeasurements.waist || ''}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, waist: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-amber-300 rounded-md text-xs"
                      placeholder="e.g. 34"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 text-xs block mb-1">Fit Preference</label>
                  <div className="flex gap-2">
                    {['Slim Fit', 'Tailored Classic', 'Royal Relaxed'].map((fit) => (
                      <button
                        key={fit}
                        type="button"
                        onClick={() => setCustomMeasurements({ ...customMeasurements, fitPreference: fit as any })}
                        className={`px-3 py-1.5 text-xs rounded-lg border ${
                          customMeasurements.fitPreference === fit
                            ? 'bg-amber-900 text-white border-amber-900 font-bold'
                            : 'bg-white text-slate-700 border-amber-300'
                        }`}
                      >
                        {fit}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 text-xs block mb-1">Special Tailoring Notes / Event Date</label>
                  <input
                    type="text"
                    value={customMeasurements.customNotes || ''}
                    onChange={(e) => setCustomMeasurements({ ...customMeasurements, customNotes: e.target.value })}
                    placeholder="e.g. Need high stiffened collar for Barat on Oct 15th"
                    className="w-full p-2 bg-white border border-amber-300 rounded-md text-xs"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Quantity & CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              {/* Quantity Counter */}
              <div className="flex items-center border border-slate-300 rounded-lg bg-white px-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-slate-600 hover:text-blue-900"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-slate-600 hover:text-blue-900"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Bag Button */}
              <button
                id="add-to-bag-btn"
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-[#071530] hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>Add To Bag</span>
              </button>

              {/* Buy Now Button */}
              <button
                id="buy-now-btn"
                onClick={handleBuyNow}
                className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all"
              >
                Instant Checkout
              </button>
            </div>

            {/* WhatsApp Concierge Consultation */}
            <a
              href="https://wa.me/923008492019"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 border border-emerald-600 text-emerald-800 hover:bg-emerald-50 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              <span>Discuss Fabric & Fit with Master Stylist on WhatsApp</span>
            </a>
          </div>

          {/* Trust Value Points */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-900" />
              <span>TCS Express 2-4 Days Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-900" />
              <span>COD & EasyPaisa Accepted</span>
            </div>
            <div className="flex items-center gap-2">
              <Scissors className="w-4 h-4 text-blue-900" />
              <span>Complimentary Alterations</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-900" />
              <span>100% Certified Pure Fabrics</span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs Section: Craftsmanship, Sizing, Delivery, Care */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-wrap border-b border-slate-200 bg-slate-50">
          {[
            { id: 'craftsmanship', label: 'Fabric & Master Craftsmanship' },
            { id: 'tailoring', label: 'Custom Sizing & Alteration Care' },
            { id: 'shipping', label: 'Pakistan & Global Delivery' },
            { id: 'care', label: 'Fabric Care & Preservation' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-blue-900 border-b-2 border-blue-900 font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4">
          {activeTab === 'craftsmanship' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-1">The Fabric Composition</h4>
                  <p>{activeProduct.fabric}</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-1">Artisanal Embellishments</h4>
                  <p>{activeProduct.craftsmanship}</p>
                </div>
              </div>
              <p className="text-slate-600 pt-2 border-t border-slate-100">
                {activeProduct.description}
              </p>
            </div>
          )}

          {activeTab === 'tailoring' && (
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider">The Afzaal Rajput Bespoke Promise</h4>
              <p>
                Every bespoke order is assigned to a dedicated master cutter at our Lahore flagship atelier. Whether you provide your measurements online or schedule a video consultation, we guarantee a millimeter-accurate drape.
              </p>
              <ul className="space-y-1.5 pl-4 list-disc text-slate-600">
                <li>Complimentary lifetime alteration adjustments at all flagship boutiques (Lahore, Karachi, Islamabad).</li>
                <li>Extra seam allowance included on all garments for future adjustments.</li>
                <li>Customized collar stiffening and monogram embroidery available upon request.</li>
              </ul>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider">Nationwide Pakistan & Worldwide Logistics</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="font-bold text-blue-900 mb-1">Pakistan Express (TCS & Leopard)</p>
                  <p className="text-xs text-slate-600">2-4 Business Days across Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, and all regional hubs.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="font-bold text-blue-900 mb-1">International Express (DHL Worldwide)</p>
                  <p className="text-xs text-slate-600">5-7 Business Days to USA, UK, UAE, Canada, Europe, and Australia with end-to-end tracking.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'care' && (
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider">Care & Heirloom Preservation</h4>
              <p>{activeProduct.careInstructions}</p>
              <p className="text-slate-500 text-xs">
                To protect natural raw silk and micro-velvet fibers, always use a specialized couture dry-cleaner and hang in the breathable garment bag provided with your order.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Verified Patron Reviews */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h3 className="font-display font-bold text-xl text-[#071530]">Patron Reviews & Ratings</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">4.9 Overall Rating</span>
              <span className="text-xs text-slate-400">({reviews.length} reviews)</span>
            </div>
          </div>

          <button
            onClick={() => setIsReviewFormOpen(!isReviewFormOpen)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white text-xs font-bold rounded-lg transition-colors"
          >
            {isReviewFormOpen ? 'Cancel Review' : 'Write a Patron Review'}
          </button>
        </div>

        {/* Review Form */}
        {isReviewFormOpen && (
          <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4 animate-fadeIn">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Share Your Couture Experience</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Your Name</label>
                <input
                  type="text"
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs"
                  placeholder="e.g. Daniyal Khan"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">City / Region</label>
                <input
                  type="text"
                  value={newReviewCity}
                  onChange={(e) => setNewReviewCity(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs"
                  placeholder="e.g. Islamabad"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Rating</label>
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs"
                >
                  <option value="5">5 Stars - Regal & Flawless</option>
                  <option value="4">4 Stars - Very Pleased</option>
                  <option value="3">3 Stars - Average</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Your Review</label>
              <textarea
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                rows={3}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs"
                placeholder="Describe the fabric quality, stitching precision, and occasion..."
                required
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#071530] text-white text-xs font-bold rounded-lg uppercase tracking-wider hover:bg-blue-950"
            >
              Submit Verified Review
            </button>
          </form>
        )}

        {/* Reviews List */}
        <div className="divide-y divide-slate-100 space-y-4">
          {reviews.map((rev) => (
            <div key={rev.id} className="pt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-900 text-amber-300 flex items-center justify-center font-bold text-xs">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                      <span>{rev.author}</span>
                      {rev.verifiedPurchase && (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5">
                          <Check className="w-2.5 h-2.5" /> Verified Patron
                        </span>
                      )}
                    </h5>
                    <p className="text-[11px] text-slate-400">{rev.city} • Purchased: {rev.sizePurchased}</p>
                  </div>
                </div>

                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Couture Pieces */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-2.5 py-0.5 rounded">
              Pair With
            </span>
            <h3 className="font-display font-bold text-2xl text-[#071530] mt-1">
              Complementary Ensembles
            </h3>
          </div>
          <button onClick={() => setCurrentPage('shop')} className="text-xs font-bold text-blue-900 hover:underline">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fallbackRelated.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

    </div>
  );
};
