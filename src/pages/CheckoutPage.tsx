import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Banknote, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Lock, 
  Scissors,
  Check,
  QrCode
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotalPKR, 
    formatPrice, 
    user, 
    createOrder, 
    setCurrentPage, 
    showToast 
  } = useShop();

  const [fullName, setFullName] = useState(user?.name || 'Muhammad Afzaal Rajput');
  const [email, setEmail] = useState(user?.email || 'afzaalrajput54@gmail.com');
  const [phone, setPhone] = useState(user?.phone || '0300 8492019');
  const [addressLine, setAddressLine] = useState(user?.addresses[0]?.addressLine || 'House 42, Street 8, Sector Y');
  const [area, setArea] = useState(user?.addresses[0]?.area || 'DHA Phase 3');
  const [city, setCity] = useState(user?.addresses[0]?.city || 'Lahore');
  const [province, setProvince] = useState(user?.addresses[0]?.province || 'Punjab');
  const [postalCode, setPostalCode] = useState(user?.addresses[0]?.postalCode || '54792');

  // Shipping & Payment
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'international'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'easypaisa' | 'jazzcash' | 'bank_transfer' | 'card'>('cod');
  
  // Method specific state
  const [easyPaisaNumber, setEasyPaisaNumber] = useState(phone);
  const [jazzCashNumber, setJazzCashNumber] = useState(phone);
  const [cardHolder, setCardHolder] = useState(fullName);
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [bankTxnRef, setBankTxnRef] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const pakistaniCities = [
    'Lahore',
    'Karachi',
    'Islamabad',
    'Rawalpindi',
    'Faisalabad',
    'Multan',
    'Peshawar',
    'Sialkot',
    'Gujranwala',
    'Quetta',
    'Hyderabad',
    'Abbottabad',
    'Bahawalpur',
    'Sargodha',
    'Mirpur (Azad Kashmir)',
    'Sukkur',
    'Wah Cantt',
    'Other City in Pakistan'
  ];

  const shippingCost = shippingMethod === 'international' ? 12000 : (cartSubtotalPKR >= 15000 ? 0 : 350);
  const discountPKR = Math.round(cartSubtotalPKR * 0.1); // default VIP welcome discount
  const finalTotalPKR = Math.max(0, cartSubtotalPKR - discountPKR + shippingCost);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !phone || !addressLine || !city) {
      showToast('Please fill all mandatory Pakistani shipping details', 'warning');
      return;
    }

    if (cart.length === 0) {
      showToast('Your bag is empty', 'warning');
      setCurrentPage('shop');
      return;
    }

    setIsProcessing(true);
    showToast(`Verifying ${paymentMethod.toUpperCase()} transaction with Afzaal Rajput Atelier...`, 'info');

    setTimeout(() => {
      const order = createOrder({
        customer: {
          fullName,
          email,
          phone,
          address: `${addressLine}, ${area}`,
          city,
          province,
          postalCode
        },
        items: cart,
        subtotalPKR: cartSubtotalPKR,
        shippingPKR: shippingCost,
        discountPKR: discountPKR,
        totalPKR: finalTotalPKR,
        couponApplied: 'ARVIP10',
        paymentMethod,
        paymentDetails: {
          accountNumber: paymentMethod === 'easypaisa' ? easyPaisaNumber : paymentMethod === 'jazzcash' ? jazzCashNumber : undefined,
          transactionId: paymentMethod === 'bank_transfer' ? (bankTxnRef || `IBFT-${Date.now().toString().slice(-6)}`) : undefined,
          bankName: paymentMethod === 'bank_transfer' ? 'Meezan Bank / HBL' : undefined
        },
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'verified'
      });

      setIsProcessing(false);
      showToast(`Order ${order.id} placed successfully!`, 'success');
      setCurrentPage('order-success');
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="space-y-1 pb-4 border-b border-slate-200">
        <span className="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-2.5 py-0.5 rounded">
          Secure Pakistani Checkout
        </span>
        <h1 className="font-display text-3xl font-bold text-[#071530]">
          Complete Your Haute Couture Order
        </h1>
        <p className="text-xs text-slate-500">
          Transparent PKR pricing with full support for Cash on Delivery, EasyPaisa & JazzCash.
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Left 2 Columns: Client Details & Payment Options */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Step 1: Customer Information */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-display font-bold text-base text-[#071530] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#071530] text-amber-300 text-xs flex items-center justify-center font-bold">1</span>
                <span>Client & Delivery Address in Pakistan</span>
              </h3>
              {user && (
                <span className="text-xs text-blue-900 font-bold bg-blue-50 px-2.5 py-1 rounded">
                  Logged in as {user.name}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Full Legal Name *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                  placeholder="e.g. Muhammad Afzaal Rajput"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Pakistani Mobile Phone Number *</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                  placeholder="e.g. 0300 8492019"
                  required
                />
                <p className="text-[10px] text-slate-400 mt-1">For TCS delivery updates & WhatsApp order confirmation.</p>
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Address (For Invoice & Tracking)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                  placeholder="e.g. afzaalrajput54@gmail.com"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">Street Address / House / Flat No. *</label>
                <input
                  type="text"
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                  placeholder="e.g. House 42, Street 8, Block Y"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Town / Sector / Area *</label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                  placeholder="e.g. DHA Phase 3 / Gulberg / Clifton"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">City *</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                >
                  {pakistaniCities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Province</label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                >
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa</option>
                  <option value="Islamabad Capital Territory">Islamabad Capital Territory</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Azad Kashmir">Azad Kashmir</option>
                  <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Postal Code</label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900 font-medium"
                  placeholder="e.g. 54792"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Shipping Service Selection */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-[#071530] flex items-center gap-2 pb-3 border-b border-slate-100">
              <span className="w-6 h-6 rounded-full bg-[#071530] text-amber-300 text-xs flex items-center justify-center font-bold">2</span>
              <span>Express Delivery Logistics</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                onClick={() => setShippingMethod('standard')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  shippingMethod === 'standard'
                    ? 'border-blue-900 bg-blue-50/50 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-900" />
                    <span className="font-bold text-xs text-slate-900">TCS Express Tracked</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    {cartSubtotalPKR >= 15000 ? 'FREE' : '₨ 350'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">2-4 Business Days across all cities in Pakistan.</p>
              </div>

              <div
                onClick={() => setShippingMethod('international')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  shippingMethod === 'international'
                    ? 'border-blue-900 bg-blue-50/50 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span className="font-bold text-xs text-slate-900">DHL Global Worldwide</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">₨ 12,000</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">5-7 Business Days to USA, UK, UAE, Canada, Australia.</p>
              </div>
            </div>
          </div>

          {/* Step 3: Pakistani Payment Method */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-base text-[#071530] flex items-center gap-2 pb-3 border-b border-slate-100">
              <span className="w-6 h-6 rounded-full bg-[#071530] text-amber-300 text-xs flex items-center justify-center font-bold">3</span>
              <span>Pakistani Payment Gateway Selection</span>
            </h3>

            {/* Payment Method Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* COD */}
              <div
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between ${
                  paymentMethod === 'cod' ? 'border-blue-900 bg-blue-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Banknote className="w-4 h-4 text-emerald-700" />
                    <span className="font-bold text-xs text-slate-900">Cash on Delivery (COD)</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Pay cash directly to TCS courier rider upon delivery.</p>
                </div>
                {paymentMethod === 'cod' && <Check className="w-4 h-4 text-blue-900" />}
              </div>

              {/* EasyPaisa */}
              <div
                onClick={() => setPaymentMethod('easypaisa')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between ${
                  paymentMethod === 'easypaisa' ? 'border-emerald-600 bg-emerald-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-xs text-slate-900">EasyPaisa Mobile Account</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Instant approval prompt on your EasyPaisa app or mobile.</p>
                </div>
                {paymentMethod === 'easypaisa' && <Check className="w-4 h-4 text-emerald-700" />}
              </div>

              {/* JazzCash */}
              <div
                onClick={() => setPaymentMethod('jazzcash')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between ${
                  paymentMethod === 'jazzcash' ? 'border-red-600 bg-red-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-red-600" />
                    <span className="font-bold text-xs text-slate-900">JazzCash Mobile Wallet</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Instant USSD MPIN push authorization or QR scan.</p>
                </div>
                {paymentMethod === 'jazzcash' && <Check className="w-4 h-4 text-red-700" />}
              </div>

              {/* Bank Transfer */}
              <div
                onClick={() => setPaymentMethod('bank_transfer')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between ${
                  paymentMethod === 'bank_transfer' ? 'border-blue-900 bg-blue-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-900" />
                    <span className="font-bold text-xs text-slate-900">Direct IBFT Bank Transfer</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Transfer from Meezan, HBL, Alfalah, Standard Chartered.</p>
                </div>
                {paymentMethod === 'bank_transfer' && <Check className="w-4 h-4 text-blue-900" />}
              </div>

              {/* Credit / Debit Card */}
              <div
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between sm:col-span-2 ${
                  paymentMethod === 'card' ? 'border-blue-900 bg-blue-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-blue-900" />
                    <span className="font-bold text-xs text-slate-900">Visa / Mastercard / UnionPay / PayPak</span>
                  </div>
                  <p className="text-[11px] text-slate-500">256-bit encrypted credit and debit card processing.</p>
                </div>
                {paymentMethod === 'card' && <Check className="w-4 h-4 text-blue-900" />}
              </div>

            </div>

            {/* Dynamic Payment Method Sub-Panel */}
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 animate-fadeIn">
              {paymentMethod === 'cod' && (
                <div className="space-y-2 text-xs text-slate-700">
                  <p className="font-bold text-blue-950 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Cash on Delivery (COD) Instructions:
                  </p>
                  <p className="leading-relaxed">
                    Please keep exact cash of <strong>{formatPrice(finalTotalPKR)}</strong> ready at the time of delivery. The TCS courier representative will provide an official Afzaal Rajput sealed invoice with royal crest upon payment.
                  </p>
                </div>
              )}

              {paymentMethod === 'easypaisa' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-xs text-emerald-900">EasyPaisa Mobile Account Details</p>
                    <span className="text-[11px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                      Instant Approval Prompt
                    </span>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your EasyPaisa Registered Mobile No.</label>
                    <input
                      type="text"
                      value={easyPaisaNumber}
                      onChange={(e) => setEasyPaisaNumber(e.target.value)}
                      placeholder="03XXXXXXXXX"
                      className="w-full p-2.5 text-xs bg-white border border-emerald-300 rounded-lg focus:outline-none focus:border-emerald-600 font-mono font-bold text-slate-900"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      You will receive an instant approval push notification on your EasyPaisa app or a USSD popup prompt on your SIM to enter your 5-digit PIN.
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === 'jazzcash' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-xs text-red-900">JazzCash Mobile Account Details</p>
                    <span className="text-[11px] text-red-700 font-bold bg-red-100 px-2 py-0.5 rounded">
                      Instant MPIN Push
                    </span>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your JazzCash Registered Mobile No.</label>
                    <input
                      type="text"
                      value={jazzCashNumber}
                      onChange={(e) => setJazzCashNumber(e.target.value)}
                      placeholder="03XXXXXXXXX"
                      className="w-full p-2.5 text-xs bg-white border border-red-300 rounded-lg focus:outline-none focus:border-red-600 font-mono font-bold text-slate-900"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      A prompt will pop up on your mobile screen requesting your 4-digit JazzCash MPIN to securely authorize the payment.
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === 'bank_transfer' && (
                <div className="space-y-3 text-xs text-slate-700">
                  <p className="font-bold text-blue-950">Official Afzaal Rajput Atelier Bank Accounts:</p>
                  
                  <div className="bg-white p-3 rounded-lg border border-slate-200 space-y-1.5 font-mono text-[11px]">
                    <div>
                      <span className="text-slate-500">Bank:</span> <strong>Meezan Bank Limited (Islamic)</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Account Title:</span> <strong>AFZAAL RAJPUT HAUTE COUTURE</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Account No:</span> <strong>02930104829104</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">IBAN:</span> <strong>PK42MEZN0002930104829104</strong>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Transaction Reference / Sender Name (Optional)</label>
                    <input
                      type="text"
                      value={bankTxnRef}
                      onChange={(e) => setBankTxnRef(e.target.value)}
                      placeholder="e.g. IBFT Ref # 984210"
                      className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-slate-700 block mb-1">Name On Card</label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-medium"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-slate-700 block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Right Column: Order Review Summary */}
        <div className="space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-display font-bold text-lg text-[#071530] border-b border-slate-100 pb-3">
              Order Review
            </h3>

            {/* Cart Items Miniature */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 text-xs">
                  <img src={item.product.images[0]} alt={item.product.title} className="w-12 h-16 object-cover rounded-lg border flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 line-clamp-1">{item.product.title}</h4>
                    <p className="text-[11px] text-slate-500">Size: {item.selectedSize} | {item.selectedColor}</p>
                    <p className="text-[11px] text-slate-500">Qty: {item.quantity}</p>
                    <p className="font-bold text-blue-900 mt-0.5">{formatPrice(item.product.pricePKR * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2 text-xs border-t border-slate-100 pt-4">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{formatPrice(cartSubtotalPKR)}</span>
              </div>

              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>VIP Patron Privilege (10%)</span>
                <span>-{formatPrice(discountPKR)}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Shipping ({shippingMethod === 'international' ? 'DHL Global' : 'TCS Pakistan'})</span>
                <span className="font-semibold text-slate-900">
                  {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                </span>
              </div>

              <div className="flex justify-between items-baseline text-base font-bold text-slate-900 pt-3 border-t border-slate-200">
                <span className="font-display">Total (PKR)</span>
                <span className="font-display text-xl text-[#071530]">
                  {formatPrice(finalTotalPKR)}
                </span>
              </div>
            </div>

            {/* Submit Order Button */}
            <button
              id="confirm-place-order-btn"
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 bg-[#071530] hover:bg-blue-950 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 group disabled:opacity-70 cursor-pointer"
            >
              <Lock className="w-4 h-4 text-amber-300" />
              <span>{isProcessing ? 'Processing Order...' : `Confirm Order (${paymentMethod.toUpperCase()})`}</span>
            </button>

            <div className="pt-2 text-[10px] text-slate-400 text-center space-y-1">
              <p className="flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                256-Bit Bank Grade Pakistani Payment Security
              </p>
              <p>Official Afzaal Rajput Atelier Lahore</p>
            </div>

          </div>

        </div>

      </form>

    </div>
  );
};
