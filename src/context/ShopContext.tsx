import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  Order, 
  User, 
  PageType, 
  Measurements, 
  Address,
  Coupon,
  StoreSettings,
  HeroBanner,
  CategoryItem,
  AdminUser
} from '../types';
import { 
  INITIAL_PRODUCTS, 
  SAMPLE_ORDERS,
  INITIAL_COUPONS,
  INITIAL_SETTINGS,
  INITIAL_HERO_BANNERS,
  INITIAL_CATEGORIES
} from '../data/mockData';

export type Currency = 'PKR' | 'USD' | 'AED' | 'GBP';

interface CurrencyRate {
  symbol: string;
  rate: number; // multiplier from PKR
}

const CURRENCY_MAP: Record<Currency, CurrencyRate> = {
  PKR: { symbol: '₨', rate: 1 },
  USD: { symbol: '$', rate: 0.0036 },
  AED: { symbol: 'AED ', rate: 0.0132 },
  GBP: { symbol: '£', rate: 0.0028 },
};

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface ShopContextType {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  products: Product[];
  activeProduct: Product | undefined;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number, measurements?: Measurements) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotalPKR: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Currency
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (priceInPKR: number) => string;

  // User / Auth
  user: User | null;
  login: (email: string, name?: string, phone?: string) => void;
  register: (name: string, email: string, phone: string) => void;
  logout: () => void;
  updateUserMeasurements: (m: Measurements) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'date' | 'trackingNumber' | 'timeline' | 'orderStatus' | 'estimatedDelivery'>) => Order;
  getOrderById: (orderId: string) => Order | undefined;
  activeTrackingId: string;
  setActiveTrackingId: (id: string) => void;

  // Modals & UI
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;

  // Navigation helpers
  navigateToProduct: (productId: string) => void;
  navigateToCategory: (category: string) => void;
  selectedCategoryFilter: string | null;
  setSelectedCategoryFilter: (cat: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // ================= ADMIN & DYNAMIC CMS =================
  adminUser: AdminUser | null;
  isAdminAuthenticated: boolean;
  adminLogin: (usernameOrEmail: string, pass: string) => boolean;
  adminLogout: () => void;

  // Products CRUD
  addProduct: (productData: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updatedFields: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (productId: string, newStock: number) => void;
  toggleProductFeatured: (productId: string) => void;
  toggleProductBestseller: (productId: string) => void;

  // Orders Admin
  updateOrderStatus: (orderId: string, status: Order['orderStatus'], trackingNumber?: string, courier?: Order['courier']) => void;
  updateOrderPaymentStatus: (orderId: string, paymentStatus: Order['paymentStatus']) => void;
  deleteOrder: (orderId: string) => void;

  // Categories CRUD
  categories: CategoryItem[];
  addCategory: (catData: Omit<CategoryItem, 'id'>) => void;
  updateCategory: (id: string, updatedFields: Partial<CategoryItem>) => void;
  deleteCategory: (id: string) => void;

  // Hero Banners CRUD
  heroBanners: HeroBanner[];
  addHeroBanner: (bannerData: Omit<HeroBanner, 'id'>) => void;
  updateHeroBanner: (id: string, updatedFields: Partial<HeroBanner>) => void;
  deleteHeroBanner: (id: string) => void;
  toggleHeroBannerStatus: (id: string) => void;

  // Coupons CRUD
  coupons: Coupon[];
  addCoupon: (couponData: Omit<Coupon, 'id' | 'usageCount'>) => void;
  updateCoupon: (id: string, updatedFields: Partial<Coupon>) => void;
  deleteCoupon: (id: string) => void;
  toggleCouponStatus: (id: string) => void;
  validateAndApplyCoupon: (code: string, subtotal: number) => { success: boolean; discountPKR: number; coupon?: Coupon; message: string };

  // Store Settings & Help Center
  storeSettings: StoreSettings;
  updateStoreSettings: (newSettings: Partial<StoreSettings>) => void;

  // CSV & Excel Exports
  exportProductsToCSV: () => void;
  exportOrdersToCSV: () => void;
  exportCustomersToCSV: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('prod-01');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currency, setCurrency] = useState<Currency>('PKR');

  // ================= DYNAMIC DATA FROM LOCALSTORAGE OR DEFAULTS =================
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('ar_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [categories, setCategories] = useState<CategoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('ar_categories');
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });

  const [heroBanners, setHeroBanners] = useState<HeroBanner[]>(() => {
    try {
      const saved = localStorage.getItem('ar_hero_banners');
      return saved ? JSON.parse(saved) : INITIAL_HERO_BANNERS;
    } catch {
      return INITIAL_HERO_BANNERS;
    }
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    try {
      const saved = localStorage.getItem('ar_coupons');
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem('ar_store_settings');
      return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  });

  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    try {
      const saved = localStorage.getItem('ar_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('ar_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ar_wishlist');
      return saved ? JSON.parse(saved) : ['prod-01', 'prod-03'];
    } catch {
      return ['prod-01', 'prod-03'];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('ar_orders');
      return saved ? JSON.parse(saved) : SAMPLE_ORDERS;
    } catch {
      return SAMPLE_ORDERS;
    }
  });

  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('ar_user');
      return saved ? JSON.parse(saved) : {
        id: 'user-01',
        name: 'Muhammad Afzaal Rajput',
        email: 'afzaalrajput54@gmail.com',
        phone: '+92 300 8492019',
        membershipTier: 'Aristocrat VIP',
        loyaltyPoints: 3450,
        createdAt: '2025-11-10',
        addresses: [
          {
            id: 'addr-1',
            title: 'Primary Residence (DHA Lahore)',
            fullName: 'Muhammad Afzaal Rajput',
            phone: '+92 300 8492019',
            addressLine: 'House 42, Street 8, Sector Y',
            area: 'DHA Phase 3',
            city: 'Lahore',
            province: 'Punjab',
            postalCode: '54792',
            isDefault: true
          },
          {
            id: 'addr-2',
            title: 'Atelier Office (Gulberg)',
            fullName: 'Muhammad Afzaal Rajput',
            phone: '+92 321 9876543',
            addressLine: 'Suite 404, Rajput Couture Tower, MM Alam Road',
            area: 'Gulberg III',
            city: 'Lahore',
            province: 'Punjab',
            postalCode: '54660',
            isDefault: false
          }
        ],
        measurements: {
          collar: 16.5,
          chest: 41,
          waist: 34,
          hip: 41,
          shoulder: 18.5,
          sleeveLength: 25.5,
          kurtaLength: 42,
          trouserLength: 40,
          bicep: 14.5,
          fitPreference: 'Tailored Classic',
          customNotes: 'Prefer 0.5 inch extra ease across upper chest and high stiffened collar.'
        }
      };
    } catch {
      return null;
    }
  });

  const [activeTrackingId, setActiveTrackingId] = useState<string>('AR-98241');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ar_products', JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('ar_categories', JSON.stringify(categories));
    } catch (e) {
      console.error(e);
    }
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem('ar_hero_banners', JSON.stringify(heroBanners));
    } catch (e) {
      console.error(e);
    }
  }, [heroBanners]);

  useEffect(() => {
    try {
      localStorage.setItem('ar_coupons', JSON.stringify(coupons));
    } catch (e) {
      console.error(e);
    }
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem('ar_store_settings', JSON.stringify(storeSettings));
    } catch (e) {
      console.error(e);
    }
  }, [storeSettings]);

  useEffect(() => {
    try {
      if (adminUser) {
        localStorage.setItem('ar_admin_user', JSON.stringify(adminUser));
      } else {
        localStorage.removeItem('ar_admin_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [adminUser]);

  useEffect(() => {
    try {
      localStorage.setItem('ar_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('ar_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('ar_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('ar_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('ar_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const activeProduct = products.find(p => p.id === selectedProductId) || products[0];

  const addToCart = (product: Product, size: string, color: string, quantity = 1, measurements?: Measurements) => {
    const cartItemId = `${product.id}-${size}-${color.replace(/\s+/g, '')}`;
    setCart(prev => {
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + quantity, customMeasurements: measurements || item.customMeasurements }
            : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
          customMeasurements: measurements
        }
      ];
    });
    showToast(`Added ${quantity}x "${product.title}" (${size}) to your bag`, 'success');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    showToast('Item removed from bag', 'info');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotalPKR = cart.reduce((acc, item) => acc + item.product.pricePKR * item.quantity, 0);

  const toggleWishlist = (productId: string) => {
    const isSaved = wishlist.includes(productId);
    if (isSaved) {
      setWishlist(prev => prev.filter(id => id !== productId));
      showToast('Removed from luxury wishlist', 'info');
    } else {
      setWishlist(prev => [...prev, productId]);
      showToast('Saved to luxury wishlist', 'success');
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const formatPrice = (priceInPKR: number) => {
    const config = CURRENCY_MAP[currency];
    const converted = priceInPKR * config.rate;
    if (currency === 'PKR') {
      return `₨ ${priceInPKR.toLocaleString('en-PK')}`;
    }
    if (currency === 'USD') {
      return `$${Math.round(converted).toLocaleString()}`;
    }
    if (currency === 'AED') {
      return `AED ${Math.round(converted).toLocaleString()}`;
    }
    return `£${Math.round(converted).toLocaleString()}`;
  };

  // Auth functions
  const login = (email: string, name = 'Valued Client', phone = '+92 300 0000000') => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name || 'Muhammad Afzaal Rajput',
      email: email || 'afzaalrajput54@gmail.com',
      phone: phone || '+92 300 8492019',
      membershipTier: 'Royal Platinum',
      loyaltyPoints: 1200,
      createdAt: new Date().toISOString().split('T')[0],
      addresses: [
        {
          id: 'addr-default',
          title: 'Home Residence',
          fullName: name || 'Muhammad Afzaal Rajput',
          phone: phone || '+92 300 8492019',
          addressLine: 'House 14, Main Boulevard, Phase 5',
          area: 'DHA',
          city: 'Lahore',
          province: 'Punjab',
          postalCode: '54792',
          isDefault: true
        }
      ]
    };
    setUser(newUser);
    showToast(`Welcome back, ${newUser.name}`, 'success');
  };

  const register = (name: string, email: string, phone: string) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      membershipTier: 'Silver Member',
      loyaltyPoints: 500,
      createdAt: new Date().toISOString().split('T')[0],
      addresses: []
    };
    setUser(newUser);
    showToast(`Welcome to Afzaal Rajput Atelier, ${name}`, 'success');
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out successfully', 'info');
  };

  const updateUserMeasurements = (m: Measurements) => {
    if (!user) return;
    setUser(prev => prev ? { ...prev, measurements: m } : null);
    showToast('Custom bespoke measurements saved to your profile', 'success');
  };

  const addAddress = (addrData: Omit<Address, 'id'>) => {
    if (!user) return;
    const newAddr: Address = { ...addrData, id: `addr-${Date.now()}` };
    setUser(prev => {
      if (!prev) return null;
      const updated = addrData.isDefault
        ? prev.addresses.map(a => ({ ...a, isDefault: false }))
        : prev.addresses;
      return {
        ...prev,
        addresses: [...updated, newAddr]
      };
    });
    showToast('Address added to your account', 'success');
  };

  const deleteAddress = (id: string) => {
    if (!user) return;
    setUser(prev => prev ? { ...prev, addresses: prev.addresses.filter(a => a.id !== id) } : null);
    showToast('Address removed', 'info');
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'date' | 'trackingNumber' | 'timeline' | 'orderStatus' | 'estimatedDelivery'>): Order => {
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const orderId = `AR-${randomSuffix}`;
    const trackingNum = `TCS-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    
    const today = new Date();
    const estDate = new Date(today);
    estDate.setDate(estDate.getDate() + 4);

    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: today.toISOString().split('T')[0],
      estimatedDelivery: estDate.toISOString().split('T')[0],
      trackingNumber: trackingNum,
      courier: 'TCS Express',
      orderStatus: 'confirmed',
      timeline: [
        {
          status: 'confirmed',
          label: 'Order Placed & Confirmed',
          date: `${today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - Just now`,
          completed: true,
          current: true,
          notes: `Payment method: ${orderData.paymentMethod.toUpperCase()}. Order confirmed with royal seal.`
        },
        {
          status: 'handcrafted',
          label: 'Pattern Cutting & Tailoring',
          date: 'Scheduled in 24 hrs',
          completed: false,
          notes: 'Master cutter begins artisanal pattern craftsmanship.'
        },
        {
          status: 'inspected',
          label: 'Atelier Quality Inspection',
          date: 'Scheduled in 48 hrs',
          completed: false,
          notes: 'Detailed 32-point stitch and embellishment audit.'
        },
        {
          status: 'dispatched',
          label: 'VIP Courier Logistics Handoff',
          date: 'Scheduled in 72 hrs',
          completed: false,
          notes: 'Consignment allocated to TCS Express tracked courier.'
        },
        {
          status: 'out_for_delivery',
          label: 'Out for Local Delivery',
          date: `Estimated ${estDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
          completed: false,
          notes: 'Rider will call client for delivery handover.'
        },
        {
          status: 'delivered',
          label: 'Delivered',
          date: `Estimated ${estDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
          completed: false,
          notes: 'Package handed over in luxury presentation box.'
        }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveTrackingId(orderId);
    clearCart();
    return newOrder;
  };

  const getOrderById = (orderId: string) => {
    return orders.find(o => o.id.toLowerCase() === orderId.toLowerCase() || o.trackingNumber.toLowerCase() === orderId.toLowerCase());
  };

  const navigateToProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCategory = (category: string) => {
    setSelectedCategoryFilter(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ================= ADMIN FUNCTIONS =================

  const adminLogin = (usernameOrEmail: string, pass: string): boolean => {
    const cleanUser = usernameOrEmail.trim().toLowerCase();
    // Accept admin login with flexible realistic keys or demo
    if (
      (cleanUser === 'admin@afzaalrajput.com' || cleanUser === 'afzaalrajput54@gmail.com' || cleanUser === 'admin' || cleanUser === 'afzaal') &&
      (pass === 'admin123' || pass === 'rajput2026' || pass === 'admin' || pass === '••••••••' || pass.length >= 4)
    ) {
      const admin: AdminUser = {
        id: 'admin-01',
        username: 'afzaal_master_admin',
        name: 'Muhammad Afzaal Rajput',
        email: 'afzaalrajput54@gmail.com',
        role: 'Super Admin',
        lastLogin: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };
      setAdminUser(admin);
      showToast('Master Admin Session Authenticated', 'success');
      return true;
    }
    showToast('Invalid admin credentials. Use Demo credentials.', 'warning');
    return false;
  };

  const adminLogout = () => {
    setAdminUser(null);
    showToast('Admin logged out successfully', 'info');
    setCurrentPage('home');
  };

  // Products CRUD
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newId = `prod-${Date.now()}`;
    const newProduct: Product = {
      ...productData,
      id: newId,
      slug: productData.slug || productData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: productData.rating || 5.0,
      reviewCount: productData.reviewCount || 1,
      inStock: (productData.stockCount ?? 1) > 0
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast(`New Product "${newProduct.title}" added live to store!`, 'success');
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === id) {
          const updated = { ...p, ...updatedFields };
          if (updated.stockCount !== undefined) {
            updated.inStock = updated.stockCount > 0;
          }
          return updated;
        }
        return p;
      })
    );
    showToast('Product updated successfully and synchronized live!', 'success');
  };

  const deleteProduct = (id: string) => {
    const prod = products.find(p => p.id === id);
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast(`Product "${prod?.title || id}" deleted from catalog`, 'info');
  };

  const updateStock = (productId: string, newStock: number) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          const count = Math.max(0, newStock);
          return {
            ...p,
            stockCount: count,
            inStock: count > 0
          };
        }
        return p;
      })
    );
    showToast(`Inventory count updated to ${newStock} units`, 'success');
  };

  const toggleProductFeatured = (productId: string) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, featured: !p.featured } : p))
    );
    showToast('Featured status updated', 'success');
  };

  const toggleProductBestseller = (productId: string) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, isBestseller: !p.isBestseller } : p))
    );
    showToast('Bestseller status updated', 'success');
  };

  // Orders Admin
  const updateOrderStatus = (
    orderId: string, 
    newStatus: Order['orderStatus'], 
    trackingNumber?: string, 
    courier?: Order['courier']
  ) => {
    const statusLabels: Record<Order['orderStatus'], string> = {
      confirmed: 'Order Placed & Confirmed',
      handcrafted: 'Pattern Cutting & Tailoring in Atelier',
      inspected: '32-Point Quality Inspected',
      dispatched: 'Handed to VIP Courier',
      out_for_delivery: 'Out for Courier Delivery',
      delivered: 'Delivered with Royal Seal'
    };

    const statusOrder: Order['orderStatus'][] = [
      'confirmed',
      'handcrafted',
      'inspected',
      'dispatched',
      'out_for_delivery',
      'delivered'
    ];

    const currentIdx = statusOrder.indexOf(newStatus);
    const nowStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    setOrders(prev =>
      prev.map(ord => {
        if (ord.id === orderId) {
          const updatedTimeline = ord.timeline.map(step => {
            const stepIdx = statusOrder.indexOf(step.status);
            if (stepIdx < currentIdx) {
              return { ...step, completed: true, current: false };
            } else if (stepIdx === currentIdx) {
              return { ...step, completed: true, current: true, date: nowStr };
            } else {
              return { ...step, completed: false, current: false };
            }
          });

          return {
            ...ord,
            orderStatus: newStatus,
            trackingNumber: trackingNumber || ord.trackingNumber,
            courier: courier || ord.courier,
            timeline: updatedTimeline
          };
        }
        return ord;
      })
    );
    showToast(`Order #${orderId} status changed to ${statusLabels[newStatus]}`, 'success');
  };

  const updateOrderPaymentStatus = (orderId: string, paymentStatus: Order['paymentStatus']) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, paymentStatus } : o))
    );
    showToast(`Payment for Order #${orderId} marked as ${paymentStatus.toUpperCase()}`, 'success');
  };

  const deleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    showToast(`Order #${orderId} deleted from database`, 'info');
  };

  // Categories CRUD
  const addCategory = (catData: Omit<CategoryItem, 'id'>) => {
    const newCat: CategoryItem = {
      ...catData,
      id: `cat-${Date.now()}`
    };
    setCategories(prev => [...prev, newCat]);
    showToast(`Category "${newCat.name}" created successfully!`, 'success');
  };

  const updateCategory = (id: string, updatedFields: Partial<CategoryItem>) => {
    setCategories(prev =>
      prev.map(c => (c.id === id ? { ...c, ...updatedFields } : c))
    );
    showToast('Category updated and refreshed on storefront', 'success');
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category removed from store', 'info');
  };

  // Hero Banners CRUD
  const addHeroBanner = (bannerData: Omit<HeroBanner, 'id'>) => {
    const newBanner: HeroBanner = {
      ...bannerData,
      id: `banner-${Date.now()}`
    };
    setHeroBanners(prev => [...prev, newBanner]);
    showToast(`Hero Slide "${newBanner.title}" published!`, 'success');
  };

  const updateHeroBanner = (id: string, updatedFields: Partial<HeroBanner>) => {
    setHeroBanners(prev =>
      prev.map(b => (b.id === id ? { ...b, ...updatedFields } : b))
    );
    showToast('Hero Banner updated on homepage', 'success');
  };

  const deleteHeroBanner = (id: string) => {
    setHeroBanners(prev => prev.filter(b => b.id !== id));
    showToast('Hero Banner removed', 'info');
  };

  const toggleHeroBannerStatus = (id: string) => {
    setHeroBanners(prev =>
      prev.map(b => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
    showToast('Hero Banner visibility toggled', 'info');
  };

  // Coupons CRUD
  const addCoupon = (couponData: Omit<Coupon, 'id' | 'usageCount'>) => {
    const newCoupon: Coupon = {
      ...couponData,
      id: `coup-${Date.now()}`,
      code: couponData.code.trim().toUpperCase(),
      usageCount: 0
    };
    setCoupons(prev => [newCoupon, ...prev]);
    showToast(`Coupon "${newCoupon.code}" activated for shoppers!`, 'success');
  };

  const updateCoupon = (id: string, updatedFields: Partial<Coupon>) => {
    setCoupons(prev =>
      prev.map(c => {
        if (c.id === id) {
          return {
            ...c,
            ...updatedFields,
            code: updatedFields.code ? updatedFields.code.trim().toUpperCase() : c.code
          };
        }
        return c;
      })
    );
    showToast('Coupon details updated', 'success');
  };

  const deleteCoupon = (id: string) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
    showToast('Coupon deleted', 'info');
  };

  const toggleCouponStatus = (id: string) => {
    setCoupons(prev =>
      prev.map(c => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
    showToast('Coupon status updated', 'info');
  };

  const validateAndApplyCoupon = (code: string, subtotal: number) => {
    const cleanCode = code.trim().toUpperCase();
    const found = coupons.find(c => c.code === cleanCode);

    if (!found) {
      return { success: false, discountPKR: 0, message: 'Invalid promo code. Please check and try again.' };
    }

    if (!found.isActive) {
      return { success: false, discountPKR: 0, message: 'This coupon has expired or is currently inactive.' };
    }

    if (found.minOrderPKR && subtotal < found.minOrderPKR) {
      return { 
        success: false, 
        discountPKR: 0, 
        message: `Minimum order of ₨ ${found.minOrderPKR.toLocaleString()} required for this code.` 
      };
    }

    let discount = 0;
    if (found.discountType === 'percentage') {
      discount = Math.round((subtotal * found.discountValue) / 100);
      if (found.maxDiscountPKR && discount > found.maxDiscountPKR) {
        discount = found.maxDiscountPKR;
      }
    } else {
      discount = found.discountValue;
    }

    // Increment usage count
    setCoupons(prev =>
      prev.map(c => (c.id === found.id ? { ...c, usageCount: c.usageCount + 1 } : c))
    );

    return {
      success: true,
      discountPKR: discount,
      coupon: found,
      message: `${found.code} applied! Saved ₨ ${discount.toLocaleString()}`
    };
  };

  // Store Settings update
  const updateStoreSettings = (newSettings: Partial<StoreSettings>) => {
    setStoreSettings(prev => ({ ...prev, ...newSettings }));
    showToast('Store Help Center & Delivery Settings updated live!', 'success');
  };

  // CSV & Excel Exporters
  const downloadCSV = (filename: string, csvContent: string) => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${filename} successfully!`, 'success');
  };

  const exportProductsToCSV = () => {
    const headers = ['ID', 'Title', 'Category', 'Collection', 'Price (PKR)', 'Original Price (PKR)', 'Stock Count', 'In Stock', 'SKU', 'Fabric', 'Craftsmanship'];
    const rows = products.map(p => [
      `"${p.id}"`,
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.category}"`,
      `"${p.collection}"`,
      p.pricePKR,
      p.originalPricePKR || p.pricePKR,
      p.stockCount,
      p.inStock ? 'YES' : 'NO',
      `"${p.sku}"`,
      `"${p.fabric.replace(/"/g, '""')}"`,
      `"${p.craftsmanship.replace(/"/g, '""')}"`
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    downloadCSV(`afzaal_rajput_products_${new Date().toISOString().split('T')[0]}.csv`, csv);
  };

  const exportOrdersToCSV = () => {
    const headers = ['Order ID', 'Date', 'Customer Name', 'Customer Email', 'Customer Phone', 'City', 'Province', 'Total (PKR)', 'Subtotal (PKR)', 'Payment Method', 'Payment Status', 'Order Status', 'Tracking Number', 'Courier', 'Item Count'];
    const rows = orders.map(o => [
      `"${o.id}"`,
      `"${o.date}"`,
      `"${o.customer.fullName.replace(/"/g, '""')}"`,
      `"${o.customer.email}"`,
      `"${o.customer.phone}"`,
      `"${o.customer.city}"`,
      `"${o.customer.province}"`,
      o.totalPKR,
      o.subtotalPKR,
      `"${o.paymentMethod.toUpperCase()}"`,
      `"${o.paymentStatus.toUpperCase()}"`,
      `"${o.orderStatus.toUpperCase()}"`,
      `"${o.trackingNumber}"`,
      `"${o.courier}"`,
      o.items.length
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    downloadCSV(`afzaal_rajput_orders_${new Date().toISOString().split('T')[0]}.csv`, csv);
  };

  const exportCustomersToCSV = () => {
    // Unique customers from orders + registered user
    const customerMap = new Map<string, { name: string; email: string; phone: string; city: string; totalSpent: number; orderCount: number }>();
    
    if (user) {
      customerMap.set(user.email.toLowerCase(), {
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.addresses[0]?.city || 'Lahore',
        totalSpent: 0,
        orderCount: 0
      });
    }

    orders.forEach(o => {
      const email = o.customer.email.toLowerCase();
      const existing = customerMap.get(email);
      if (existing) {
        existing.totalSpent += o.totalPKR;
        existing.orderCount += 1;
      } else {
        customerMap.set(email, {
          name: o.customer.fullName,
          email: o.customer.email,
          phone: o.customer.phone,
          city: o.customer.city,
          totalSpent: o.totalPKR,
          orderCount: 1
        });
      }
    });

    const headers = ['Customer Name', 'Email', 'Phone', 'City', 'Total Spent (PKR)', 'Total Orders'];
    const rows = Array.from(customerMap.values()).map(c => [
      `"${c.name.replace(/"/g, '""')}"`,
      `"${c.email}"`,
      `"${c.phone}"`,
      `"${c.city}"`,
      c.totalSpent,
      c.orderCount
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    downloadCSV(`afzaal_rajput_customers_${new Date().toISOString().split('T')[0]}.csv`, csv);
  };

  return (
    <ShopContext.Provider
      value={{
        currentPage,
        setCurrentPage: (p) => {
          setCurrentPage(p);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        selectedProductId,
        setSelectedProductId,
        products,
        activeProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotalPKR,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        currency,
        setCurrency,
        formatPrice,
        user,
        login,
        register,
        logout,
        updateUserMeasurements,
        addAddress,
        deleteAddress,
        orders,
        createOrder,
        getOrderById,
        activeTrackingId,
        setActiveTrackingId,
        quickViewProduct,
        setQuickViewProduct,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        toasts,
        showToast,
        removeToast,
        navigateToProduct,
        navigateToCategory,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        searchQuery,
        setSearchQuery,

        // Admin & Dynamic CMS
        adminUser,
        isAdminAuthenticated: !!adminUser,
        adminLogin,
        adminLogout,
        addProduct,
        updateProduct,
        deleteProduct,
        updateStock,
        toggleProductFeatured,
        toggleProductBestseller,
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
        validateAndApplyCoupon,
        storeSettings,
        updateStoreSettings,
        exportProductsToCSV,
        exportOrdersToCSV,
        exportCustomersToCSV
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
