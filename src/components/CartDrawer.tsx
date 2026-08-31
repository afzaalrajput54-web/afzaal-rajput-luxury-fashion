import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const { 
    isCartDrawerOpen, 
    setIsCartDrawerOpen, 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    cartSubtotalPKR, 
    formatPrice, 
    setCurrentPage,
    navigateToProduct
  } = useShop();

  if (!isCartDrawerOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('checkout');
  };

  const handleViewFullCart = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('cart');
  };

  const freeDeliveryThreshold = 15000;
  const isFreeDelivery = cartSubtotalPKR >= freeDeliveryThreshold;
  const deliveryNeeded = freeDeliveryThreshold - cartSubtotalPKR;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-5 bg-[#00234E] text-white flex items-center justify-between border-b border-white/15">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-300" />
              <h2 className="serif font-bold text-base tracking-wider uppercase">Your Luxury Bag</h2>
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 font-bold">
                {cart.length}
              </span>
            </div>
            <button 
              id="close-cart-drawer-btn"
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery threshold bar */}
          <div className="bg-gray-50 px-5 py-2.5 border-b border-gray-200 text-xs">
            {isFreeDelivery ? (
              <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>You qualify for <strong>Complimentary VIP Delivery</strong> across Pakistan!</span>
              </div>
            ) : (
              <div className="text-[#00234E]">
                <span>Add <strong>{formatPrice(deliveryNeeded)}</strong> more for <strong>Complimentary Delivery</strong></span>
                <div className="w-full bg-gray-200 h-1.5 mt-1.5 overflow-hidden">
                  <div 
                    className="bg-[#00234E] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (cartSubtotalPKR / freeDeliveryThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-gray-100">
            {cart.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-16 h-16 bg-gray-50 text-[#00234E] flex items-center justify-center mx-auto mb-4 border border-gray-200">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <h3 className="serif text-base font-bold text-[#00234E] mb-1">Your bag is empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto mb-6">
                  Explore our handcrafted bespoke Sherwanis, Prince Coats, and Egyptian Cotton Kurtas.
                </p>
                <button
                  id="cart-empty-shop-btn"
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    setCurrentPage('shop');
                  }}
                  className="bg-[#00234E] text-white hover:bg-opacity-90 px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors shadow-md"
                >
                  Explore Collections
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="py-4 flex gap-4">
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.title} 
                    className="w-20 h-24 object-cover border border-gray-200 cursor-pointer flex-shrink-0"
                    onClick={() => {
                      navigateToProduct(item.product.id);
                      setIsCartDrawerOpen(false);
                    }}
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 
                          onClick={() => {
                            navigateToProduct(item.product.id);
                            setIsCartDrawerOpen(false);
                          }}
                          className="text-xs font-bold text-[#00234E] line-clamp-2 hover:opacity-75 cursor-pointer serif"
                        >
                          {item.product.title}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[#00234E]/70">
                        <span className="bg-gray-100 px-1.5 py-0.5 font-medium text-[#00234E]">Size: {item.selectedSize}</span>
                        <span className="bg-gray-100 px-1.5 py-0.5 font-medium text-[#00234E]">{item.selectedColor}</span>
                        {item.customMeasurements && (
                          <span className="bg-amber-100 text-amber-900 text-[10px] px-1.5 py-0.5 font-bold">
                            Bespoke Measurements Attached
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                      <div className="flex items-center border border-gray-200">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-100 text-[#00234E]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#00234E]">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-100 text-[#00234E]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-bold text-[#00234E]">
                          {formatPrice(item.product.pricePKR * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 bg-gray-50 border-t border-gray-200 space-y-3">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#00234E]">{formatPrice(cartSubtotalPKR)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-emerald-700">
                    {isFreeDelivery ? 'FREE (Express)' : '₨ 350'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#00234E] pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-base text-[#00234E] serif font-bold">
                    {formatPrice(cartSubtotalPKR + (isFreeDelivery ? 0 : 350))}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  id="view-cart-btn"
                  onClick={handleViewFullCart}
                  className="w-full py-2.5 bg-white border border-gray-300 hover:border-gray-400 text-[#00234E] font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  View Full Cart
                </button>
                <button
                  id="drawer-checkout-btn"
                  onClick={handleProceedToCheckout}
                  className="w-full py-2.5 bg-[#00234E] hover:bg-opacity-90 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>COD, EasyPaisa, JazzCash & Card Protected</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
