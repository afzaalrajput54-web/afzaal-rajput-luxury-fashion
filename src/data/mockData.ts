import { Product, Review, Order } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    title: 'The Royal Sovereign Embroidered Sherwani',
    slug: 'royal-sovereign-sherwani',
    tagline: 'Hand-embellished zardozi with antique gold bullion wire on midnight sapphire raw silk',
    category: 'Sherwani',
    collection: 'Royal Heritage',
    pricePKR: 185000,
    originalPricePKR: 215000,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
    ],
    rating: 4.9,
    reviewCount: 42,
    isNew: false,
    isBestseller: true,
    featured: true,
    description: 'An opus of bespoke Pakistani regal tailoring. The Royal Sovereign Sherwani is sculpted from pure midnight sapphire raw silk, meticulously embellished with hand-stitched antique zardozi, dabka, and nakshi threadwork along the mandarin collar, cuffs, and front placket. Crafted for the modern groom who commands presence.',
    fabric: '100% Pure Handwoven Raw Silk with Pure Silk Inner Lining',
    craftsmanship: '360+ Hours of Master Hand-Embroidery by Lahore Heritage Artisans',
    careInstructions: 'Dry clean only with specialized couture care. Store in breathable garment bag.',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Bespoke'],
    colors: [
      { name: 'Midnight Sapphire Blue', hex: '#0B1B3D' },
      { name: 'Imperial Ivory', hex: '#F9F6EE' },
      { name: 'Royal Onyx Black', hex: '#111827' }
    ],
    inStock: true,
    stockCount: 8,
    sku: 'AR-SH-001',
    tags: ['Groom', 'Wedding', 'Sherwani', 'Bespoke', 'Couture', 'Bridal']
  },
  {
    id: 'prod-02',
    title: 'Shah Jahan Velvet Prince Coat',
    slug: 'shah-jahan-velvet-prince-coat',
    tagline: 'Deep Prussian blue micro-velvet tailored with antique gold crest buttons',
    category: 'Prince Coat',
    collection: 'Imperial Velvet',
    pricePKR: 78000,
    originalPricePKR: 89000,
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.8,
    reviewCount: 31,
    isNew: true,
    isBestseller: true,
    featured: true,
    description: 'A tribute to Mughal elegance engineered for modern soirees. Featuring tailored shoulder pads, handcrafted velvet piped lapels, hand-cast brass crest buttons with Afzaal Rajput royal monogram, and bespoke inner cupro jacquard lining.',
    fabric: 'Ultra-Luxe Italian Micro Velvet (550 GSM) with Silk Cupro Lining',
    craftsmanship: 'Hand-padded floating canvas construction for bespoke drape',
    careInstructions: 'Specialist velvet dry cleaning only. Steam vertically.',
    availableSizes: ['S', 'M', 'L', 'XL', 'Custom Bespoke'],
    colors: [
      { name: 'Prussian Royal Blue', hex: '#002244' },
      { name: 'Emerald Forest', hex: '#0B3B24' },
      { name: 'Burgundy Crimson', hex: '#4A0E17' }
    ],
    inStock: true,
    stockCount: 14,
    sku: 'AR-PC-002',
    tags: ['Prince Coat', 'Formal', 'Reception', 'Winter Velvet']
  },
  {
    id: 'prod-03',
    title: 'Noor-e-Khaas Handspun Egyptian Cotton Kurta Set',
    slug: 'noor-e-khaas-kurta-set',
    tagline: '160s Giza cotton with tone-on-tone shadow threadwork and mother-of-pearl buttons',
    category: 'Kurta Pajama',
    collection: 'Noor-e-Khaas',
    pricePKR: 24500,
    originalPricePKR: 28000,
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 5.0,
    reviewCount: 68,
    isNew: true,
    isBestseller: true,
    featured: true,
    description: 'Pure understated refinement for Friday prayers, Eid celebrations, and daytime festivities. Tailored from premium 160-count Egyptian Giza long-staple cotton, featuring delicate shadow stitch around the band collar and concealed placket, paired with matched tapered shalwar or churidar.',
    fabric: '100% Giza Egyptian Long-Staple Luxury Cotton',
    craftsmanship: 'Single-needle lockstitch tailoring with 22 stitches per inch',
    careInstructions: 'Gentle hand wash or dry clean. Warm iron while slightly damp.',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Crisp Porcelain White', hex: '#FFFFFF' },
      { name: 'Ice Sapphire Blue', hex: '#D0E1FD' },
      { name: 'Sky Slate Blue', hex: '#8BA9D0' }
    ],
    inStock: true,
    stockCount: 25,
    sku: 'AR-KP-003',
    tags: ['Kurta', 'Eid', 'Festive', 'Cotton', 'Summer']
  },
  {
    id: 'prod-04',
    title: 'Oxford Sartorial 3-Piece Navy Tuxedo',
    slug: 'oxford-sartorial-navy-tuxedo',
    tagline: 'Super 150s Australian Merino wool with satin peak lapels and waistcoat',
    category: 'Bespoke Suits',
    collection: 'Modern Aristocrat',
    pricePKR: 115000,
    originalPricePKR: 130000,
    images: [
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.9,
    reviewCount: 27,
    isNew: false,
    isBestseller: false,
    featured: true,
    description: 'Precision Italian silhouette crafted by Savile Row trained master cutters. Includes a single-breasted two-button jacket with silk satin lapel accents, matching double-breasted horseshoe waistcoat, and tailored flat-front trousers.',
    fabric: 'Super 150s Pure Wool (280g) with Bemberg Lining',
    craftsmanship: 'Full horsehair canvas internal construction with pick stitch edges',
    careInstructions: 'Dry clean only. Brush down after wear with horsehair brush.',
    availableSizes: ['36R', '38R', '40R', '42R', '44R', 'Custom Bespoke'],
    colors: [
      { name: 'Regal Navy Blue', hex: '#0B1B3D' },
      { name: 'Charcoal Slate', hex: '#2B3442' },
      { name: 'Midnight Black', hex: '#0A0A0A' }
    ],
    inStock: true,
    stockCount: 6,
    sku: 'AR-SU-004',
    tags: ['Suit', 'Tuxedo', 'Black Tie', 'Reception', 'Bespoke']
  },
  {
    id: 'prod-05',
    title: 'Kashmiri Handwoven Pashmina & Silk Doshala',
    slug: 'kashmiri-handwoven-pashmina-shawl',
    tagline: 'Pure Grade-A Pashmina with intricate Sozni needle embroidery border in gold',
    category: 'Luxury Shawls',
    collection: 'Royal Heritage',
    pricePKR: 65000,
    originalPricePKR: 75000,
    images: [
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.9,
    reviewCount: 19,
    isNew: true,
    isBestseller: false,
    featured: false,
    description: 'An heirloom accessory for grand nuptials and winter galas. Featherweight yet deeply insulating, each Doshala takes three artisans 60 days to hand-spin, weave, and embroider with miniature floral jaal motifs.',
    fabric: '100% Pure Himalayan Pashmina Cashmere',
    craftsmanship: 'Hand-embroidered micro-sozni work along 4-side borders',
    careInstructions: 'Specialist cashmere dry cleaning only. Store wrapped in pure cotton with cedarwood.',
    availableSizes: ['Standard Royale (1.25m x 2.5m)'],
    colors: [
      { name: 'Royal Ivory & Gold', hex: '#FAF9F6' },
      { name: 'Deep Sapphire Blue', hex: '#0E2452' },
      { name: 'Antique Camel', hex: '#C19A6B' }
    ],
    inStock: true,
    stockCount: 10,
    sku: 'AR-SH-005',
    tags: ['Shawl', 'Pashmina', 'Winter', 'Groom Accessories', 'Heirloom']
  },
  {
    id: 'prod-06',
    title: 'Aristocrat Hand-Quilted Silk Waistcoat',
    slug: 'aristocrat-hand-quilted-waistcoat',
    tagline: 'Raw silk tailored waistcoat featuring metallic geometric thread embroidery',
    category: 'Waistcoats',
    collection: 'Modern Aristocrat',
    pricePKR: 32000,
    originalPricePKR: 36000,
    images: [
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.8,
    reviewCount: 39,
    isNew: false,
    isBestseller: true,
    featured: true,
    description: 'Elevate any simple kurta into an ensemble of distinction. Cut with a structured mandarin collar, welt pockets, and finished with signature Afzaal Rajput engraved metal buttons.',
    fabric: 'Pure Mulberry Raw Silk with Satin Twill Backing',
    craftsmanship: 'Diamond structured hand-quilted stitching with reinforced chest piece',
    careInstructions: 'Dry clean only.',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Navy Blue & Gold', hex: '#0A2540' },
      { name: 'Platinum Silver Grey', hex: '#E5E7EB' },
      { name: 'Opal White', hex: '#F8FAFC' }
    ],
    inStock: true,
    stockCount: 18,
    sku: 'AR-WC-006',
    tags: ['Waistcoat', 'Festive', 'Mehndi', 'Qawwali Night']
  },
  {
    id: 'prod-07',
    title: 'Elysian Azure Silk Karandi Kurta Suit',
    slug: 'elysian-azure-silk-karandi-kurta',
    tagline: 'Handloom textured silk karandi with intricate cutwork embroidery details',
    category: 'Kurta Pajama',
    collection: 'Summer Silk',
    pricePKR: 29500,
    originalPricePKR: 34000,
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 4.7,
    reviewCount: 22,
    isNew: true,
    isBestseller: false,
    featured: false,
    description: 'Bespoke handspun silk karandi with natural organic texture. Designed with a contemporary straight silhouette, hand-finished cuffs, and delicate tonal geometric thread inserts.',
    fabric: 'Authentic Handloom Pure Silk Karandi',
    craftsmanship: 'Traditional cross-stitch and needle point hem detailing',
    careInstructions: 'Dry clean recommended for first 2 washes, then hand wash cold.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Azure Sky Blue', hex: '#60A5FA' },
      { name: 'Pearl Mist', hex: '#F1F5F9' },
      { name: 'Midnight Cobalt', hex: '#1E3A8A' }
    ],
    inStock: true,
    stockCount: 15,
    sku: 'AR-KP-007',
    tags: ['Karandi', 'Silk', 'Luxury Pret', 'Casual Luxury']
  },
  {
    id: 'prod-08',
    title: 'Handmade Velvet Khussa with Gold Zardozi Crest',
    slug: 'handmade-velvet-khussa-zardozi',
    tagline: 'Genuine leather cushioned sole with pure velvet upper and Rajput crest',
    category: 'Footwear & Accessories',
    collection: 'Royal Heritage',
    pricePKR: 16500,
    originalPricePKR: 19500,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=1200'
    ],
    rating: 5.0,
    reviewCount: 45,
    isNew: false,
    isBestseller: true,
    featured: true,
    description: 'Complete your wedding attire with handcrafted traditional footwear crafted by generational cobblers in old Lahore. Features orthopedic memory foam insoles for 12-hour wedding comfort.',
    fabric: 'Top-Grain Buffalo Leather Base with Micro-Velvet Upper',
    craftsmanship: 'Double-stitched waxed leather thread with hand-sewn metallic zari',
    careInstructions: 'Wipe clean with a soft velvet brush. Store in dry cloth bag.',
    availableSizes: ['40 (US 7)', '41 (US 8)', '42 (US 9)', '43 (US 10)', '44 (US 11)', '45 (US 12)'],
    colors: [
      { name: 'Midnight Navy Blue', hex: '#0F172A' },
      { name: 'Imperial Gold & Ivory', hex: '#D4AF37' },
      { name: 'Deep Burgundy', hex: '#581C87' }
    ],
    inStock: true,
    stockCount: 20,
    sku: 'AR-FW-008',
    tags: ['Khussa', 'Footwear', 'Wedding', 'Accessories']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-01',
    author: 'Hamza Tariq',
    city: 'Lahore (DHA Phase 6)',
    rating: 5,
    date: '2026-07-14',
    comment: 'The Royal Sovereign Sherwani was the centerpiece of my Barat night. The tailoring fit like a glove, and the antique gold bullion zardozi caught the lights beautifully. Customer service was unmatched!',
    sizePurchased: 'Custom Bespoke',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'prod-01',
    author: 'Barrister Shahrukh Khan',
    city: 'Islamabad (F-7)',
    rating: 5,
    date: '2026-06-28',
    comment: 'Exceptional craftsmanship. I’ve ordered from Savile Row and top designers in Karachi, but Afzaal Rajput’s silhouette balance and fabric weight are in a league of their own.',
    sizePurchased: 'L',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    productId: 'prod-03',
    author: 'Bilal Farooq',
    city: 'Karachi (Clifton)',
    rating: 5,
    date: '2026-08-02',
    comment: 'The Giza cotton is incredibly breathable in Karachi humid weather. Beautiful mother of pearl buttons and immaculate stitching.',
    sizePurchased: 'M',
    verifiedPurchase: true
  }
];

