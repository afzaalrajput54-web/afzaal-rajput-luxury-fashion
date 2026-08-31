import React, { useState } from 'react';
import { 
  User, 
  Package, 
  Scissors, 
  MapPin, 
  Heart, 
  LogOut, 
  Crown, 
  Truck, 
  ExternalLink, 
  Plus, 
  Save, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  ShoppingBag,
  MessageCircle,
  Calendar
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Measurements } from '../types';
import { ProductCard } from '../components/ProductCard';

export const CustomerDashboardPage: React.FC = () => {
  const { 
    user, 
    orders, 
    wishlist, 
    products, 
    logout, 
    updateUserMeasurements, 
    formatPrice, 
    setActiveTrackingId, 
    setCurrentPage, 
    showToast 
  } = useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'measurements' | 'addresses' | 'wishlist' | 'concierge'>('orders');

  // Measurements form
  const [measurements, setMeasurements] = useState<Measurements>(() => {
    return user?.measurements || {
      collar: 16.5,
      chest: 42,
      waist: 36,
      hip: 42,
      shoulder: 18.5,
      sleeveLength: 26,
      kurtaLength: 43,
      trouserLength: 40.5,
      fitPreference: 'Tailored Classic',
      customNotes: 'Require slightly tapered sleeves for watch fitting.'
    };
  });

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold font-display">Please sign in to access your atelier dashboard</h2>
        <button
          onClick={() => setCurrentPage('login')}
          className="px-6 py-2.5 bg-blue-900 text-white text-xs font-bold rounded-lg uppercase"
        >
          Sign In
        </button>
      </div>
    );
  }

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  const handleSaveMeasurements = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserMeasurements(measurements);
    showToast('Your custom tailoring profile has been synced with master tailors.', 'success');
  };

  const handleTrackSpecificOrder = (orderId: string) => {
    setActiveTrackingId(orderId);
    setCurrentPage('tracking');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Profile Header Banner */}
      <div className="bg-[#071530] text-white rounded-3xl p-6 sm:p-8 border border-blue-900 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-display font-bold text-2xl shadow-lg border border-amber-300">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-bold text-white">{user.name}</h1>
              <span className="bg-blue-900/90 text-amber-300 border border-amber-400/40 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Crown className="w-3 h-3" />
                {user.loyaltyTier}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">{user.email} • {user.phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              logout();
              setCurrentPage('home');
            }}
            className="px-4 py-2 bg-blue-950 hover:bg-blue-900 border border-blue-800 text-slate-300 hover:text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Dashboard Navigation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1 h-fit">
          {[
            { id: 'orders', label: 'My Consignments', icon: Package, badge: orders.length },
            { id: 'measurements', label: 'Bespoke Sizing Profile', icon: Scissors },
            { id: 'addresses', label: 'Delivery Addresses', icon: MapPin, badge: user.addresses.length },
            { id: 'wishlist', label: 'Saved Wishlist', icon: Heart, badge: wishlist.length },
            { id: 'concierge', label: 'VIP Stylist Concierge', icon: MessageCircle },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                  activeTab === t.id
                    ? 'bg-[#071530] text-white shadow-md'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-amber-400" />
                  <span>{t.label}</span>
                </div>
                {t.badge !== undefined && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === t.id ? 'bg-blue-900 text-amber-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <h3 className="font-display font-bold text-lg text-[#071530]">
                  Your Atelier Orders & Consignments ({orders.length})
                </h3>
              </div>

              {orders.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
                  <Package className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500">No orders logged under this profile yet.</p>
                  <button onClick={() => setCurrentPage('shop')} className="px-5 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg">
                    Explore Shop
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-sm text-slate-900">{order.id}</span>
                            <span className="bg-blue-50 text-blue-900 text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-blue-200">
                              {order.orderStatus.replace('_', ' ')}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">Placed on {order.date} • Courier: {order.courier}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleTrackSpecificOrder(order.id)}
                            className="px-3.5 py-1.5 bg-blue-900 hover:bg-blue-950 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-xs"
                          >
                            <Truck className="w-3.5 h-3.5 text-amber-300" />
                            <span>Track (TCS {order.trackingNumber})</span>
                          </button>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs py-1.5">
                            <div className="flex items-center gap-3">
                              <img src={item.product.images[0]} alt={item.product.title} className="w-10 h-14 object-cover rounded-md border" />
                              <div>
                                <h5 className="font-bold text-slate-900">{item.product.title}</h5>
                                <p className="text-slate-500 text-[11px]">Size: {item.selectedSize} | {item.selectedColor} | Qty: {item.quantity}</p>
                              </div>
                            </div>
                            <span className="font-bold text-blue-900">{formatPrice(item.product.pricePKR * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                        <span className="text-slate-500">
                          Total: <strong className="text-slate-900 font-display text-sm">{formatPrice(order.totalPKR)}</strong> ({order.paymentMethod.toUpperCase()})
                        </span>
                        <span className="text-emerald-700 font-semibold">
                          Estimated Delivery: {order.estimatedDelivery}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MEASUREMENTS */}
          {activeTab === 'measurements' && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-2.5 py-0.5 rounded">
                  Atelier Passport
                </span>
                <h3 className="font-display font-bold text-xl text-[#071530] mt-1">
                  Your Bespoke Tailoring Measurements
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Once saved here, these exact measurements will automatically attach to all future custom Sherwani, Prince Coat, and Kurta orders.
                </p>
              </div>

              <form onSubmit={handleSaveMeasurements} className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Chest (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.chest || ''}
                      onChange={(e) => setMeasurements({ ...measurements, chest: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Collar (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.collar || ''}
                      onChange={(e) => setMeasurements({ ...measurements, collar: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Shoulder (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.shoulder || ''}
                      onChange={(e) => setMeasurements({ ...measurements, shoulder: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Sleeve Length</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.sleeveLength || ''}
                      onChange={(e) => setMeasurements({ ...measurements, sleeveLength: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Kurta / Coat Length</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.kurtaLength || ''}
                      onChange={(e) => setMeasurements({ ...measurements, kurtaLength: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Waist (Inches)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.waist || ''}
                      onChange={(e) => setMeasurements({ ...measurements, waist: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Hip / Seat</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.hip || ''}
                      onChange={(e) => setMeasurements({ ...measurements, hip: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Trouser Length</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.trouserLength || ''}
                      onChange={(e) => setMeasurements({ ...measurements, trouserLength: Number(e.target.value) })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 text-xs block mb-1">Fit Preference</label>
                  <div className="flex gap-3">
                    {['Slim Fit', 'Tailored Classic', 'Royal Relaxed'].map((f) => (
                      <button
                        type="button"
                        key={f}
                        onClick={() => setMeasurements({ ...measurements, fitPreference: f as any })}
                        className={`px-4 py-2 rounded-lg text-xs font-bold border transition-all ${
                          measurements.fitPreference === f
                            ? 'bg-[#071530] text-white border-[#071530]'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 text-xs block mb-1">Special Tailoring Notes</label>
                  <textarea
                    value={measurements.customNotes || ''}
                    onChange={(e) => setMeasurements({ ...measurements, customNotes: e.target.value })}
                    rows={2}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                    placeholder="e.g. Higher armholes, double vented back..."
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Update & Save Sizing to Atelier Database</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#071530]">Saved Pakistani Addresses</h3>
                  <p className="text-xs text-slate-500">Your default shipping destinations across Pakistan.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <div key={addr.id} className="p-4 rounded-xl border-2 border-blue-900 bg-blue-50/30 space-y-2 text-xs relative">
                    {addr.isDefault && (
                      <span className="absolute top-3 right-3 bg-[#071530] text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                        Default
                      </span>
                    )}
                    <p className="font-bold text-sm text-slate-900">{addr.label}</p>
                    <p className="text-slate-700">{addr.addressLine}</p>
                    <p className="text-slate-700">{addr.area}, {addr.city}</p>
                    <p className="text-slate-700">{addr.province} - {addr.postalCode}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xl text-[#071530] pb-2 border-b border-slate-200">
                Your Saved Haute Couture Wishlist ({wishlistProducts.length})
              </h3>
              {wishlistProducts.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
                  <Heart className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500">You haven't saved any garments to your wishlist yet.</p>
                  <button onClick={() => setCurrentPage('shop')} className="px-5 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg">
                    Discover Catalogue
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: CONCIERGE */}
          {activeTab === 'concierge' && (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-2.5 py-0.5 rounded">
                  VIP Direct Line
                </span>
                <h3 className="font-display font-bold text-xl text-[#071530]">
                  Afzaal Rajput Personal Fashion Stylist & Master Tailor Desk
                </h3>
                <p className="text-xs text-slate-600">
                  As a valued patron, you enjoy priority access to our head designer for Barat, Walima, and high-profile state galas.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                  <MessageCircle className="w-6 h-6 text-emerald-600" />
                  <h4 className="font-bold text-sm text-emerald-950">Direct WhatsApp Consultation</h4>
                  <p className="text-xs text-emerald-800">
                    Send fabric swatches, color palette queries, or wedding theme photos directly to our lead master tailor.
                  </p>
                  <a
                    href="https://wa.me/923008492019"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors"
                  >
                    <span>Open VIP Chat (+92 300 8492019)</span>
                  </a>
                </div>

                <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl space-y-3">
                  <Calendar className="w-6 h-6 text-blue-900" />
                  <h4 className="font-bold text-sm text-blue-950">Book Flagship Atelier Fitting</h4>
                  <p className="text-xs text-blue-800">
                    Visit our private salon suite in Lahore (MM Alam Road / DHA Phase 3) for tea and bespoke measurements.
                  </p>
                  <button
                    onClick={() => setCurrentPage('contact')}
                    className="px-4 py-2 bg-[#071530] text-white text-xs font-bold rounded-lg hover:bg-blue-950 transition-colors"
                  >
                    View Studio Locations
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
