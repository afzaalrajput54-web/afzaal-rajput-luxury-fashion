import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  SlidersHorizontal, 
  Search, 
  X, 
  ChevronDown, 
  Sparkles,
  Check,
  RefreshCw
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const ShopPage: React.FC = () => {
  const { 
    products, 
    selectedCategoryFilter, 
    setSelectedCategoryFilter,
    searchQuery,
    setSearchQuery,
    formatPrice
  } = useShop();

  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(250000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const categories = [
    { label: 'All Categories', value: null },
    { label: 'Embroidered Sherwanis', value: 'Sherwani' },
    { label: 'Velvet Prince Coats', value: 'Prince Coat' },
    { label: 'Egyptian Cotton Kurtas', value: 'Kurta Pajama' },
    { label: 'Bespoke 3-Piece Suits', value: 'Bespoke Suits' },
    { label: 'Luxury Pashmina Shawls', value: 'Luxury Shawls' },
    { label: 'Hand-Quilted Waistcoats', value: 'Waistcoats' },
    { label: 'Footwear & Accessories', value: 'Footwear & Accessories' },
  ];

  const collections = [
    'Royal Heritage',
    'Noor-e-Khaas',
    'Imperial Velvet',
    'Modern Aristocrat',
    'Summer Silk'
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Bespoke'];
  
  const colors = [
    { name: 'Midnight Blue', hex: '#0B1B3D' },
    { name: 'White / Ivory', hex: '#FFFFFF' },
    { name: 'Onyx Black', hex: '#111827' },
    { name: 'Emerald Green', hex: '#0B3B24' },
    { name: 'Burgundy Crimson', hex: '#4A0E17' },
    { name: 'Antique Gold', hex: '#D4AF37' }
  ];

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategoryFilter && p.category !== selectedCategoryFilter) {
        return false;
      }
      // Collection filter
      if (selectedCollection && p.collection !== selectedCollection) {
        return false;
      }
      // Size filter
      if (selectedSize && !p.availableSizes.includes(selectedSize) && !p.availableSizes.some(s => s.includes(selectedSize))) {
        return false;
      }
      // Color filter
      if (selectedColor && !p.colors.some(c => c.name.toLowerCase().includes(selectedColor.toLowerCase()))) {
        return false;
      }
      // Price filter
      if (p.pricePKR > maxPrice) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesCat = p.category.toLowerCase().includes(q);
        const matchesFabric = p.fabric.toLowerCase().includes(q);
        const matchesTag = p.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCat && !matchesFabric && !matchesTag) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePKR - b.pricePKR;
      if (sortBy === 'price-desc') return b.pricePKR - a.pricePKR;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0; // featured default
    });
  }, [products, selectedCategoryFilter, selectedCollection, selectedSize, selectedColor, maxPrice, searchQuery, sortBy]);

  const activeFilterCount = 
    (selectedCategoryFilter ? 1 : 0) +
    (selectedCollection ? 1 : 0) +
    (selectedSize ? 1 : 0) +
    (selectedColor ? 1 : 0) +
    (maxPrice < 250000 ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedCategoryFilter(null);
    setSelectedCollection(null);
    setSelectedSize(null);
    setSelectedColor(null);
    setMaxPrice(250000);
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-[#00234E] text-white p-8 sm:p-12 shadow-md border border-[#00234E] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-[10px] font-bold text-amber-300 uppercase tracking-[0.25em] flex items-center justify-center md:justify-start gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            HAUTE COUTURE CATALOGUE
          </span>
          <h1 className="serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            The Bespoke Wardrobe
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl font-sans">
            Explore authentic handcrafted Sherwanis, Prince Coats, Egyptian cotton kurtas, and pure Pashminas tailored in Lahore with nationwide express delivery in PKR.
          </p>
        </div>

        {/* Quick Category Quick-Select Pills */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-end max-w-md">
          {categories.slice(1, 5).map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategoryFilter(cat.value)}
              className={`px-3.5 py-2 text-xs uppercase tracking-wider font-semibold transition-all ${
                selectedCategoryFilter === cat.value
                  ? 'bg-white text-[#00234E] font-bold shadow'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Filter & Products Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Desktop Filter Sidebar */}
        <div className="hidden lg:block space-y-6 bg-white p-6 border border-gray-200 shadow-xs h-fit sticky top-24">
          
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#00234E]" />
              <h3 className="serif font-bold text-sm text-[#00234E] uppercase tracking-wider">
                Refine Selection
              </h3>
            </div>
            {activeFilterCount > 0 && (
              <button
                onClick={resetAllFilters}
                className="text-[11px] text-red-600 hover:text-red-800 font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Search Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">Search</label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search velvet, silk, suit..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-900"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">Garment Category</label>
            <div className="space-y-1">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategoryFilter(cat.value)}
                  className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition-colors flex items-center justify-between ${
                    selectedCategoryFilter === cat.value
                      ? 'bg-[#071530] text-white font-bold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{cat.label}</span>
                  {selectedCategoryFilter === cat.value && <Check className="w-3 h-3 text-amber-300" />}
                </button>
              ))}
            </div>
          </div>

          {/* Collection Filter */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">Atelier Collection</label>
            <div className="space-y-1">
              {collections.map((col, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCollection(selectedCollection === col ? null : col)}
                  className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition-colors flex items-center justify-between ${
                    selectedCollection === col
                      ? 'bg-[#071530] text-white font-bold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{col}</span>
                  {selectedCollection === col && <Check className="w-3 h-3 text-amber-300" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider in PKR */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800 uppercase tracking-wider">Price (PKR)</label>
              <span className="font-bold text-blue-900">{formatPrice(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="15000"
              max="250000"
              step="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-blue-900 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>₨ 15,000</span>
              <span>₨ 250,000+</span>
            </div>
          </div>

          {/* Sizing Filter */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">Sizing</label>
            <div className="flex flex-wrap gap-1.5">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(selectedSize === s ? null : s)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-all ${
                    selectedSize === s
                      ? 'bg-blue-900 text-white border-blue-900 font-bold shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-900'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Main Grid */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Top Bar: Results Count, Active Tags & Sort */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden w-full sm:w-auto px-4 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2"
            >
              <Filter className="w-4 h-4" />
              <span>Filters ({activeFilterCount})</span>
            </button>

            <div className="text-xs text-slate-600 font-medium">
              Showing <strong className="text-slate-900">{filteredProducts.length}</strong> master ensembles
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-50 border border-slate-300 text-xs text-slate-800 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-900 font-medium"
              >
                <option value="featured">Royal Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Atelier Arrivals</option>
              </select>
            </div>
          </div>

          {/* Active Filter Pills */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold">Active:</span>
              {selectedCategoryFilter && (
                <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-900 border border-blue-200 px-2.5 py-1 rounded-full font-medium">
                  {selectedCategoryFilter}
                  <button onClick={() => setSelectedCategoryFilter(null)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedCollection && (
                <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-900 border border-blue-200 px-2.5 py-1 rounded-full font-medium">
                  {selectedCollection}
                  <button onClick={() => setSelectedCollection(null)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedSize && (
                <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-900 border border-blue-200 px-2.5 py-1 rounded-full font-medium">
                  Size: {selectedSize}
                  <button onClick={() => setSelectedSize(null)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-900 border border-blue-200 px-2.5 py-1 rounded-full font-medium">
                  "{searchQuery}"
                  <button onClick={() => setSearchQuery('')}><X className="w-3 h-3" /></button>
                </span>
              )}
              <button
                onClick={resetAllFilters}
                className="text-xs text-red-600 hover:text-red-800 font-bold underline ml-2"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto border border-blue-100">
                <Search className="w-8 h-8 opacity-60" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900">No matching haute couture garments</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try loosening your filter criteria or explore our complete catalogue of handcrafted Sherwanis, Prince Coats, and Bespoke Suits.
              </p>
              <button
                onClick={resetAllFilters}
                className="px-6 py-2.5 bg-[#071530] text-white text-xs font-bold rounded-lg uppercase tracking-wider hover:bg-blue-950 transition-colors shadow"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-sm bg-white p-6 flex flex-col justify-between shadow-2xl">
              <div className="space-y-6 overflow-y-auto pr-1">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <h3 className="font-display font-bold text-sm text-slate-900 uppercase">Filters</h3>
                  <button onClick={() => setIsMobileFilterOpen(false)}><X className="w-5 h-5" /></button>
                </div>

                {/* Categories */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-800">Categories</label>
                  <div className="space-y-1">
                    {categories.map((cat, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setSelectedCategoryFilter(cat.value);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs rounded-lg ${
                          selectedCategoryFilter === cat.value ? 'bg-[#071530] text-white font-bold' : 'text-slate-700 bg-slate-50'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Collections */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-800">Collections</label>
                  <div className="space-y-1">
                    {collections.map((col, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedCollection(selectedCollection === col ? null : col)}
                        className={`w-full text-left px-3 py-2 text-xs rounded-lg ${
                          selectedCollection === col ? 'bg-[#071530] text-white font-bold' : 'text-slate-700 bg-slate-50'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex gap-2">
                <button
                  onClick={resetAllFilters}
                  className="flex-1 py-2.5 border border-slate-300 text-xs font-bold rounded-lg"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 py-2.5 bg-[#071530] text-white text-xs font-bold rounded-lg"
                >
                  View ({filteredProducts.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