export const SAMPLE_ORDERS: Order[] = [
  {
    id: 'AR-98241',
    date: '2026-08-26',
    estimatedDelivery: '2026-08-31',
    customer: {
      fullName: 'Muhammad Afzaal Rajput',
      email: 'afzaalrajput54@gmail.com',
      phone: '+92 300 8492019',
      address: 'House 42, Street 8, Sector Y, DHA Phase 3',
      city: 'Lahore',
      province: 'Punjab',
      postalCode: '54792'
    },
    items: [
      {
        id: 'cart-1',
        product: INITIAL_PRODUCTS[0],
        selectedSize: 'Custom Bespoke',
        selectedColor: 'Midnight Sapphire Blue',
        quantity: 1,
        customMeasurements: {
          chest: 40,
          waist: 34,
          shoulder: 18.5,
          sleeveLength: 25.5,
          kurtaLength: 42,
          fitPreference: 'Tailored Classic',
          customNotes: 'Require 0.5 inch extra room on collar for high neckline comfort.'
        }
      }
    ],
    subtotalPKR: 185000,
    shippingPKR: 0,
    discountPKR: 18500,
    totalPKR: 166500,
    couponApplied: 'ARVIP10',
    paymentMethod: 'easypaisa',
    paymentDetails: {
      accountNumber: '03008492019',
      transactionId: 'EP-98234810294'
    },
    paymentStatus: 'verified',
    trackingNumber: 'TCS-9283746109',
    courier: 'TCS Express',
    orderStatus: 'dispatched',
    timeline: [
      {
        status: 'confirmed',
        label: 'Bespoke Order Confirmed',
        date: 'Aug 26, 2026 - 10:30 AM',
        completed: true,
        notes: 'Payment verified via EasyPaisa. Pattern assigned to Master Master Tailor Riaz.'
      },
      {
        status: 'handcrafted',
        label: 'Hand-Cut & Zardozi Embellishment',
        date: 'Aug 27, 2026 - 04:15 PM',
        completed: true,
        notes: 'Raw silk canvas cut to custom measurements. Zardozi collar hand-stitched.'
      },
      {
        status: 'inspected',
        label: 'Quality Master Inspection & Steam Press',
        date: 'Aug 28, 2026 - 02:00 PM',
        completed: true,
        notes: 'Passed 32-point symmetry & lining inspection. Placed in royal garment case.'
      },
      {
        status: 'dispatched',
        label: 'Handed to TCS Express VIP Logistics',
        date: 'Aug 29, 2026 - 09:45 AM',
        completed: true,
        current: true,
        notes: 'In transit to Lahore Central Hub. Estimated delivery tomorrow.'
      },
      {
        status: 'out_for_delivery',
        label: 'Out for Courier Delivery',
        date: 'Estimated Aug 30, 2026',
        completed: false,
        notes: 'TCS Courier will contact prior to delivery.'
      },
      {
        status: 'delivered',
        label: 'Delivered with Royal Seal',
        date: 'Estimated Aug 31, 2026',
        completed: false,
        notes: 'Signed and handed over.'
      }
    ]
  }
];

