import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, RotateCcw, Car as CarIcon, Sparkles, Filter } from 'lucide-react';
import { Car, FilterState } from '../types';
import { CarCard } from './CarCard';

interface InventorySectionProps {
  cars: Car[];
  onViewDetails: (car: Car) => void;
}

export const InventorySection: React.FC<InventorySectionProps> = ({ cars, onViewDetails }) => {
  // Extract unique brands for filtering
  const brands = useMemo(() => {
    const set = new Set<string>();
    cars.forEach(car => set.add(car.brand));
    return ['All', ...Array.from(set).sort()];
  }, [cars]);

  // Extract unique fuel types
  const fuels = ['All', 'Petrol', 'Diesel'];
  const transmissions = ['All', 'Manual', 'Automatic'];

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    brand: 'All',
    fuel: 'All',
    transmission: 'All',
    maxPrice: 0, // 0 means any
    yearMin: 0,
    bodyType: 'All',
    sortBy: 'featured'
  });

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filtered cars logic
  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      // Search text filter
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const searchable = `${car.brand} ${car.model} ${car.variant} ${car.registration} ${car.fuel} ${car.transmission}`.toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      // Brand filter
      if (filters.brand !== 'All' && car.brand !== filters.brand) {
        return false;
      }

      // Fuel filter
      if (filters.fuel !== 'All' && car.fuel !== filters.fuel) {
        return false;
      }

      // Transmission filter
      if (filters.transmission !== 'All' && car.transmission !== filters.transmission) {
        return false;
      }

      // Year filter
      if (filters.yearMin > 0 && car.year < filters.yearMin) {
        return false;
      }

      // Price filter
      if (filters.maxPrice > 0 && car.price > filters.maxPrice) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'year-desc') return b.year - a.year;
      if (filters.sortBy === 'km-asc') return a.kmDriven - b.kmDriven;
      // Default: featured first
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }, [cars, filters]);

  const resetFilters = () => {
    setFilters({
      search: '',
      brand: 'All',
      fuel: 'All',
      transmission: 'All',
      maxPrice: 0,
      yearMin: 0,
      bodyType: 'All',
      sortBy: 'featured'
    });
  };

  const isFiltered = filters.search !== '' ||
    filters.brand !== 'All' ||
    filters.fuel !== 'All' ||
    filters.transmission !== 'All' ||
    filters.maxPrice > 0 ||
    filters.yearMin > 0;

  return (
    <section id="inventory" className="py-8 sm:py-12 md:py-16 lg:py-20 bg-[#0e131d] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8 md:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available Showroom Inventory</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit']">
              Featured Used Cars at <span className="text-amber-400">HS CARS</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Every vehicle is thoroughly inspected, non-accidental certified, with genuine odometer
              and complete document clearance for hassle-free ownership in Bastar & beyond.
            </p>
          </div>

          {/* Quick Counter & Mobile Filter Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="text-xs sm:text-sm font-semibold text-slate-300 bg-slate-800/80 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border border-slate-700">
              Showing <span className="text-amber-400 font-bold">{filteredCars.length}</span> of {cars.length} Cars
            </span>

            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-black font-bold text-xs"
              id="toggle-mobile-filters"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className={`bg-[#111622] rounded-2xl p-3.5 sm:p-5 border border-slate-800 mb-6 sm:mb-8 shadow-xl ${showMobileFilters ? 'block' : 'hidden md:block'}`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {/* Search Keyword */}
            <div className="lg:col-span-2 relative">
              <label htmlFor="filter-search" className="block text-xs font-semibold text-slate-400 mb-1">
                Search Model or Brand
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="filter-search"
                  type="text"
                  placeholder="e.g. Creta, Thar, Swift, Automatic..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <label htmlFor="filter-brand" className="block text-xs font-semibold text-slate-400 mb-1">
                Brand
              </label>
              <select
                id="filter-brand"
                value={filters.brand}
                onChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
              >
                {brands.map(b => (
                  <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label htmlFor="filter-price" className="block text-xs font-semibold text-slate-400 mb-1">
                Budget / Max Price
              </label>
              <select
                id="filter-price"
                value={filters.maxPrice}
                onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
              >
                <option value={0}>Any Budget</option>
                <option value={700000}>Under ₹7 Lakh</option>
                <option value={1000000}>Under ₹10 Lakh</option>
                <option value={1500000}>Under ₹15 Lakh</option>
                <option value={2000000}>Under ₹20 Lakh</option>
              </select>
            </div>

            {/* Fuel Filter */}
            <div>
              <label htmlFor="filter-fuel" className="block text-xs font-semibold text-slate-400 mb-1">
                Fuel Type
              </label>
              <select
                id="filter-fuel"
                value={filters.fuel}
                onChange={(e) => setFilters(prev => ({ ...prev, fuel: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
              >
                {fuels.map(f => (
                  <option key={f} value={f}>{f === 'All' ? 'All Fuels' : f}</option>
                ))}
              </select>
            </div>

            {/* Transmission Filter */}
            <div>
              <label htmlFor="filter-transmission" className="block text-xs font-semibold text-slate-400 mb-1">
                Transmission
              </label>
              <select
                id="filter-transmission"
                value={filters.transmission}
                onChange={(e) => setFilters(prev => ({ ...prev, transmission: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
              >
                {transmissions.map(t => (
                  <option key={t} value={t}>{t === 'All' ? 'All Transmissions' : t}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Secondary Filter Row: Sort By & Active Filters Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-800 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-medium">Sort by:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'featured', label: 'Featured' },
                  { id: 'price-asc', label: 'Price: Low to High' },
                  { id: 'price-desc', label: 'Price: High to Low' },
                  { id: 'year-desc', label: 'Newest Year' },
                  { id: 'km-asc', label: 'Lowest KM' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setFilters(prev => ({ ...prev, sortBy: s.id as any }))}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      filters.sortBy === s.id
                        ? 'bg-amber-400 text-black font-bold'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {isFiltered && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold px-2 py-1 rounded hover:bg-amber-400/10 transition-colors cursor-pointer"
                id="reset-inventory-filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Cars Cards Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12 sm:py-16 px-4 bg-[#111622] rounded-2xl border border-slate-800 max-w-lg mx-auto">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400">
              <CarIcon className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">No Matching Cars Found</h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-5">
              We couldn't find any vehicles matching your current filter criteria. Try adjusting your
              search or contact HS CARS directly to source your desired vehicle in Jagdalpur.
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs sm:text-sm shadow hover:bg-amber-300 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Show All Available Cars</span>
            </button>
          </div>
        )}

        {/* Dealership Stock Transparency Note */}
        <div className="mt-8 sm:mt-10 md:mt-12 p-3.5 sm:p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-400 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>
            Looking for a specific model not listed here? Call HS CARS at{' '}
            <a href="tel:07000392382" className="text-amber-400 font-bold hover:underline">
              070003 92382
            </a>{' '}
            — we regularly update our showroom inventory in Jagdalpur.
          </span>
        </div>
      </div>
    </section>
  );
};
