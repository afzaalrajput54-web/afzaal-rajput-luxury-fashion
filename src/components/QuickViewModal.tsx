import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, ShieldCheck, Ruler, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    formatPrice, 
    setIsSizeGuideOpen,
    navigateToProduct
  } = useShop();

  if (!quickViewProduct) return null;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(quickViewProduct.availableSizes[0]);
  const [selectedColor, setSelectedColor] = useState(quickViewProduct.colors[0].name);
  const [quantity, setQuantity] = useState(1);

  const isFavorited = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, selectedSize, selectedColor, quantity);
    setQuickViewProduct(null);
  };

  const handleFullDetails = () => {
    navigateToProduct(quickViewProduct.id);
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#00234E]/70 backdrop-blur-md transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl z-10 border border-gray-200 animate-scaleUp">
        
        {/* Close Button */}
        <button
          id="close-quickview-btn"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/90 hover:bg-white text-[#00234E] rounded-full shadow-md transition-all flex items-center justify-center border border-gray-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Gallery */}
          <div className="bg-gray-50 p-6 flex flex-col justify-between">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-inner bg-gray-200 border border-gray-200">
              <img
                src={quickViewProduct.images[selectedImage] || quickViewProduct.images[0]}
                alt={quickViewProduct.title}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Thumbnails */}
            {quickViewProduct.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                {quickViewProduct.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-14 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImage === i ? 'border-[#00234E] shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold text-[#00234E] uppercase tracking-widest bg-blue-50/80 px-3 py-1 rounded-full border border-blue-100">
                  {quickViewProduct.collection}
                </span>
                <div className="flex items-center gap-1 text-amber-500 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-[#00234E]">{quickViewProduct.rating}</span>
                  <span className="text-gray-400">({quickViewProduct.reviewCount} reviews)</span>
                </div>
              </div>

              <h2 className="serif text-xl sm:text-2xl font-bold text-[#00234E] leading-snug">
                {quickViewProduct.title}
              </h2>

              <p className="text-xs text-[#00234E]/70 mt-1 line-clamp-2 italic">
                {quickViewProduct.tagline}
              </p>

              {/* Price */}
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#00234E] serif">
                  {formatPrice(quickViewProduct.pricePKR)}
                </span>
                {quickViewProduct.originalPricePKR && (
                  <span className="text-sm text-gray-400 line-through">
                    {formatPrice(quickViewProduct.originalPricePKR)}
                  </span>
                )}
              </div>

              {/* Color Selection */}
              <div className="mt-4">
                <p className="text-xs font-semibold text-[#00234E] mb-2">
                  Selected Hue: <span className="text-[#00234E] font-bold">{selectedColor}</span>
                </p>
                <div className="flex items-center gap-2">
                  {quickViewProduct.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-7 h-7 rounded-full border-2 transition-all p-0.5 ${
                        selectedColor === c.name ? 'border-[#00234E] scale-110 shadow-sm' : 'border-gray-300'
                      }`}
                      title={c.name}
                    >
                      <div className="w-full h-full rounded-full" style={{ backgroundColor: c.hex }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#00234E]">Select Sizing</span>
                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-[#00234E] hover:text-[#08346E] flex items-center gap-1 font-semibold underline"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Pakistani Size Chart</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-full border transition-all ${
                        selectedSize === size
                          ? 'bg-[#00234E] text-white border-[#00234E] shadow'
                          : 'bg-white text-[#00234E] border-gray-300 hover:border-[#00234E]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="flex gap-2">
                <button
                  id="quickview-add-bag-btn"
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 bg-[#00234E] hover:bg-[#08346E] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-300" />
                  <span>Add To Bag</span>
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                    isFavorited ? 'border-red-300 bg-red-50 text-red-600' : 'border-gray-300 hover:bg-gray-50 text-[#00234E]'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-600' : ''}`} />
                </button>
              </div>

              <button
                id="quickview-full-details-btn"
                onClick={handleFullDetails}
                className="w-full text-center text-xs font-bold text-[#00234E] hover:text-[#08346E] flex items-center justify-center gap-1.5 py-1"
              >
                <span>View Full Craftsmanship, Fabrics & Bespoke Options</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center justify-center gap-3 text-[10px] text-gray-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  100% Pure Natural Fabric
                </span>
                <span>•</span>
                <span>Complimentary Alteration Support</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