export const FAQ_ITEMS = [
  {
    category: 'Bespoke Sizing & Fitting',
    question: 'How do custom bespoke measurements work for Sherwanis & Prince Coats?',
    answer: 'When selecting "Custom Bespoke" on any product, you can enter your exact measurements (Chest, Collar, Shoulder, Sleeve, Kurta Length, Waist) directly on the website, or select "Schedule Virtual Atelier Consultation". Our master tailors review every set of measurements and contact you via WhatsApp for verification before cutting the fabric.'
  },
  {
    category: 'Shipping & Courier',
    question: 'What are delivery timelines within Pakistan and internationally?',
    answer: 'Ready-to-wear pieces ship within 24 hours with 2-4 business days delivery across all cities in Pakistan via TCS / Leopard Courier. Bespoke embroidered Sherwanis & Suits take 10-18 days for meticulous handcrafting. International DHL Express delivery takes 5-7 business days.'
  },
  {
    category: 'Pakistani Payments (PKR)',
    question: 'Which Pakistani payment methods do you accept?',
    answer: 'We proudly support all major Pakistani payment channels: Cash on Delivery (COD) for orders up to PKR 50,000, EasyPaisa Mobile Account / QR, JazzCash Mobile Account / MPIN, Direct Inter-Bank IBFT (HBL, Meezan, Alfalah), and Visa/Mastercard credit/debit cards with 256-bit bank-grade security.'
  },
  {
    category: 'Alterations & Care',
    question: 'What is your alteration and preservation policy?',
    answer: 'For standard size items, we offer a 14-day hassle-free exchange policy. For bespoke tailored pieces, we provide complimentary lifetime alteration adjustments at our Lahore, Islamabad, and Karachi flagship ateliers.'
  },
  {
    category: 'Bespoke Sizing & Fitting',
    question: 'Are fabrics 100% pure natural fibers?',
    answer: 'Yes. Afzaal Rajput uses exclusively certified 100% pure Mulberry Silks, Egyptian Giza Cotton, Italian Micro-Velvet, and pure Himalayan Pashminas. Every garment comes with a certified fabric authenticity tag and spare brass monogram buttons.'
  }
];

