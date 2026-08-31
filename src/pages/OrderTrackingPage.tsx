import React, { useState } from 'react';
import { 
  Search, 
  Truck, 
  Package, 
  CheckCircle2, 
  Clock, 
  Scissors, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  MessageCircle, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const OrderTrackingPage: React.FC = () => {
  const { orders, activeTrackingId, setActiveTrackingId, getOrderById, formatPrice, showToast } = useShop();
  
  const [searchId, setSearchId] = useState(activeTrackingId || 'AR-98241');
  const [searchedOrder, setSearchedOrder] = useState(getOrderById(searchId) || orders[0]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchId.trim();
    if (!query) {
      showToast('Please enter an Order ID or Tracking Number', 'warning');
      return;
    }

    const found = orders.find(o => 
      o.id.toLowerCase() === query.toLowerCase() ||
      o.trackingNumber.toLowerCase() === query.toLowerCase() ||
      o.customer.phone.includes(query)
    );

    if (found) {
      setSearchedOrder(found);
      setActiveTrackingId(found.id);
      showToast(`Located consignment ${found.id}`, 'success');
    } else {
      showToast(`No consignment found matching "${query}". Try AR-98241`, 'warning');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <Package className="w-4 h-4" />;
      case 'handcrafted': return <Scissors className="w-4 h-4" />;
      case 'inspected': return <ShieldCheck className="w-4 h-4" />;
      case 'dispatched': return <Truck className="w-4 h-4" />;
      case 'out_for_delivery': return <MapPin className="w-4 h-4" />;
      case 'delivered': return <CheckCircle2 className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Search Box */}
      <div className="bg-[#071530] text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-blue-900 space-y-6">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-900/80 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Truck className="w-3.5 h-3.5" />
            <span>TCS & LEOPARD VIP CONSIGNMENT TRACKING</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Track Your Royal Atelier Order
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Monitor real-time master tailoring status, zardozi handcrafting logs, and TCS courier transit across Pakistan.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleTrackSubmit} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter Order ID (e.g. AR-98241) or Phone..."
              className="w-full pl-10 pr-4 py-3.5 bg-blue-950/90 border border-blue-700 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 font-mono"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
          </div>
          <button
            type="submit"
            className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>Track Order</span>
          </button>
        </form>

        <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-4">
          <span>Sample IDs: <strong className="text-amber-300 cursor-pointer" onClick={() => { setSearchId('AR-98241'); setSearchedOrder(orders[0]); }}>AR-98241</strong></span>
          <span>•</span>
          <span>Courier Partner: <strong className="text-slate-200">TCS Express VIP</strong></span>
        </div>
      </div>

      {searchedOrder && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Order Summary Ribbon */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-xl text-[#071530] font-mono">
                  {searchedOrder.id}
                </h3>
                <span className="bg-blue-900 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded">
                  {searchedOrder.orderStatus.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Placed on {searchedOrder.date} | Payment: {searchedOrder.paymentMethod.toUpperCase()} ({searchedOrder.paymentStatus})
              </p>
            </div>

            <div className="text-left md:text-right">
              <p className="text-xs text-slate-400">Estimated Delivery Date</p>
              <p className="text-base font-bold text-emerald-800">{searchedOrder.estimatedDelivery}</p>
              <p className="text-[11px] text-blue-900 font-mono">TCS Airway Bill: {searchedOrder.trackingNumber}</p>
            </div>
          </div>

          {/* Stepper Timeline */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-display font-bold text-lg text-[#071530] border-b border-slate-100 pb-3">
              Craftsmanship & Logistics Timeline
            </h3>

            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {searchedOrder.timeline.map((step, idx) => (
                <div key={idx} className="relative flex items-start gap-4 group">
                  {/* Step dot */}
                  <div 
                    className={`absolute -left-6 sm:-left-8 w-6 sm:w-8 h-6 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm transition-all ${
                      step.completed
                        ? 'bg-[#071530] text-amber-300 ring-4 ring-blue-100'
                        : step.current
                        ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-100 animate-pulse'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {getStatusIcon(step.status)}
                  </div>

                  <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className={`text-xs sm:text-sm font-bold ${step.completed || step.current ? 'text-slate-900' : 'text-slate-500'}`}>
                        {step.label}
                      </h4>
                      <span className="text-[11px] font-mono text-slate-400 font-medium">{step.date}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {step.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Consignment Items & Destination */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Items */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="font-display font-bold text-base text-[#071530]">Ensembles in Package</h4>
              <div className="divide-y divide-slate-100">
                {searchedOrder.items.map((item, i) => (
                  <div key={i} className="py-3 flex gap-3 text-xs">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-14 h-18 object-cover rounded-lg border flex-shrink-0" />
                    <div className="flex-1 space-y-0.5">
                      <h5 className="font-bold text-slate-900 line-clamp-1">{item.product.title}</h5>
                      <p className="text-slate-500">Size: {item.selectedSize} | {item.selectedColor}</p>
                      <p className="text-slate-500">Qty: {item.quantity}</p>
                      <p className="font-bold text-blue-900">{formatPrice(item.product.pricePKR * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Destination & Helpline */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <h4 className="font-display font-bold text-base text-[#071530] mb-3">Delivery Information</h4>
                <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <p className="font-bold text-slate-900">{searchedOrder.customer.fullName}</p>
                  <p>{searchedOrder.customer.address}</p>
                  <p>{searchedOrder.customer.city}, {searchedOrder.customer.province}</p>
                  <p className="pt-1 font-semibold text-blue-900">Contact: {searchedOrder.customer.phone}</p>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                  <div className="text-xs">
                    <p className="font-bold text-emerald-950">Need Delivery Assistance?</p>
                    <p className="text-emerald-800">Afzaal Rajput VIP Logistics Desk</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/923008492019"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 bg-emerald-600 text-white font-bold text-xs rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
