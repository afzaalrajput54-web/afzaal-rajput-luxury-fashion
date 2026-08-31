import React from 'react';
import { 
  CheckCircle2, 
  Truck, 
  Download, 
  MessageCircle, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Scissors, 
  Printer 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const OrderSuccessPage: React.FC = () => {
  const { orders, activeTrackingId, setActiveTrackingId, setCurrentPage, formatPrice, showToast } = useShop();
  
  const latestOrder = orders.find(o => o.id === activeTrackingId) || orders[0];

  const handleTrackOrder = () => {
    if (latestOrder) {
      setActiveTrackingId(latestOrder.id);
    }
    setCurrentPage('tracking');
  };

  const handlePrintInvoice = () => {
    showToast('Preparing PDF Invoice with Afzaal Rajput Royal Monogram...', 'info');
    window.print();
  };

  if (!latestOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold font-display">No recent order found</h2>
        <button onClick={() => setCurrentPage('home')} className="px-6 py-2 bg-blue-900 text-white rounded-lg text-xs font-bold">
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Success Celebration Header */}
      <div className="bg-[#071530] text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 border border-blue-900 shadow-2xl relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300 flex items-center justify-center mx-auto mb-2 shadow-inner">
          <CheckCircle2 className="w-9 h-9 text-emerald-400" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-900/60 border border-amber-400/40 text-amber-300 text-[10px] font-bold uppercase tracking-widest">
          <Sparkles className="w-3 h-3" />
          ROYAL ATELIER CONSIGNMENT CONFIRMED
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Shukriya, {latestOrder.customer.fullName}!
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          Your bespoke fashion order has been logged with the master tailors. A confirmation SMS & WhatsApp message has been dispatched to <strong>{latestOrder.customer.phone}</strong>.
        </p>

        {/* Order Details Badge */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
          <div className="bg-blue-950/80 border border-blue-800 px-4 py-2 rounded-xl text-slate-200">
            <span className="text-slate-400">Order ID:</span> <strong className="text-amber-300 ml-1 font-mono text-sm">{latestOrder.id}</strong>
          </div>
          <div className="bg-blue-950/80 border border-blue-800 px-4 py-2 rounded-xl text-slate-200">
            <span className="text-slate-400">TCS Tracking #:</span> <strong className="text-white ml-1 font-mono">{latestOrder.trackingNumber}</strong>
          </div>
          <div className="bg-blue-950/80 border border-blue-800 px-4 py-2 rounded-xl text-slate-200">
            <span className="text-slate-400">Estimated Delivery:</span> <strong className="text-white ml-1">{latestOrder.estimatedDelivery}</strong>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={handleTrackOrder}
          className="p-4 bg-[#071530] hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
        >
          <Truck className="w-4 h-4 text-amber-300" />
          <span>Track Consignment</span>
        </button>

        <button
          onClick={handlePrintInvoice}
          className="p-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4 text-blue-900" />
          <span>Print / Download Invoice</span>
        </button>

        <a
          href="https://wa.me/923008492019"
          target="_blank"
          rel="noreferrer"
          className="p-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span>WhatsApp Concierge</span>
        </a>
      </div>

      {/* Itemized Order Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <h3 className="font-display font-bold text-lg text-[#071530]">Itemized Summary</h3>
          <span className="text-xs font-bold text-blue-900 uppercase bg-blue-50 px-2.5 py-1 rounded">
            Payment: {latestOrder.paymentMethod.toUpperCase()} ({latestOrder.paymentStatus})
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {latestOrder.items.map((item, idx) => (
            <div key={idx} className="py-4 flex gap-4 text-xs">
              <img src={item.product.images[0]} alt={item.product.title} className="w-16 h-20 object-cover rounded-lg border flex-shrink-0" />
              <div className="flex-1 space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">{item.product.title}</h4>
                <p className="text-slate-500">Size: {item.selectedSize} | Hue: {item.selectedColor}</p>
                <p className="text-slate-500">Quantity: {item.quantity}</p>
                {item.customMeasurements && (
                  <p className="text-amber-800 font-semibold bg-amber-50 px-2 py-0.5 rounded w-fit text-[11px]">
                    Bespoke Tailoring: Chest {item.customMeasurements.chest}", Collar {item.customMeasurements.collar}", Length {item.customMeasurements.kurtaLength}"
                  </p>
                )}
              </div>
              <div className="text-right font-bold text-blue-900 text-sm">
                {formatPrice(item.product.pricePKR * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        {/* Shipping & Delivery Address info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs text-slate-600 bg-slate-50 p-4 rounded-xl">
          <div>
            <p className="font-bold text-slate-900 uppercase tracking-wider mb-1">Delivery Destination</p>
            <p>{latestOrder.customer.fullName}</p>
            <p>{latestOrder.customer.address}</p>
            <p>{latestOrder.customer.city}, {latestOrder.customer.province} ({latestOrder.customer.postalCode})</p>
            <p className="mt-1 font-semibold text-blue-900">Phone: {latestOrder.customer.phone}</p>
          </div>
          <div>
            <p className="font-bold text-slate-900 uppercase tracking-wider mb-1">Financial Breakdown</p>
            <div className="space-y-1">
              <div className="flex justify-between"><span>Subtotal:</span> <span>{formatPrice(latestOrder.subtotalPKR)}</span></div>
              <div className="flex justify-between text-emerald-700"><span>VIP Discount:</span> <span>-{formatPrice(latestOrder.discountPKR)}</span></div>
              <div className="flex justify-between"><span>Shipping ({latestOrder.courier}):</span> <span>{latestOrder.shippingPKR === 0 ? 'FREE' : formatPrice(latestOrder.shippingPKR)}</span></div>
              <div className="flex justify-between font-bold text-sm text-slate-900 pt-1 border-t">
                <span>Total Paid / Due:</span> <span>{formatPrice(latestOrder.totalPKR)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