export const FAQS = FAQ_ITEMS;

export const INITIAL_COUPONS = [
  {
    id: 'coup-1',
    code: 'ARVIP10',
    discountType: 'percentage' as const,
    discountValue: 10,
    minOrderPKR: 10000,
    maxDiscountPKR: 20000,
    expiryDate: '2026-12-31',
    usageCount: 142,
    usageLimit: 500,
    isActive: true,
    description: '10% Privileged Aristocrat Patron Discount'
  },
  {
    id: 'coup-2',
    code: 'ROYAL15',
    discountType: 'percentage' as const,
    discountValue: 15,
    minOrderPKR: 50000,
    maxDiscountPKR: 35000,
    expiryDate: '2026-11-30',
    usageCount: 68,
    usageLimit: 200,
    isActive: true,
    description: '15% Royal Tier Wedding Couture Discount'
  },
  {
    id: 'coup-3',
    code: 'EID2026',
    discountType: 'flat' as const,
    discountValue: 5000,
    minOrderPKR: 25000,
    expiryDate: '2026-10-15',
    usageCount: 89,
    usageLimit: 300,
    isActive: true,
    description: '₨ 5,000 Flat Voucher on Festive Collections'
  },
  {
    id: 'coup-4',
    code: 'SUMMER20',
    discountType: 'percentage' as const,
    discountValue: 20,
    minOrderPKR: 20000,
    maxDiscountPKR: 15000,
    expiryDate: '2026-09-30',
    usageCount: 34,
    usageLimit: 150,
    isActive: false,
    description: '20% Summer Silk & Giza Cotton Discount'
  }
];

