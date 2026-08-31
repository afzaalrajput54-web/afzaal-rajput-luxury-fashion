import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  User as UserIcon, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Phone, 
  Truck, 
  Clock,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { useShop, Currency } from '../context/ShopContext';
import { PageType } from '../types';

export const Navbar: React.FC = () => {
  const { 
    currentPage, 
    setCurrentPage, 
    cartCount, 
    setIsCartDrawerOpen, 
    wishlist, 
    user, 
    currency, 
    setCurrency, 
    setSelectedCategoryFilter,
    searchQuery,
    setSearchQuery,
    products,
    navigateToProduct,
    storeSettings,
    isAdminAuthenticated
  } = useShop();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  const categories = [
    { name: 'All Collections', filter: null },
    { name: 'Embroidered Sherwanis', filter: 'Sherwani' },
    { name: 'Velvet Prince Coats', filter: 'Prince Coat' },
    { name: 'Egyptian Cotton Kurtas', filter: 'Kurta Pajama' },
    { name: 'Bespoke 3-Piece Suits', filter: 'Bespoke Suits' },
    { name: 'Pashmina & Silk Shawls', filter: 'Luxury Shawls' },
    { name: 'Hand-Quilted Waistcoats', filter: 'Waistcoats' },
    { name: 'Handmade Velvet Khussas', filter: 'Footwear & Accessories' },
  ];

  const searchResults = searchQuery.trim().length > 1
    ? products.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  const handleNav = (page: PageType, categoryFilter?: string | null) => {
    if (categoryFilter !== undefined) {
      setSelectedCategoryFilter(categoryFilter);
    }
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    setIsShopDropdownOpen(false);
    setIsSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-[#00234E] text-white py-2 px-4 text-[11px] font-medium tracking-widest uppercase border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-amber-300 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              ROYAL ATELIER
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="text-white/80 normal-case tracking-normal text-xs font-normal truncate max-w-md">
              {storeSettings.announcementText}
            </span>
          </div>

          <div className="flex items-center gap-4 text-white/80 text-xs">
            <div className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3 h-3 text-amber-400" />
              <span className="font-sans normal-case tracking-normal">VIP Concierge: {storeSettings.phone}</span>
            </div>

            {/* Admin Portal Quick Access */}
            <button
              id="top-admin-portal-btn"
              onClick={() => handleNav('admin')}
              className={`flex items-center gap-1.5 text-xs py-0.5 px-2.5 rounded-full transition-all border ${
                isAdminAuthenticated 
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40 font-bold' 
                  : 'bg-white/10 hover:bg-white/20 text-amber-300 border-amber-300/30'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAdminAuthenticated ? 'Admin Panel (Active)' : 'Admin Login'}</span>
            </button>

            {/* Currency Selector */}
            <div className="relative">
              <button
                id="currency-selector-btn"
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 hover:text-white transition-colors py-0.5 px-2 rounded-sm bg-white/10 border border-white/20 text-[11px] font-bold tracking-wider"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-28 bg-[#00234E] border border-white/20 rounded shadow-xl py-1 z-50">
                  {(['PKR', 'USD', 'AED', 'GBP'] as Currency[]).map((cur) => (
                    <button
                      key={cur}
                      onClick={() => {
                        setCurrency(cur);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs hover:bg-white/10 transition-colors flex items-center justify-between ${
                        currency === cur ? 'text-amber-300 font-bold' : 'text-white/80'
                      }`}
                    >
                      <span>{cur}</span>
                      <span className="text-white/50 text-[10px]">
                        {cur === 'PKR' ? '₨' : cur === 'USD' ? '$' : cur === 'AED' ? 'AED' : '£'}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Order Tracking quick link */}
            <button
              id="top-track-order-btn"
              onClick={() => handleNav('tracking')}
              className="flex items-center gap-1 text-white/80 hover:text-white transition-colors text-xs normal-case tracking-normal"
            >
              <Truck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Track Order</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Mobile Menu Trigger */}
            <div className="flex items-center lg:hidden">
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#00234E] hover:border-[#00234E] hover:bg-gray-50 focus:outline-none transition-all"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {/* Brand Logo & Monogram */}
            <div className="flex-1 lg:flex-none text-center lg:text-left flex items-center justify-center lg:justify-start">
              <button
                id="brand-logo-btn"
                onClick={() => handleNav('home')}
                className="group flex flex-col items-center lg:items-start text-left focus:outline-none transition-transform hover:scale-[1.01]"
              >
                <div className="text-2xl font-bold serif tracking-tighter text-[#00234E] flex items-center gap-1.5">
                  <span>AFZAAL RAJPUT</span>
                </div>
                <span className="text-[9px] tracking-[0.3em] text-[#00234E]/60 font-semibold uppercase">
                  HAUTE COUTURE & BESPOKE
                </span>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8 text-[11px] font-bold tracking-widest uppercase text-[#00234E]">
              <button
                id="nav-home-btn"
                onClick={() => handleNav('home')}
                className={`relative py-1 transition-all ${
                  currentPage === 'home' 
                    ? 'text-[#00234E]' 
                    : 'text-[#00234E]/70 hover:text-[#00234E]'
                }`}
              >
                <span>Home</span>
                {currentPage === 'home' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00234E] rounded-full animate-fadeIn" />
                )}
              </button>

              {/* Shop with Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsShopDropdownOpen(true)}
                onMouseLeave={() => setIsShopDropdownOpen(false)}
              >
                <button
                  id="nav-shop-btn"
                  onClick={() => handleNav('shop')}
                  className={`flex items-center gap-1.5 relative py-1 transition-all ${
                    currentPage === 'shop' || currentPage === 'product-details' 
                      ? 'text-[#00234E]' 
                      : 'text-[#00234E]/70 hover:text-[#00234E]'
                  }`}
                >
                  <span>Collections</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isShopDropdownOpen ? 'rotate-180' : ''}`} />
                  {(currentPage === 'shop' || currentPage === 'product-details') && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00234E] rounded-full animate-fadeIn" />
                  )}
                </button>

                {isShopDropdownOpen && (
                  <div className="absolute top-full left-0 w-72 bg-white/95 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl p-3 z-50 animate-fadeIn">
                    <div className="px-3 py-1.5 text-[10px] font-bold text-[#00234E]/50 uppercase tracking-[0.2em] border-b border-gray-100 mb-1 flex items-center justify-between">
                      <span>Haute Categories</span>
                      <Sparkles className="w-3 h-3 text-amber-500" />
                    </div>
                    {categories.map((cat, idx) => (
                      <button
                        key={idx}
                        id={`shop-category-${idx}`}
                        onClick={() => handleNav('shop', cat.filter)}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#00234E] hover:bg-[#00234E] hover:text-white transition-all flex items-center justify-between group"
                      >
                        <span className="font-medium group-hover:translate-x-1 transition-transform">{cat.name}</span>
                        <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                id="nav-about-btn"
                onClick={() => handleNav('about')}
                className={`relative py-1 transition-all ${
                  currentPage === 'about' 
                    ? 'text-[#00234E]' 
                    : 'text-[#00234E]/70 hover:text-[#00234E]'
                }`}
              >
                <span>About Atelier</span>
                {currentPage === 'about' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00234E] rounded-full animate-fadeIn" />
                )}
              </button>

              <button
                id="nav-tracking-btn"
                onClick={() => handleNav('tracking')}
                className={`relative py-1 transition-all ${
                  currentPage === 'tracking' 
                    ? 'text-[#00234E]' 
                    : 'text-[#00234E]/70 hover:text-[#00234E]'
                }`}
              >
                <span>Track Order</span>
                {currentPage === 'tracking' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00234E] rounded-full animate-fadeIn" />
                )}
              </button>

              <button
                id="nav-contact-btn"
                onClick={() => handleNav('contact')}
                className={`relative py-1 transition-all ${
                  currentPage === 'contact' 
                    ? 'text-[#00234E]' 
                    : 'text-[#00234E]/70 hover:text-[#00234E]'
                }`}
              >
                <span>Contact & Ateliers</span>
                {currentPage === 'contact' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00234E] rounded-full animate-fadeIn" />
                )}
              </button>
            </div>

            {/* Right Action Icons (Search, Wishlist, User, Bag) */}
            <div className="flex items-center space-x-3 sm:space-x-4 text-[#00234E]">
              
              {/* Search Toggle */}
              <div className="relative">
                <button
                  id="nav-search-btn"
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={`w-10 h-10 rounded-full border transition-all flex items-center justify-center ${
                    isSearchOpen 
                      ? 'bg-[#00234E] text-white border-[#00234E]' 
                      : 'border-gray-200 text-[#00234E] hover:border-[#00234E] hover:bg-gray-50'
                  }`}
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                </button>

                {isSearchOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white/95 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl p-4 z-50 animate-fadeIn">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search Sherwanis, Kurtas, Fabrics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-8 py-2.5 text-xs bg-gray-50/80 border border-gray-200 text-[#00234E] rounded-xl focus:outline-none focus:border-[#00234E] focus:bg-white"
                        autoFocus
                      />
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      {searchQuery && (
                        <button 
                          onClick={() => setSearchQuery('')}
                          className="absolute right-2.5 top-3 text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Search Results Dropdown */}
                    {searchResults.length > 0 && (
                      <div className="mt-3 divide-y divide-gray-100 max-h-64 overflow-y-auto">
                        {searchResults.map((prod) => (
                          <button
                            key={prod.id}
                            onClick={() => {
                              navigateToProduct(prod.id);
                              setIsSearchOpen(false);
                            }}
                            className="w-full text-left p-2.5 rounded-xl hover:bg-gray-50 flex items-center gap-3 transition-colors"
                          >
                            <img src={prod.images[0]} alt={prod.title} className="w-11 h-11 object-cover rounded-lg" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-[#00234E] truncate">{prod.title}</p>
                              <p className="text-[11px] text-[#00234E] font-bold">₨ {prod.pricePKR.toLocaleString()}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchQuery.trim().length > 1 && searchResults.length === 0 && (
                      <p className="text-xs text-gray-500 py-3 text-center">No couture pieces found matching "{searchQuery}"</p>
                    )}
                  </div>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                id="nav-wishlist-btn"
                onClick={() => {
                  if (user) {
                    handleNav('dashboard');
                  } else {
                    handleNav('auth');
                  }
                }}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#00234E] hover:bg-gray-50 transition-all relative"
                aria-label="Wishlist"
              >
                <Heart className="w-4 h-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#00234E] text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Account / User Login */}
              <button
                id="nav-user-account-btn"
                onClick={() => {
                  if (user) {
                    handleNav('dashboard');
                  } else {
                    handleNav('auth');
                  }
                }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full border border-gray-200 hover:border-[#00234E] text-xs font-bold tracking-wider text-[#00234E] hover:bg-gray-50 transition-all"
                aria-label="Account"
              >
                <UserIcon className="w-3.5 h-3.5" />
                {user ? (
                  <span className="truncate max-w-[80px]">{user.name.split(' ')[0]}</span>
                ) : (
                  <span>Sign In</span>
                )}
              </button>

              {/* Cart Button */}
              <button
                id="nav-cart-btn"
                onClick={() => setIsCartDrawerOpen(true)}
                className="bg-[#00234E] text-white px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-opacity-95 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
                <span>Bag ({cartCount})</span>
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
            <div className="py-2 border-b border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Navigation</p>
              <button
                onClick={() => handleNav('home')}
                className={`block w-full text-left py-2 text-sm font-semibold ${currentPage === 'home' ? 'text-blue-900' : 'text-slate-700'}`}
              >
                Home
              </button>
              <button
                onClick={() => handleNav('shop')}
                className={`block w-full text-left py-2 text-sm font-semibold ${currentPage === 'shop' ? 'text-blue-900' : 'text-slate-700'}`}
              >
                All Collections & Shop
              </button>
              <button
                onClick={() => handleNav('about')}
                className={`block w-full text-left py-2 text-sm font-semibold ${currentPage === 'about' ? 'text-blue-900' : 'text-slate-700'}`}
              >
                About Atelier
              </button>
              <button
                onClick={() => handleNav('tracking')}
                className={`block w-full text-left py-2 text-sm font-semibold ${currentPage === 'tracking' ? 'text-blue-900' : 'text-slate-700'}`}
              >
                Track Your Order
              </button>
              <button
                onClick={() => handleNav('contact')}
                className={`block w-full text-left py-2 text-sm font-semibold ${currentPage === 'contact' ? 'text-blue-900' : 'text-slate-700'}`}
              >
                Contact & Ateliers
              </button>
              <button
                onClick={() => handleNav('faq')}
                className={`block w-full text-left py-2 text-sm font-semibold ${currentPage === 'faq' ? 'text-blue-900' : 'text-slate-700'}`}
              >
                FAQs & Custom Sizing
              </button>
              <button
                onClick={() => handleNav('privacy')}
                className={`block w-full text-left py-2 text-sm font-semibold ${currentPage === 'privacy' ? 'text-blue-900' : 'text-slate-700'}`}
              >
                Privacy & Terms
              </button>
            </div>

            <div className="pt-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Couture Categories</p>
              <div className="grid grid-cols-2 gap-1.5">
                {categories.slice(1).map((cat, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNav('shop', cat.filter)}
                    className="text-left px-2.5 py-1.5 text-xs bg-slate-50 hover:bg-blue-50 text-slate-700 rounded transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{user.name}</p>
                    <p className="text-[10px] text-amber-600 font-semibold">{user.membershipTier}</p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => handleNav('auth')}
                  className="w-full py-2 bg-blue-900 text-white text-xs font-bold rounded-lg"
                >
                  Sign In / Register
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
