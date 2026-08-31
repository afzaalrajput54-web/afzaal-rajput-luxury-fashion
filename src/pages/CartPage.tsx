import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShieldCheck, 
  Gift, 
  Tag, 
  Truck, 
  Scissors, 
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    cartSubtotalPKR, 
    formatPrice, 
    setCurrentPage, 
    navigateToProduct,
    showToast 
  } = useShop();

  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [discountName, setDiscountName] = useState<string>('');
  const [isGiftWrap, setIsGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');

  const freeDeliveryThreshold = 15000;
  const isFreeDelivery = cartSubtotalPKR >= freeDeliveryThreshold;
  const shippingPKR = isFreeDelivery ? 0 : 350;
  const giftWrapFee = isGiftWrap ? 1500 : 0;
  const totalPKR = Math.max(0, cartSubtotalPKR - appliedDiscount + shippingPKR + giftWrapFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'ARVIP10') {
      const disc = Math.round(cartSubtotalPKR * 0.1);
      setAppliedDiscount(disc);
      setDiscountName('ARVIP10 (10% Patron Privilege)');
      showToast('10% VIP Discount Applied!', 'success');
    } else if (code === 'ROYAL15') {
      const disc = Math.round(cartSubtotalPKR * 0.15);
      setAppliedDiscount(disc);
      setDiscountName('ROYAL15 (15% Royal Tier Discount)');
      showToast('15% Royal Discount Applied!', 'success');
    } else if (code === 'EID2026') {
      const disc = 5000;
      setAppliedDiscount(disc);
      setDiscountName('EID2026 (₨ 5,000 Festive Voucher)');
      showToast('₨ 5,000 Festive Voucher Applied!', 'success');
    } else {
      showToast('Invalid promo code. Try using ARVIP10', 'warning');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto border border-blue-100 shadow-inner">
          <ShoppingBag className="w-10 h-10 opacity-70" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-bold text-[#071530]">Your Luxury Bag Is Empty</h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Experience our handcrafted masterpieces tailored with generational pride in Lahore.
          </p>
        </div>
        <button
          onClick={() => setCurrentPage('shop')}
          className="px-8 py-3.5 bg-[#071530] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-blue-950 transition-colors shadow-lg"
        >
          Explore Couture Catalogue
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-2.5 py-0.5 rounded">
            Checkout Bag
          </span>
          <h1 className="font-display text-3xl font-bold text-[#071530] mt-1">
            Your Selected Ensembles ({cart.length})
          </h1>
        </div>

        <button
          onClick={() => setCurrentPage('shop')}
          className="text-xs font-bold text-slate-600 hover:text-blue-900 flex items-center gap-1.5 self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Exploring</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Free Shipping Alert */}
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-900 flex-shrink-0" />
              {isFreeDelivery ? (
                <span className="font-semibold text-blue-950">
                  You qualify for <strong>Complimentary TCS Express Shipping</strong> anywhere in Pakistan!
                </span>
              ) : (
                <span className="text-slate-700">
                  Add <strong>{formatPrice(freeDeliveryThreshold - cartSubtotalPKR)}</strong> more for Complimentary VIP Delivery.
                </span>
              )}
            </div>
            <span className="font-bold text-blue-900 whitespace-nowrap">
              {isFreeDelivery ? 'FREE' : '₨ 350'}
            </span>
          </div>

          {/* Item Cards */}
          <div className="space-y-3">
            {cart.map((item) => (
              <div 
                key={item.id} 
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-5"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  className="w-24 h-32 object-cover rounded-xl border border-slate-200 cursor-pointer flex-shrink-0"
                  onClick={() => navigateToProduct(item.product.id)}
                />

                <div className="flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded">
                          {item.product.collection}
                        </span>
                        <h3 
                          onClick={() => navigateToProduct(item.product.id)}
                          className="font-sans font-bold text-sm text-slate-900 hover:text-blue-900 cursor-pointer mt-1"
                        >
                          {item.product.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 italic mt-0.5">{item.product.fabric}</p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Sizing & Color tags */}
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md font-semibold">
                        Size: {item.selectedSize}
                      </span>
                      <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md font-semibold">
                        {item.selectedColor}
                      </span>
                    </div>

                    {/* Attached Bespoke Measurements Pill */}
                    {item.customMeasurements && (
                      <div className="mt-2 p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-900 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold">
                          <Scissors className="w-3.5 h-3.5" />
                          <span>Custom Bespoke Sizing Attached:</span>
                        </div>
                        <div className="text-amber-800 grid grid-cols-3 sm:grid-cols-4 gap-1">
                          {item.customMeasurements.chest && <span>Chest: {item.customMeasurements.chest}"</span>}
                          {item.customMeasurements.collar && <span>Collar: {item.customMeasurements.collar}"</span>}
                          {item.customMeasurements.shoulder && <span>Shoulder: {item.customMeasurements.shoulder}"</span>}
                          {item.customMeasurements.sleeveLength && <span>Sleeve: {item.customMeasurements.sleeveLength}"</span>}
                          {item.customMeasurements.kurtaLength && <span>Length: {item.customMeasurements.kurtaLength}"</span>}
                          {item.customMeasurements.waist && <span>Waist: {item.customMeasurements.waist}"</span>}
                        </div>
                        {item.customMeasurements.customNotes && (
                          <p className="text-[10px] italic">Note: "{item.customMeasurements.customNotes}"</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-center border border-slate-300 rounded-lg bg-slate-50">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-slate-600 hover:text-blue-900"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-slate-600 hover:text-blue-900"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-display font-bold text-base text-[#071530]">
                        {formatPrice(item.product.pricePKR * item.quantity)}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Luxury Gift Packaging Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  Afzaal Rajput Royal Gift Packaging & Calligraphy Card
                </span>
              </div>
              <input
                type="checkbox"
                id="gift-wrap-check"
                checked={isGiftWrap}
                onChange={(e) => setIsGiftWrap(e.target.checked)}
                className="w-4 h-4 accent-blue-900 cursor-pointer"
              />
            </div>
            <p className="text-xs text-slate-500">
              Presented in our velvet-lined hard box with gold wax seal and handwritten calligraphy message (+₨ 1,500).
            </p>
            {isGiftWrap && (
              <div className="pt-2">
                <textarea
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Enter your handwritten gift message for the recipient..."
                  rows={2}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
                />
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Order Summary & Coupon */}
        <div className="space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-display font-bold text-lg text-[#071530] border-b border-slate-100 pb-3">
              Order Summary
            </h3>

            {/* Coupon input */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-blue-900" />
                VIP Coupon Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="e.g. ARVIP10"
                  className="flex-1 uppercase px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#071530] text-white text-xs font-bold rounded-lg hover:bg-blue-950 uppercase"
                >
                  Apply
                </button>
              </div>
              <p className="text-[10px] text-slate-400">Available: <span className="font-bold text-blue-900 cursor-pointer" onClick={() => setCouponCode('ARVIP10')}>ARVIP10</span> (10% off) or <span className="font-bold text-blue-900 cursor-pointer" onClick={() => setCouponCode('ROYAL15')}>ROYAL15</span></p>
            </form>

            {/* Cost Breakdown in PKR */}
            <div className="space-y-2.5 text-xs border-t border-slate-100 pt-4">
              <div className="flex justify-between text-slate-600">
                <span>Garments Subtotal</span>
                <span className="font-semibold text-slate-900">{formatPrice(cartSubtotalPKR)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount ({discountName})</span>
                  <span>-{formatPrice(appliedDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Shipping (Pakistan TCS Express)</span>
                <span className="font-semibold text-slate-900">
                  {isFreeDelivery ? 'FREE' : formatPrice(shippingPKR)}
                </span>
              </div>

              {isGiftWrap && (
                <div className="flex justify-between text-slate-600">
                  <span>Royal Velvet Box Packaging</span>
                  <span className="font-semibold text-slate-900">{formatPrice(giftWrapFee)}</span>
                </div>
              )}

              <div className="flex justify-between items-baseline text-base font-bold text-slate-900 pt-3 border-t border-slate-200">
                <div>
                  <p className="font-display">Total Amount</p>
                  <p className="text-[10px] text-slate-400 font-normal">All Pakistani taxes & duties included</p>
                </div>
                <span className="font-display text-xl text-[#071530]">
                  {formatPrice(totalPKR)}
                </span>
              </div>
            </div>

            {/* Proceed to Checkout CTA */}
            <button
              id="proceed-to-checkout-btn"
              onClick={() => setCurrentPage('checkout')}
              className="w-full py-4 bg-[#071530] hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 group"
            >
              <span>Proceed to Pakistani Checkout</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-amber-300" />
            </button>

            {/* Security Badges */}
            <div className="pt-2 flex flex-col gap-2 text-[11px] text-slate-500 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Cash on Delivery, EasyPaisa, JazzCash & Cards Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>100% Satisfaction & Lifetime Alteration Warranty</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
