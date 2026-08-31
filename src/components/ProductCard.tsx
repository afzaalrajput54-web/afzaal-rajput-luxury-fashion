import React from 'react';
import { Heart, Eye, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    navigateToProduct, 
    setQuickViewProduct, 
    toggleWishlist, 
    isInWishlist, 
    formatPrice,
    addToCart
  } = useShop();

  const isFavorited = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.availableSizes[0];
    const defaultColor = product.colors[0].name;
    addToCart(product, defaultSize, defaultColor, 1);
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      onClick={() => navigateToProduct(product.id)}
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:border-[#00234E] hover:shadow-2xl transition-all duration-500 flex flex-col cursor-pointer transform hover:-translate-y-1"
    >
      {/* Product Image Container */}
      <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden rounded-t-2xl">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Secondary hover image if available */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.title} Alternate View`}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
            loading="lazy"
          />
        )}

        {/* Badges with Glassmorphism */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="bg-[#00234E]/90 backdrop-blur-md text-amber-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md border border-white/20 flex items-center gap-1.5">
              <Sparkles className="w-2.5 h-2.5" />
              ROYAL BESTSELLER
            </span>
          )}
          {product.isNew && !product.isBestseller && (
            <span className="bg-[#00234E]/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md border border-white/20">
              NEW ATELIER
            </span>
          )}
          {product.originalPricePKR && (
            <span className="bg-red-800/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow">
              SAVE {Math.round(((product.originalPricePKR - product.pricePKR) / product.originalPricePKR) * 100)}%
            </span>
          )}
        </div>

        {/* Action Buttons Top Right with Rounded Glass Design */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all ${
              isFavorited
                ? 'bg-white text-red-600 scale-110 border border-red-200'
                : 'bg-white/90 backdrop-blur-md text-[#00234E] hover:text-red-600 hover:bg-white border border-white/40'
            }`}
            aria-label="Toggle Wishlist"
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-600 text-red-600' : ''}`} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#00234E] hover:bg-[#00234E] hover:text-white border border-white/40 shadow-lg transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Overlay on Hover with Rounded Pill */}
        <div className="absolute bottom-3 inset-x-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-10">
          <button
            onClick={handleQuickAdd}
            className="w-full py-3 bg-[#00234E] hover:bg-[#08346E] text-white text-xs font-bold uppercase tracking-widest rounded-xl shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
            <span>Add To Bag</span>
          </button>
        </div>
      </div>

      {/* Product Details Info */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-white rounded-b-2xl">
        <div>
          <div className="flex items-center justify-between gap-1 text-[11px] text-[#00234E]/60 mb-1">
            <span className="font-bold text-[#00234E] uppercase tracking-wider">{product.category}</span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-bold text-[#00234E]">{product.rating}</span>
              <span className="text-gray-400 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="serif font-bold text-sm sm:text-base text-[#00234E] group-hover:text-[#08346E] transition-colors line-clamp-1">
            {product.title}
          </h3>

          <p className="text-[11px] text-[#00234E]/70 line-clamp-1 mt-0.5 italic">
            {product.fabric}
          </p>
        </div>

        {/* Price and Color Swatches */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-bold text-[#00234E]">
              {formatPrice(product.pricePKR)}
            </span>
            {product.originalPricePKR && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.originalPricePKR)}
              </span>
            )}
          </div>

          {/* Color Dots */}
          <div className="flex items-center -space-x-1.5">
            {product.colors.slice(0, 3).map((col, i) => (
              <span
                key={i}
                title={col.name}
                className="w-4 h-4 rounded-full border-2 border-white shadow-xs transition-transform hover:scale-125 hover:z-10"
                style={{ backgroundColor: col.hex }}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[9px] font-bold text-[#00234E]/60 pl-1.5">+{product.colors.length - 3}</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
