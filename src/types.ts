export interface Product {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  category: 'Sherwani' | 'Prince Coat' | 'Kurta Pajama' | 'Bespoke Suits' | 'Luxury Shawls' | 'Waistcoats' | 'Pret Couture' | 'Footwear & Accessories';
  collection: 'Royal Heritage' | 'Noor-e-Khaas' | 'Imperial Velvet' | 'Modern Aristocrat' | 'Elysian Festive' | 'Summer Silk';
  pricePKR: number;
  originalPricePKR?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  featured?: boolean;
  description: string;
  fabric: string;
  craftsmanship: string;
  careInstructions: string;
  availableSizes: string[];
  colors: { name: string; hex: string; imageIndex?: number }[];
  inStock: boolean;
  stockCount: number;
  sku: string;
  tags: string[];
}

export interface Measurements {
  collar?: number;
  chest?: number;
  waist?: number;
  hip?: number;
  shoulder?: number;
  sleeveLength?: number;
  kurtaLength?: number;
  trouserLength?: number;
  bicep?: number;
  fitPreference?: 'Slim Fit' | 'Tailored Classic' | 'Royal Relaxed';
  customNotes?: string;
}

export interface CartItem {
  id: string; // unique item id in cart (productId-size-color)
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
  customMeasurements?: Measurements;
}

export interface Address {
  id: string;
  title: string;
  fullName: string;
  phone: string;
  addressLine: string;
  area: string;
  city: string;
  province: string;
  postalCode: string;
  isDefault?: boolean;
}

export interface OrderTimelineStep {
  status: 'confirmed' | 'handcrafted' | 'inspected' | 'dispatched' | 'out_for_delivery' | 'delivered';
  label: string;
  date: string;
  completed: boolean;
  current?: boolean;
  notes: string;
}

export interface Order {
  id: string; // e.g. AR-98421
  date: string;
  estimatedDelivery: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
  };
  items: CartItem[];
  subtotalPKR: number;
  shippingPKR: number;
  discountPKR: number;
  giftWrapPKR?: number;
  totalPKR: number;
  couponApplied?: string;
  paymentMethod: 'cod' | 'easypaisa' | 'jazzcash' | 'bank_transfer' | 'card';
  paymentDetails?: {
    accountNumber?: string;
    transactionId?: string;
    bankName?: string;
  };
  paymentStatus: 'pending' | 'verified' | 'paid';
  trackingNumber: string;
  courier: 'TCS Express' | 'Leopard Courier' | 'M&P Express' | 'DHL Worldwide';
  orderStatus: 'confirmed' | 'handcrafted' | 'inspected' | 'dispatched' | 'out_for_delivery' | 'delivered';
  timeline: OrderTimelineStep[];
  giftWrap?: boolean;
  giftMessage?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  membershipTier: 'Silver Member' | 'Royal Platinum' | 'Aristocrat VIP';
  loyaltyPoints: number;
  addresses: Address[];
  measurements?: Measurements;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  sizePurchased: string;
  verifiedPurchase: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number; // e.g. 10 (% off) or 5000 (PKR flat off)
  minOrderPKR: number;
  maxDiscountPKR?: number;
  expiryDate: string;
  usageCount: number;
  usageLimit?: number;
  isActive: boolean;
  description: string;
}

export interface StoreSettings {
  storeName: string;
  phone: string;
  whatsappNumber: string;
  supportEmail: string;
  addressLahore: string;
  addressKarachi: string;
  addressIslamabad: string;
  standardDeliveryFeePKR: number;
  expressDeliveryFeePKR: number;
  freeShippingThresholdPKR: number;
  estimatedDaysStandard: string;
  estimatedDaysExpress: string;
  announcementText: string;
  taxPercentage: number;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  pricePKR: number;
  tag: string;
  image: string;
  badge: string;
  details: string;
  isActive: boolean;
  order: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  filter: string | null;
  image: string;
  tag: string;
  subtitle: string;
  countDescription: string;
  isActive: boolean;
}

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Store Manager' | 'Tailor Operations';
  lastLogin: string;
}

export type PageType = 
  | 'home' 
  | 'shop' 
  | 'product' 
  | 'product-details'
  | 'cart' 
  | 'checkout' 
  | 'order-success'
  | 'auth' 
  | 'dashboard' 
  | 'tracking' 
  | 'about' 
  | 'contact' 
  | 'faq' 
  | 'privacy'
  | 'admin'
  | 'admin-login';
