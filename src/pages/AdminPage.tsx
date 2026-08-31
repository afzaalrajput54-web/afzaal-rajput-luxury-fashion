import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Layers, 
  Image as ImageIcon, 
  Tag, 
  Users, 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  Truck, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Lock, 
  LogOut, 
  ExternalLink, 
  RefreshCw,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Check,
  X,
  CreditCard,
  Building2,
  Sliders,
  Scissors
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product, Order, Coupon, CategoryItem, HeroBanner, StoreSettings } from '../types';

export const AdminPage: React.FC = () => {
  const {
    adminUser,
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    setCurrentPage,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    toggleProductFeatured,
    toggleProductBestseller,
    orders,
    updateOrderStatus,
    updateOrderPaymentStatus,
    deleteOrder,
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    heroBanners,
    addHeroBanner,
    updateHeroBanner,
    deleteHeroBanner,
    toggleHeroBannerStatus,
    coupons,
    addCoupon,
    updateCoupon,
    deleteCoupon,
    toggleCouponStatus,
    storeSettings,
    updateStoreSettings,
    exportProductsToCSV,
    exportOrdersToCSV,
    exportCustomersToCSV,
    formatPrice,
    showToast
  } = useShop();

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<
    'overview' | 'products' | 'orders' | 'inventory' | 'categories' | 'banners' | 'coupons' | 'customers' | 'settings'
  >('overview');

  // Login Form States
  const [loginUser, setLoginUser] = useState('afzaalrajput54@gmail.com');
  const [loginPass, setLoginPass] = useState('admin123');

  // Modals
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);

  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<HeroBanner | null>(null);

  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // Filters & Search
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Product Form State
  const [productForm, setProductForm] = useState<Partial<Product>>({
    title: '',
    slug: '',
    tagline: '',
    category: 'Sherwani',
    collection: 'Royal Heritage',
    pricePKR: 45000,
    originalPricePKR: 52000,
    images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=1200'],
    rating: 4.9,
    reviewCount: 12,
    isNew: true,
    isBestseller: false,
    featured: true,
    description: '',
    fabric: '100% Pure Handwoven Raw Silk with Pure Silk Inner Lining',
    craftsmanship: 'Handcrafted master embroidery by Lahore Heritage Artisans',
    careInstructions: 'Dry clean only with specialized couture care.',
    availableSizes: ['S', 'M', 'L', 'XL', 'Custom Bespoke'],
    colors: [{ name: 'Royal Sapphire', hex: '#00234E' }],
    inStock: true,
    stockCount: 10,
    sku: 'AR-NEW-01',
    tags: ['Groom', 'Sherwani', 'Bespoke']
  });

  // Category Form State
  const [catForm, setCatForm] = useState<Partial<CategoryItem>>({
    name: '',
    slug: '',
    filter: 'Sherwani',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
    tag: 'Haute Menswear',
    subtitle: 'Artisanal Pakistani Silhouettes',
    countDescription: '10 Exclusive Ensembles',
    isActive: true
  });

  // Banner Form State
  const [bannerForm, setBannerForm] = useState<Partial<HeroBanner>>({
    title: '',
    subtitle: '',
    category: 'Sherwani',
    pricePKR: 120000,
    tag: 'Haute Collection',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=90&w=1200',
    badge: 'Artisanal Drop',
    details: 'Master Hand-Cut • Pure Silk • Bespoke Fitting',
    isActive: true,
    order: 1
  });

  // Coupon Form State
  const [couponForm, setCouponForm] = useState<Partial<Coupon>>({
    code: '',
    discountType: 'percentage',
    discountValue: 10,
    minOrderPKR: 15000,
    maxDiscountPKR: 20000,
    expiryDate: '2026-12-31',
    isActive: true,
    description: ''
  });

  // Store Settings Form State
  const [settingsForm, setSettingsForm] = useState<StoreSettings>({ ...storeSettings });

  // Handle Admin Login Submit
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    adminLogin(loginUser, loginPass);
  };

  const handleQuickDemoLogin = () => {
    adminLogin('afzaalrajput54@gmail.com', 'admin123');
  };

  // Open Add Product Modal
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      title: '',
      slug: '',
      tagline: '',
      category: 'Sherwani',
      collection: 'Royal Heritage',
      pricePKR: 65000,
      originalPricePKR: 75000,
      images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=1200'],
      rating: 5.0,
      reviewCount: 1,
      isNew: true,
      isBestseller: false,
      featured: true,
      description: 'Masterfully tailored luxury attire sculpted from premium natural fabrics with exquisite artisanal finish.',
      fabric: 'Pure Handwoven Silk / Egyptian Cotton',
      craftsmanship: '300+ Hours of Master Handcrafting in Lahore',
      careInstructions: 'Dry clean only with specialized couture care.',
      availableSizes: ['S', 'M', 'L', 'XL', 'Custom Bespoke'],
      colors: [{ name: 'Royal Blue', hex: '#00234E' }],
      inStock: true,
      stockCount: 8,
      sku: `AR-${Math.floor(100 + Math.random() * 900)}`,
      tags: ['Couture', 'Handcrafted', 'Bespoke']
    });
    setIsProductModalOpen(true);
  };

  // Open Edit Product Modal
  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({ ...prod });
    setIsProductModalOpen(true);
  };

  // Save Product Form
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.title || !productForm.pricePKR) {
      showToast('Please provide a title and price', 'warning');
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
    } else {
      addProduct(productForm as Omit<Product, 'id'>);
    }
    setIsProductModalOpen(false);
  };

  // Open Add Category
  const handleOpenAddCategory = () => {
    setEditingCategory(null);
    setCatForm({
      name: '',
      slug: '',
      filter: 'Sherwani',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
      tag: 'New Collection',
      subtitle: 'Artisanal Pakistani Silhouettes',
      countDescription: '8 Exclusive Ensembles',
      isActive: true
    });
    setIsCategoryModalOpen(true);
  };

  const handleOpenEditCategory = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setCatForm({ ...cat });
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name) {
      showToast('Category name is required', 'warning');
      return;
    }
    if (editingCategory) {
      updateCategory(editingCategory.id, catForm);
    } else {
      addCategory(catForm as Omit<CategoryItem, 'id'>);
    }
    setIsCategoryModalOpen(false);
  };

  // Open Add Banner
  const handleOpenAddBanner = () => {
    setEditingBanner(null);
    setBannerForm({
      title: '',
      subtitle: '',
      category: 'Sherwani',
      pricePKR: 125000,
      tag: 'Festive Drop',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=90&w=1200',
      badge: 'Haute Edition',
      details: 'Hand-padded floating canvas • Pure silk lining',
      isActive: true,
      order: heroBanners.length + 1
    });
    setIsBannerModalOpen(true);
  };

  const handleOpenEditBanner = (ban: HeroBanner) => {
    setEditingBanner(ban);
    setBannerForm({ ...ban });
    setIsBannerModalOpen(true);
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerForm.title) {
      showToast('Banner title is required', 'warning');
      return;
    }
    if (editingBanner) {
      updateHeroBanner(editingBanner.id, bannerForm);
    } else {
      addHeroBanner(bannerForm as Omit<HeroBanner, 'id'>);
    }
    setIsBannerModalOpen(false);
  };

  // Open Add Coupon
  const handleOpenAddCoupon = () => {
    setEditingCoupon(null);
    setCouponForm({
      code: '',
      discountType: 'percentage',
      discountValue: 10,
      minOrderPKR: 10000,
      maxDiscountPKR: 15000,
      expiryDate: '2026-12-31',
      isActive: true,
      description: 'Exclusive Atelier Privilege Discount'
    });
    setIsCouponModalOpen(true);
  };

  const handleOpenEditCoupon = (coup: Coupon) => {
    setEditingCoupon(coup);
    setCouponForm({ ...coup });
    setIsCouponModalOpen(true);
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponForm.code || !couponForm.discountValue) {
      showToast('Coupon code and discount value required', 'warning');
      return;
    }
    if (editingCoupon) {
      updateCoupon(editingCoupon.id, couponForm);
    } else {
      addCoupon(couponForm as Omit<Coupon, 'id' | 'usageCount'>);
    }
    setIsCouponModalOpen(false);
  };

  // Save Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings(settingsForm);
  };

  // Calculations for Overview Dashboard
  const totalRevenuePKR = orders.reduce((acc, o) => acc + o.totalPKR, 0);
  const totalItemsSold = orders.reduce((acc, o) => acc + o.items.reduce((sum, it) => sum + it.quantity, 0), 0);
  const lowStockProducts = products.filter(p => p.stockCount <= 5);
  const filteredProducts = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(productSearch.toLowerCase()) || p.sku.toLowerCase().includes(productSearch.toLowerCase());
    const matchCategory = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    return matchSearch && matchCategory;
  });

  const filteredOrders = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(orderSearch.toLowerCase()) || 
      o.customer.fullName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.phone.includes(orderSearch);
    const matchStatus = orderStatusFilter === 'all' || o.orderStatus === orderStatusFilter;
    return matchSearch && matchStatus;
  });

  // Calculate unique patrons
  const patronsMap = new Map<string, { name: string; email: string; phone: string; city: string; totalSpent: number; ordersCount: number }>();
  orders.forEach(o => {
    const key = o.customer.email.toLowerCase();
    const existing = patronsMap.get(key);
    if (existing) {
      existing.totalSpent += o.totalPKR;
      existing.ordersCount += 1;
    } else {
      patronsMap.set(key, {
        name: o.customer.fullName,
        email: o.customer.email,
        phone: o.customer.phone,
        city: o.customer.city,
        totalSpent: o.totalPKR,
        ordersCount: 1
      });
    }
  });
  const patronsList = Array.from(patronsMap.values());

  // ----------------------------------------------------
  // IF NOT AUTHENTICATED -> RENDER REGAL ADMIN LOGIN
  // ----------------------------------------------------
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 bg-[#001736]">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-[#00234E] p-8 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
            <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center mx-auto mb-3 text-xl serif font-bold shadow-inner">
              AR
            </div>
            <h2 className="serif text-xl font-bold tracking-wider uppercase">Master Atelier Portal</h2>
            <p className="text-[11px] text-amber-300 font-semibold tracking-widest uppercase mt-1">
              Secure Administrative Gateway
            </p>
          </div>

          {/* Body Form */}
          <div className="p-8 space-y-6">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#00234E] uppercase tracking-wider block mb-1">
                  Admin Email / Username
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:border-[#00234E] text-gray-900"
                    placeholder="admin@afzaalrajput.com"
                    required
                  />
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#00234E] uppercase tracking-wider block mb-1">
                  Master Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:border-[#00234E] text-gray-900"
                    placeholder="••••••••"
                    required
                  />
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#00234E] hover:bg-[#08346E] text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>Authorize & Enter Atelier Admin</span>
              </button>
            </form>

            <div className="pt-4 border-t border-gray-100 space-y-2.5 text-center">
              <button
                onClick={handleQuickDemoLogin}
                className="w-full py-2.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs rounded-full transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>1-Click Master Admin Demo Login</span>
              </button>

              <button
                onClick={() => setCurrentPage('home')}
                className="text-xs text-gray-500 hover:text-[#00234E] font-medium transition-colors"
              >
                ← Return to Public Haute Couture Storefront
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // AUTHENTICATED ADMIN DASHBOARD
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20 font-sans">
      {/* Top Master Admin Bar */}
      <div className="bg-[#00234E] text-white px-4 sm:px-8 py-4 border-b border-white/10 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center font-bold serif text-sm">
              AR
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="serif font-bold text-base tracking-wider uppercase">
                  Afzaal Rajput Master Admin
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Live Store Synced
                </span>
              </div>
              <p className="text-[11px] text-white/70">
                Logged in as: <strong className="text-amber-300">{adminUser?.name}</strong> ({adminUser?.role})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage('home')}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold tracking-wider text-white flex items-center gap-1.5 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Live Store</span>
            </button>

            <button
              onClick={adminLogout}
              className="px-4 py-2 rounded-full bg-rose-600/80 hover:bg-rose-700 text-xs font-bold tracking-wider text-white flex items-center gap-1.5 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Navigation Tabs Pill Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none">
          {[
            { id: 'overview', label: 'Dashboard & Analytics', icon: LayoutDashboard },
            { id: 'products', label: `Products (${products.length})`, icon: Package },
            { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'inventory', label: `Stock Alerts (${lowStockProducts.length})`, icon: AlertTriangle },
            { id: 'categories', label: `Categories (${categories.length})`, icon: Layers },
            { id: 'banners', label: `Hero Banners (${heroBanners.length})`, icon: ImageIcon },
            { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag },
            { id: 'customers', label: `Patrons (${patronsList.length})`, icon: Users },
            { id: 'settings', label: 'Help Center & Shipping', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold tracking-wider whitespace-nowrap transition-all shadow-xs ${
                  isActive
                    ? 'bg-[#00234E] text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ----------------- TAB 1: OVERVIEW & ANALYTICS ----------------- */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn pt-4">
            {/* Top KPI Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Gross Revenue</p>
                  <h3 className="serif text-2xl font-bold text-[#00234E] mt-1">
                    ₨ {totalRevenuePKR.toLocaleString()}
                  </h3>
                  <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> +18.4% this month
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#00234E] flex items-center justify-center">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Consignments</p>
                  <h3 className="serif text-2xl font-bold text-[#00234E] mt-1">
                    {orders.length} Orders
                  </h3>
                  <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {orders.filter(o => o.orderStatus === 'delivered').length} Fulfilled
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6" />
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Catalog</p>
                  <h3 className="serif text-2xl font-bold text-[#00234E] mt-1">
                    {products.length} Ensembles
                  </h3>
                  <p className="text-[11px] text-blue-600 font-semibold mt-1">
                    {categories.length} Couture Categories
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Package className="w-6 h-6" />
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Low Stock Warning</p>
                  <h3 className={`serif text-2xl font-bold mt-1 ${lowStockProducts.length > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {lowStockProducts.length} Items
                  </h3>
                  <p className="text-[11px] text-gray-500 font-semibold mt-1">
                    {lowStockProducts.length > 0 ? 'Requires immediate restock' : 'All stocks healthy'}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6" />
                </div>
              </div>

            </div>

            {/* Quick Action Toolbar */}
            <div className="p-6 rounded-3xl bg-[#00234E] text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="serif font-bold text-base">Atelier Rapid Dispatch & Export Hub</h4>
                <p className="text-xs text-white/70">Export store records in CSV/Excel or manage inventory live.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2.5 rounded-full bg-white text-[#00234E] hover:bg-gray-100 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
                <button
                  onClick={exportOrdersToCSV}
                  className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>Export Orders CSV</span>
                </button>
                <button
                  onClick={exportProductsToCSV}
                  className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>Export Catalog CSV</span>
                </button>
              </div>
            </div>

            {/* Recent Orders & Category Breakdown Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Orders Stream */}
              <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <h3 className="serif font-bold text-base text-[#00234E]">Live Order Stream</h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-bold text-[#00234E] hover:underline flex items-center gap-1"
                  >
                    <span>View All Orders</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {orders.slice(0, 5).map((ord) => (
                    <div key={ord.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-[#00234E]">{ord.id}</span>
                          <span className="text-[11px] text-gray-400">• {ord.date}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            ord.orderStatus === 'delivered' ? 'bg-emerald-50 text-emerald-700' :
                            ord.orderStatus === 'dispatched' ? 'bg-blue-50 text-blue-700' :
                            'bg-amber-50 text-amber-700'
                          }`}>
                            {ord.orderStatus}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">
                          {ord.customer.fullName} ({ord.customer.city}) — <strong className="text-gray-900">{ord.items.length} item(s)</strong>
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-bold text-[#00234E]">₨ {ord.totalPKR.toLocaleString()}</p>
                        <span className="text-[10px] text-gray-500 font-semibold uppercase">{ord.paymentMethod}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category Inventory Share */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
                <h3 className="serif font-bold text-base text-[#00234E] pb-3 border-b border-gray-100">
                  Catalog Distribution
                </h3>

                <div className="space-y-3">
                  {categories.map((cat) => {
                    const count = products.filter(p => p.category === cat.filter).length;
                    const percent = Math.round((count / (products.length || 1)) * 100);
                    return (
                      <div key={cat.id} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-gray-700">{cat.name}</span>
                          <span className="text-[#00234E] font-bold">{count} items ({percent}%)</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div className="bg-[#00234E] h-2 rounded-full" style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setActiveTab('categories')}
                    className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-xs font-bold text-[#00234E] rounded-full transition-colors text-center"
                  >
                    Manage Categories
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ----------------- TAB 2: PRODUCTS MANAGEMENT ----------------- */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <div>
                <h2 className="serif font-bold text-xl text-[#00234E]">Artisanal Products Catalog</h2>
                <p className="text-xs text-gray-500">
                  Manage garments, prices, stock counts, luxury fabrics, and customer ratings.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={exportProductsToCSV}
                  className="px-4 py-2.5 rounded-full border border-gray-300 hover:border-[#00234E] text-xs font-bold tracking-wider text-gray-700 hover:text-[#00234E] flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>

                <button
                  onClick={handleOpenAddProduct}
                  className="px-5 py-2.5 rounded-full bg-[#00234E] hover:bg-[#08346E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <Plus className="w-4 h-4 text-amber-300" />
                  <span>Add New Product</span>
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="relative sm:col-span-2">
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search products by title, SKU, or tags..."
                  className="w-full pl-10 pr-4 py-3 text-xs bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#00234E]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              </div>

              <div>
                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="w-full py-3 px-4 text-xs bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#00234E] text-gray-700 font-semibold"
                >
                  <option value="all">All Categories</option>
                  <option value="Sherwani">Sherwani</option>
                  <option value="Prince Coat">Prince Coat</option>
                  <option value="Kurta Pajama">Kurta Pajama</option>
                  <option value="Bespoke Suits">Bespoke Suits</option>
                  <option value="Luxury Shawls">Luxury Shawls</option>
                  <option value="Waistcoats">Waistcoats</option>
                  <option value="Footwear & Accessories">Footwear & Accessories</option>
                </select>
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#00234E] text-white uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4">Garment</th>
                      <th className="py-3.5 px-4">Category & SKU</th>
                      <th className="py-3.5 px-4">Price (PKR)</th>
                      <th className="py-3.5 px-4">Inventory</th>
                      <th className="py-3.5 px-4">Badges</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredProducts.map((prod) => (
                      <tr key={prod.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={prod.images[0]}
                              alt={prod.title}
                              className="w-12 h-14 object-cover rounded-xl border border-gray-200"
                            />
                            <div>
                              <p className="font-bold text-gray-900 line-clamp-1">{prod.title}</p>
                              <p className="text-[11px] text-gray-500 line-clamp-1">{prod.fabric}</p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="font-semibold text-[#00234E]">{prod.category}</span>
                          <p className="text-[10px] text-gray-400 font-mono">{prod.sku}</p>
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="font-bold text-[#00234E]">₨ {prod.pricePKR.toLocaleString()}</span>
                          {prod.originalPricePKR && (
                            <p className="text-[10px] text-gray-400 line-through">₨ {prod.originalPricePKR.toLocaleString()}</p>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateStock(prod.id, prod.stockCount - 1)}
                              className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold"
                            >
                              -
                            </button>
                            <span className={`font-bold px-2 py-0.5 rounded ${
                              prod.stockCount <= 3 ? 'bg-rose-50 text-rose-700' : 'text-gray-900'
                            }`}>
                              {prod.stockCount}
                            </span>
                            <button
                              onClick={() => updateStock(prod.id, prod.stockCount + 1)}
                              className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => toggleProductFeatured(prod.id)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                prod.featured ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-400'
                              }`}
                            >
                              {prod.featured ? 'Featured' : 'Standard'}
                            </button>
                            <button
                              onClick={() => toggleProductBestseller(prod.id)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                prod.isBestseller ? 'bg-indigo-100 text-indigo-800' : 'bg-gray-100 text-gray-400'
                              }`}
                            >
                              {prod.isBestseller ? 'Bestseller' : 'Regular'}
                            </button>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleOpenEditProduct(prod)}
                              className="p-1.5 rounded-lg bg-blue-50 text-[#00234E] hover:bg-blue-100 transition-colors"
                              title="Edit product"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Are you sure you want to delete "${prod.title}"?`)) {
                                  deleteProduct(prod.id);
                                }
                              }}
                              className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                              title="Delete product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ----------------- TAB 3: ORDERS MANAGEMENT ----------------- */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <div>
                <h2 className="serif font-bold text-xl text-[#00234E]">Orders & Consignment Dispatch</h2>
                <p className="text-xs text-gray-500">
                  Update tailoring stages, TCS tracking numbers, payment verification, and client delivery status.
                </p>
              </div>
              <button
                onClick={exportOrdersToCSV}
                className="px-4 py-2.5 rounded-full bg-[#00234E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Export Orders (Excel/CSV)</span>
              </button>
            </div>

            {/* Search & Filter */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="relative sm:col-span-2">
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search orders by Order ID (e.g. AR-98241), Customer Name, or Phone..."
                  className="w-full pl-10 pr-4 py-3 text-xs bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#00234E]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              </div>

              <div>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="w-full py-3 px-4 text-xs bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#00234E] text-gray-700 font-semibold"
                >
                  <option value="all">All Order Stages</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="handcrafted">Tailoring in Progress</option>
                  <option value="inspected">Quality Inspected</option>
                  <option value="dispatched">Dispatched to Courier</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
              {filteredOrders.map((ord) => (
                <div key={ord.id} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#00234E] flex items-center justify-center font-bold text-xs">
                        AR
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-sm text-[#00234E]">{ord.id}</h3>
                          <span className="text-xs text-gray-400">Placed: {ord.date}</span>
                        </div>
                        <p className="text-xs text-gray-600">
                          {ord.customer.fullName} • {ord.customer.phone} • {ord.customer.city}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-xs font-bold text-[#00234E]">₨ {ord.totalPKR.toLocaleString()}</span>
                        <p className="text-[10px] text-gray-500 font-semibold uppercase">{ord.paymentMethod}</p>
                      </div>

                      <select
                        value={ord.orderStatus}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as any)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-full border focus:outline-none ${
                          ord.orderStatus === 'delivered' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                          ord.orderStatus === 'dispatched' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                          'bg-amber-50 text-amber-800 border-amber-300'
                        }`}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="handcrafted">Tailoring in Progress</option>
                        <option value="inspected">Quality Inspected</option>
                        <option value="dispatched">Dispatched (TCS)</option>
                        <option value="delivered">Delivered</option>
                      </select>

                      <button
                        onClick={() => setSelectedOrderDetails(ord)}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-[#00234E] text-xs font-bold rounded-full transition-colors"
                      >
                        Details
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm(`Delete order #${ord.id}?`)) {
                            deleteOrder(ord.id);
                          }
                        }}
                        className="p-1.5 text-gray-400 hover:text-rose-600 rounded-full transition-colors"
                        title="Delete order"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Items snapshot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 p-2 bg-gray-50 rounded-2xl border border-gray-100 text-xs">
                        <img
                          src={it.product.images[0]}
                          alt={it.product.title}
                          className="w-10 h-12 object-cover rounded-lg"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 truncate">{it.product.title}</p>
                          <p className="text-[11px] text-gray-500">
                            Size: {it.selectedSize} • Qty: {it.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tracking info row */}
                  <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#00234E]" />
                      <span>{ord.courier}: <strong>{ord.trackingNumber}</strong></span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Payment Status: <strong className="text-emerald-700 uppercase">{ord.paymentStatus}</strong></span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------- TAB 4: INVENTORY & STOCK ALERTS ----------------- */}
        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="serif font-bold text-xl text-[#00234E]">Real-Time Stock & Atelier Inventory</h2>
                <p className="text-xs text-gray-500">
                  Quick restock tool, stock threshold alerts, and instant online inventory status controls.
                </p>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 font-bold text-xs border border-rose-200">
                {lowStockProducts.length} Items Below Safe Threshold
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className={`bg-white rounded-3xl border p-5 shadow-xs space-y-4 ${
                    prod.stockCount <= 3 ? 'border-rose-300 bg-rose-50/20' : 'border-gray-200'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="w-16 h-20 object-cover rounded-2xl border border-gray-200"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-[#00234E] uppercase tracking-wider">{prod.category}</span>
                      <h4 className="font-bold text-xs text-gray-900 truncate">{prod.title}</h4>
                      <p className="text-[11px] text-gray-400 font-mono">{prod.sku}</p>
                      <p className="text-xs font-bold text-[#00234E] mt-1">₨ {prod.pricePKR.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase">Current Inventory</p>
                      <p className={`text-base font-bold ${prod.stockCount <= 3 ? 'text-rose-600' : 'text-emerald-700'}`}>
                        {prod.stockCount} units {prod.stockCount === 0 && '(OUT OF STOCK)'}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateStock(prod.id, prod.stockCount + 5)}
                        className="px-2.5 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg text-xs font-bold text-gray-800"
                      >
                        +5
                      </button>
                      <button
                        onClick={() => updateStock(prod.id, prod.stockCount + 10)}
                        className="px-2.5 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg text-xs font-bold text-gray-800"
                      >
                        +10
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------- TAB 5: CATEGORIES MANAGEMENT ----------------- */}
        {activeTab === 'categories' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <div>
                <h2 className="serif font-bold text-xl text-[#00234E]">Couture Categories & Lookbooks</h2>
                <p className="text-xs text-gray-500">
                  Manage categories shown in the navigation bar, shop filters, and collection cards.
                </p>
              </div>
              <button
                onClick={handleOpenAddCategory}
                className="px-5 py-2.5 rounded-full bg-[#00234E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Create New Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <div key={cat.id} className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs flex flex-col justify-between">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#00234E]/80 via-transparent to-transparent flex items-end p-4">
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest border border-white/30">
                        {cat.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="serif font-bold text-base text-[#00234E]">{cat.name}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{cat.subtitle}</p>
                      <p className="text-[11px] text-amber-700 font-semibold mt-1">{cat.countDescription}</p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gray-400">Filter: {cat.filter || 'All'}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenEditCategory(cat)}
                          className="p-1.5 bg-blue-50 text-[#00234E] rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete category "${cat.name}"?`)) {
                              deleteCategory(cat.id);
                            }
                          }}
                          className="p-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------- TAB 6: HERO BANNERS MANAGEMENT ----------------- */}
        {activeTab === 'banners' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <div>
                <h2 className="serif font-bold text-xl text-[#00234E]">Homepage Hero Slides & Masterpieces</h2>
                <p className="text-xs text-gray-500">
                  Control the prominent hero carousel and "Explore Masterpiece Ensembles" tabs.
                </p>
              </div>
              <button
                onClick={handleOpenAddBanner}
                className="px-5 py-2.5 rounded-full bg-[#00234E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Add Hero Slide</span>
              </button>
            </div>

            <div className="space-y-4">
              {heroBanners.map((ban, idx) => (
                <div key={ban.id} className="bg-white rounded-3xl border border-gray-200 p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-5">
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <img
                      src={ban.image}
                      alt={ban.title}
                      className="w-20 h-24 object-cover rounded-2xl border border-gray-200 flex-shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#00234E] text-[10px] font-bold uppercase">
                          Slide #{idx + 1}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold">
                          {ban.badge}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ban.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-400'
                        }`}>
                          {ban.isActive ? 'Active Live' : 'Hidden'}
                        </span>
                      </div>
                      <h3 className="serif font-bold text-base text-[#00234E]">{ban.title}</h3>
                      <p className="text-xs text-gray-600 line-clamp-1">{ban.subtitle}</p>
                      <p className="text-xs font-bold text-[#00234E]">₨ {ban.pricePKR.toLocaleString()} • Tag: {ban.tag}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                    <button
                      onClick={() => toggleHeroBannerStatus(ban.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        ban.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {ban.isActive ? 'Hide Slide' : 'Make Active'}
                    </button>
                    <button
                      onClick={() => handleOpenEditBanner(ban)}
                      className="p-2 bg-blue-50 text-[#00234E] rounded-full hover:bg-blue-100 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete hero slide "${ban.title}"?`)) {
                          deleteHeroBanner(ban.id);
                        }
                      }}
                      className="p-2 bg-rose-50 text-rose-600 rounded-full hover:bg-rose-100 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------- TAB 7: COUPONS & DISCOUNTS ----------------- */}
        {activeTab === 'coupons' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <div>
                <h2 className="serif font-bold text-xl text-[#00234E]">Coupons & Aristocrat Vouchers</h2>
                <p className="text-xs text-gray-500">
                  Create discount codes for festive campaigns, wedding seasons, and VIP clients.
                </p>
              </div>
              <button
                onClick={handleOpenAddCoupon}
                className="px-5 py-2.5 rounded-full bg-[#00234E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>Create New Coupon</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {coupons.map((coup) => (
                <div key={coup.id} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-base font-black text-[#00234E] bg-blue-50 border border-blue-200 px-3 py-1 rounded-xl">
                        {coup.code}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        coup.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {coup.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 font-medium">{coup.description}</p>

                    <div className="p-3 bg-gray-50 rounded-2xl space-y-1 text-xs text-gray-700">
                      <div className="flex justify-between">
                        <span>Discount:</span>
                        <strong className="text-[#00234E]">
                          {coup.discountType === 'percentage' ? `${coup.discountValue}% OFF` : `₨ ${coup.discountValue.toLocaleString()} Flat`}
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Min Order:</span>
                        <strong>₨ {coup.minOrderPKR.toLocaleString()}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Expiry Date:</span>
                        <strong>{coup.expiryDate}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Times Redeemed:</span>
                        <strong>{coup.usageCount} times</strong>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => toggleCouponStatus(coup.id)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full transition-colors ${
                        coup.isActive ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      {coup.isActive ? 'Deactivate' : 'Activate'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEditCoupon(coup)}
                        className="p-1.5 bg-blue-50 text-[#00234E] rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete coupon "${coup.code}"?`)) {
                            deleteCoupon(coup.id);
                          }
                        }}
                        className="p-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------- TAB 8: CUSTOMERS DIRECTORY ----------------- */}
        {activeTab === 'customers' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <div>
                <h2 className="serif font-bold text-xl text-[#00234E]">Aristocrat Patrons & Client Directory</h2>
                <p className="text-xs text-gray-500">
                  Total client database with order history, contact details, and cumulative bespoke spend.
                </p>
              </div>
              <button
                onClick={exportCustomersToCSV}
                className="px-4 py-2.5 rounded-full bg-[#00234E] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Export Patrons (CSV)</span>
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#00234E] text-white uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4">Patron Name</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">City</th>
                    <th className="py-3.5 px-4">Consignments</th>
                    <th className="py-3.5 px-4">Total Spend (PKR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {patronsList.map((pat, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#00234E] text-white flex items-center justify-center font-bold text-xs">
                            {pat.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{pat.name}</p>
                            <span className="text-[10px] text-amber-700 font-semibold">Aristocrat Patron</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#00234E]">{pat.phone}</p>
                        <p className="text-[11px] text-gray-400">{pat.email}</p>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-gray-700">
                        {pat.city}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-gray-900">
                        {pat.ordersCount} Order(s)
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#00234E]">
                        ₨ {pat.totalSpent.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ----------------- TAB 9: SETTINGS & HELP CENTER ----------------- */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fadeIn pt-4">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
              <h2 className="serif font-bold text-xl text-[#00234E]">Atelier Help Center & Delivery Settings</h2>
              <p className="text-xs text-gray-500">
                Update live store contact lines, WhatsApp concierge numbers, flagship addresses, and nationwide delivery charges.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-6">
              
              {/* Contact & Support Settings */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
                <h3 className="serif font-bold text-base text-[#00234E] pb-2 border-b border-gray-100 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Help Center & Concierge Lines</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Official Telephone Line</label>
                    <input
                      type="text"
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">WhatsApp Concierge Number</label>
                    <input
                      type="text"
                      value={settingsForm.whatsappNumber}
                      onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Client Care Email</label>
                    <input
                      type="email"
                      value={settingsForm.supportEmail}
                      onChange={(e) => setSettingsForm({ ...settingsForm, supportEmail: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Lahore Flagship Atelier Address</label>
                    <input
                      type="text"
                      value={settingsForm.addressLahore}
                      onChange={(e) => setSettingsForm({ ...settingsForm, addressLahore: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Karachi Bridal Lounge Address</label>
                    <input
                      type="text"
                      value={settingsForm.addressKarachi}
                      onChange={(e) => setSettingsForm({ ...settingsForm, addressKarachi: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Islamabad Salon Address</label>
                    <input
                      type="text"
                      value={settingsForm.addressIslamabad}
                      onChange={(e) => setSettingsForm({ ...settingsForm, addressIslamabad: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Delivery & Shipping Settings */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
                <h3 className="serif font-bold text-base text-[#00234E] pb-2 border-b border-gray-100 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>Nationwide Delivery & Shipping Rules</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Standard Delivery Fee (PKR)</label>
                    <input
                      type="number"
                      value={settingsForm.standardDeliveryFeePKR}
                      onChange={(e) => setSettingsForm({ ...settingsForm, standardDeliveryFeePKR: Number(e.target.value) })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Express VIP Delivery Fee (PKR)</label>
                    <input
                      type="number"
                      value={settingsForm.expressDeliveryFeePKR}
                      onChange={(e) => setSettingsForm({ ...settingsForm, expressDeliveryFeePKR: Number(e.target.value) })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Free Shipping Order Threshold (PKR)</label>
                    <input
                      type="number"
                      value={settingsForm.freeShippingThresholdPKR}
                      onChange={(e) => setSettingsForm({ ...settingsForm, freeShippingThresholdPKR: Number(e.target.value) })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Standard Delivery Timeline Text</label>
                    <input
                      type="text"
                      value={settingsForm.estimatedDaysStandard}
                      onChange={(e) => setSettingsForm({ ...settingsForm, estimatedDaysStandard: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Express VIP Delivery Timeline Text</label>
                    <input
                      type="text"
                      value={settingsForm.estimatedDaysExpress}
                      onChange={(e) => setSettingsForm({ ...settingsForm, estimatedDaysExpress: e.target.value })}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Announcement Bar Banner Message</label>
                  <input
                    type="text"
                    value={settingsForm.announcementText}
                    onChange={(e) => setSettingsForm({ ...settingsForm, announcementText: e.target.value })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl focus:border-[#00234E]"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#00234E] hover:bg-[#08346E] text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-lg transition-all active:scale-95 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-300" />
                  <span>Save & Apply Settings Live to Website</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>

      {/* ---------------------------------------------------- */}
      {/* MODAL: ADD / EDIT PRODUCT */}
      {/* ---------------------------------------------------- */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="serif font-bold text-lg text-[#00234E]">
                {editingProduct ? 'Edit Haute Garment' : 'Add New Garment to Atelier'}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="p-1 rounded-full text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Garment Title *</label>
                <input
                  type="text"
                  value={productForm.title}
                  onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                  placeholder="e.g. Royal Sovereign Zardozi Sherwani"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Couture Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  >
                    <option value="Sherwani">Sherwani</option>
                    <option value="Prince Coat">Prince Coat</option>
                    <option value="Kurta Pajama">Kurta Pajama</option>
                    <option value="Bespoke Suits">Bespoke Suits</option>
                    <option value="Luxury Shawls">Luxury Shawls</option>
                    <option value="Waistcoats">Waistcoats</option>
                    <option value="Footwear & Accessories">Footwear & Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Collection</label>
                  <select
                    value={productForm.collection}
                    onChange={(e) => setProductForm({ ...productForm, collection: e.target.value as any })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  >
                    <option value="Royal Heritage">Royal Heritage</option>
                    <option value="Noor-e-Khaas">Noor-e-Khaas</option>
                    <option value="Imperial Velvet">Imperial Velvet</option>
                    <option value="Modern Aristocrat">Modern Aristocrat</option>
                    <option value="Elysian Festive">Elysian Festive</option>
                    <option value="Summer Silk">Summer Silk</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Price (PKR) *</label>
                  <input
                    type="number"
                    value={productForm.pricePKR}
                    onChange={(e) => setProductForm({ ...productForm, pricePKR: Number(e.target.value) })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Original Price (PKR)</label>
                  <input
                    type="number"
                    value={productForm.originalPricePKR}
                    onChange={(e) => setProductForm({ ...productForm, originalPricePKR: Number(e.target.value) })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Stock Count</label>
                  <input
                    type="number"
                    value={productForm.stockCount}
                    onChange={(e) => setProductForm({ ...productForm, stockCount: Number(e.target.value) })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Image URL (High-Res)</label>
                <input
                  type="text"
                  value={productForm.images?.[0] || ''}
                  onChange={(e) => setProductForm({ ...productForm, images: [e.target.value] })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Fabric Specifications</label>
                <input
                  type="text"
                  value={productForm.fabric || ''}
                  onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                  placeholder="e.g. 100% Pure Italian Micro-Velvet (650 GSM)"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Garment Description</label>
                <textarea
                  value={productForm.description || ''}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  rows={3}
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#00234E]"
                  />
                  <span>Mark as Featured Product</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isBestseller}
                    onChange={(e) => setProductForm({ ...productForm, isBestseller: e.target.checked })}
                    className="w-4 h-4 accent-[#00234E]"
                  />
                  <span>Mark as Bestseller</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#00234E] hover:bg-[#08346E] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  {editingProduct ? 'Update Product' : 'Add to Catalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* MODAL: ADD / EDIT CATEGORY */}
      {/* ---------------------------------------------------- */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="serif font-bold text-lg text-[#00234E]">
                {editingCategory ? 'Edit Category' : 'Create New Category'}
              </h3>
              <button onClick={() => setIsCategoryModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Category Name *</label>
                <input
                  type="text"
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="e.g. Pure Silk Sherwanis"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Tagline / Subtitle</label>
                <input
                  type="text"
                  value={catForm.subtitle}
                  onChange={(e) => setCatForm({ ...catForm, subtitle: e.target.value })}
                  placeholder="e.g. Imperial Zardozi on Pure Raw Silk"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Image URL</label>
                <input
                  type="text"
                  value={catForm.image}
                  onChange={(e) => setCatForm({ ...catForm, image: e.target.value })}
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#00234E] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* MODAL: ADD / EDIT HERO BANNER */}
      {/* ---------------------------------------------------- */}
      {isBannerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="serif font-bold text-lg text-[#00234E]">
                {editingBanner ? 'Edit Hero Banner Slide' : 'Add New Hero Slide'}
              </h3>
              <button onClick={() => setIsBannerModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBanner} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Headline Title *</label>
                <input
                  type="text"
                  value={bannerForm.title}
                  onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                  placeholder="e.g. Midnight Velvet Prince Coat"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Subtitle / Craftsmanship Summary</label>
                <input
                  type="text"
                  value={bannerForm.subtitle}
                  onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                  placeholder="e.g. Imperial Italian Micro-Velvet with Hand-Carved Brass Monogram Crests"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Price (PKR)</label>
                  <input
                    type="number"
                    value={bannerForm.pricePKR}
                    onChange={(e) => setBannerForm({ ...bannerForm, pricePKR: Number(e.target.value) })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={bannerForm.badge}
                    onChange={(e) => setBannerForm({ ...bannerForm, badge: e.target.value })}
                    placeholder="e.g. Haute Velvet Edition"
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Hero Image URL</label>
                <input
                  type="text"
                  value={bannerForm.image}
                  onChange={(e) => setBannerForm({ ...bannerForm, image: e.target.value })}
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsBannerModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#00234E] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  Save Hero Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* MODAL: ADD / EDIT COUPON */}
      {/* ---------------------------------------------------- */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="serif font-bold text-lg text-[#00234E]">
                {editingCoupon ? 'Edit Coupon Voucher' : 'Create New Voucher'}
              </h3>
              <button onClick={() => setIsCouponModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCoupon} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Coupon Code (e.g. ARVIP10) *</label>
                <input
                  type="text"
                  value={couponForm.code}
                  onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
                  placeholder="ROYAL20"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl font-mono uppercase"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Discount Type</label>
                  <select
                    value={couponForm.discountType}
                    onChange={(e) => setCouponForm({ ...couponForm, discountType: e.target.value as any })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  >
                    <option value="percentage">Percentage (% OFF)</option>
                    <option value="flat">Flat PKR Amount Off</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Value ({couponForm.discountType === 'percentage' ? '%' : 'PKR'}) *
                  </label>
                  <input
                    type="number"
                    value={couponForm.discountValue}
                    onChange={(e) => setCouponForm({ ...couponForm, discountValue: Number(e.target.value) })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Min Order (PKR)</label>
                  <input
                    type="number"
                    value={couponForm.minOrderPKR}
                    onChange={(e) => setCouponForm({ ...couponForm, minOrderPKR: Number(e.target.value) })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={couponForm.expiryDate}
                    onChange={(e) => setCouponForm({ ...couponForm, expiryDate: e.target.value })}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Voucher Description</label>
                <input
                  type="text"
                  value={couponForm.description}
                  onChange={(e) => setCouponForm({ ...couponForm, description: e.target.value })}
                  placeholder="e.g. 15% Royal Patron Wedding Discount"
                  className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsCouponModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#00234E] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* MODAL: ORDER DETAILS & TIMELINE */}
      {/* ---------------------------------------------------- */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="serif font-bold text-lg text-[#00234E]">
                  Consignment #{selectedOrderDetails.id}
                </h3>
                <p className="text-xs text-gray-400">Placed on {selectedOrderDetails.date}</p>
              </div>
              <button onClick={() => setSelectedOrderDetails(null)} className="p-1 text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Customer Profile */}
              <div className="p-4 bg-gray-50 rounded-2xl space-y-1.5">
                <p className="font-bold text-[#00234E] uppercase text-[10px] tracking-wider">Client & Delivery Details</p>
                <p className="text-sm font-bold text-gray-900">{selectedOrderDetails.customer.fullName}</p>
                <p className="text-gray-600">Phone: {selectedOrderDetails.customer.phone}</p>
                <p className="text-gray-600">Email: {selectedOrderDetails.customer.email}</p>
                <p className="text-gray-600">Address: {selectedOrderDetails.customer.address}, {selectedOrderDetails.customer.city}</p>
              </div>

              {/* Items List */}
              <div className="space-y-2">
                <p className="font-bold text-[#00234E] uppercase text-[10px] tracking-wider">Ordered Garments</p>
                {selectedOrderDetails.items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <img
                        src={it.product.images[0]}
                        alt={it.product.title}
                        className="w-10 h-12 object-cover rounded-lg"
                      />
                      <div>
                        <p className="font-bold text-gray-900">{it.product.title}</p>
                        <p className="text-gray-500">Size: {it.selectedSize} | Color: {it.selectedColor}</p>
                      </div>
                    </div>
                    <span className="font-bold text-[#00234E]">
                      ₨ {(it.product.pricePKR * it.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="p-4 bg-blue-50/60 rounded-2xl space-y-1.5 font-medium text-gray-800">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₨ {selectedOrderDetails.subtotalPKR.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>₨ {selectedOrderDetails.shippingPKR.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#00234E] font-bold text-sm pt-1 border-t border-blue-200">
                  <span>Total Amount:</span>
                  <span>₨ {selectedOrderDetails.totalPKR.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="px-6 py-2.5 bg-[#00234E] text-white rounded-full text-xs font-bold uppercase tracking-wider"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