export const INITIAL_SETTINGS = {
  storeName: 'Afzaal Rajput Haute Couture & Bespoke',
  phone: '+92 300 8492019',
  whatsappNumber: '+923008492019',
  supportEmail: 'afzaalrajput54@gmail.com',
  addressLahore: 'Rajput Couture Tower, MM Alam Road, Gulberg III, Lahore, Pakistan',
  addressKarachi: 'Block 4, Clifton Boulevard, Karachi, Pakistan',
  addressIslamabad: 'Beverly Centre, Blue Area, Islamabad, Pakistan',
  standardDeliveryFeePKR: 350,
  expressDeliveryFeePKR: 850,
  freeShippingThresholdPKR: 15000,
  estimatedDaysStandard: '2-4 Business Days (TCS Express)',
  estimatedDaysExpress: '24-48 Hours VIP Courier',
  announcementText: 'Complimentary Express Delivery Across Pakistan on Orders over ₨ 15,000 | 2026 Haute Couture Drop',
  taxPercentage: 0
};

export const INITIAL_HERO_BANNERS = [
  {
    id: 'banner-1',
    title: 'Midnight Velvet Prince Coat',
    subtitle: 'Imperial Italian Micro-Velvet with Hand-Carved Brass Monogram Crests',
    category: 'Prince Coat',
    pricePKR: 85000,
    tag: 'Walima & Evening Gala',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=90&w=1200',
    badge: 'Haute Velvet Edition',
    details: 'Hand-padded floating canvas • Pure silk lining • Hand-engraved crest buttons',
    isActive: true,
    order: 1
  },
  {
    id: 'banner-2',
    title: 'The Royal Sovereign Sherwani',
    subtitle: 'Ivory Raw Mulberry Silk with Antique Dabka, Resham & Zardozi Needlework',
    category: 'Sherwani',
    pricePKR: 165000,
    tag: 'Barat Nuptials Groom',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=90&w=1200',
    badge: 'Heritage Heirloom',
    details: '280 hours master embroidery • Semi-precious stones • Bespoke custom tailoring',
    isActive: true,
    order: 2
  },
  {
    id: 'banner-3',
    title: 'Egyptian 160s Giza Cotton Kurta',
    subtitle: 'Crisp White Long-Staple Cotton with Shadow Stitch & Mother-of-Pearl Buttons',
    category: 'Kurta Pajama',
    pricePKR: 28500,
    tag: 'Festive & Luxury Pret',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=90&w=1200',
    badge: 'Summer Sovereign',
    details: '100% Giza Egyptian Cotton • Hand-tailored collar • Includes matching churidar',
    isActive: true,
    order: 3
  },
  {
    id: 'banner-4',
    title: 'Bespoke 3-Piece Tuxedo',
    subtitle: 'Super 150s Merino Wool with Hand-Stitched Silk Lapels & Hand-Cut Trousers',
    category: 'Bespoke Suits',
    pricePKR: 110000,
    tag: 'Black Tie & Reception',
    image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=90&w=1200',
    badge: 'Savile Row Standard',
    details: 'Full horsehair canvas • Horn buttons • Functional surgeon cuffs',
    isActive: true,
    order: 4
  }
];

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-1',
    name: 'Embroidered Sherwanis',
    slug: 'sherwani',
    filter: 'Sherwani',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
    tag: 'Barat & Groom Couture',
    subtitle: 'Imperial Zardozi & Dabka on Pure Silk',
    countDescription: '12 Exclusive Ensembles',
    isActive: true
  },
  {
    id: 'cat-2',
    name: 'Velvet Prince Coats',
    slug: 'prince-coat',
    filter: 'Prince Coat',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    tag: 'Walima & Evening Soiree',
    subtitle: 'Italian Micro-Velvet with Brass Monogram Crests',
    countDescription: '8 Bespoke Cuts',
    isActive: true
  },
  {
    id: 'cat-3',
    name: 'Egyptian Cotton Kurtas',
    slug: 'kurta-pajama',
    filter: 'Kurta Pajama',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=800',
    tag: 'Festive & Luxury Pret',
    subtitle: '160s Giza Long-Staple Cotton with Shadow Stitch',
    countDescription: '16 Regal Silhouettes',
    isActive: true
  },
  {
    id: 'cat-4',
    name: 'Bespoke 3-Piece Suits',
    slug: 'bespoke-suits',
    filter: 'Bespoke Suits',
    image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=800',
    tag: 'Black Tie & Reception',
    subtitle: 'Super 150s Merino Wool with Hand-Stitched Canvas',
    countDescription: '10 Signature Fits',
    isActive: true
  },
  {
    id: 'cat-5',
    name: 'Pashmina & Silk Shawls',
    slug: 'luxury-shawls',
    filter: 'Luxury Shawls',
    image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800',
    tag: 'Royal Heritage Wraps',
    subtitle: 'Hand-woven Grade-A Pashmina & Silk Matka',
    countDescription: '6 Masterpiece Doshalas',
    isActive: true
  },
  {
    id: 'cat-6',
    name: 'Hand-Quilted Waistcoats',
    slug: 'waistcoats',
    filter: 'Waistcoats',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800',
    tag: 'Mehndi & Sangeet Layering',
    subtitle: 'Raw Silk & Brocade with Hand-Cast Crest Buttons',
    countDescription: '9 Festive Designs',
    isActive: true
  },
  {
    id: 'cat-7',
    name: 'Handmade Velvet Khussas',
    slug: 'footwear-accessories',
    filter: 'Footwear & Accessories',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    tag: 'Handcrafted Heritage Shoes',
    subtitle: 'Genuine Leather Soles & Embroidered Velvet Tops',
    countDescription: '14 Traditional Artisanal Pairs',
    isActive: true
  }
];

