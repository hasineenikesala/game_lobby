import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { games } from '../data/games';
import { GameCard } from '../components/GameCard';
import { SlidersHorizontal, X, ArrowUpDown, RefreshCw } from 'lucide-react';

export const Store = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('q') || '';

  // Local filter states
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState(70); // Max is 70 in our mock data
  const [onlyDiscounts, setOnlyDiscounts] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popularity');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Synchronize state with URL search params when they change
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  // Categories & platforms listing
  const categories = ['All', 'Action', 'RPG', 'Adventure', 'Shooter', 'Strategy', 'Simulation', 'Sports & Racing', 'Indie'];
  const platforms = ['PC', 'PS5', 'Xbox Series X', 'Nintendo Switch', 'macOS'];

  // Toggle platform select
  const handlePlatformToggle = (platform) => {
    if (selectedPlatforms.includes(platform)) {
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== platform));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    }
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRange(70);
    setOnlyDiscounts(false);
    setSelectedPlatforms([]);
    setMinRating(0);
    setSortBy('popularity');
    setSearchParams({});
  };

  // Filter and sort computation
  const filteredGames = useMemo(() => {
    return games
      .filter((game) => {
        // Search query match (title or description)
        const matchesSearch = searchQuery
          ? game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            game.description.toLowerCase().includes(searchQuery.toLowerCase())
          : true;

        // Category match
        const matchesCategory = selectedCategory === 'All'
          ? true
          : game.category.toLowerCase() === selectedCategory.toLowerCase();

        // Price match (after discount)
        const finalPrice = game.discountPercentage > 0
          ? game.price * (1 - game.discountPercentage / 100)
          : game.price;
        const matchesPrice = finalPrice <= priceRange;

        // Discount filter match
        const matchesDiscount = onlyDiscounts ? game.discountPercentage > 0 : true;

        // Platform match (game must support all selected platforms)
        const matchesPlatform = selectedPlatforms.length > 0
          ? selectedPlatforms.every((p) => game.platform.includes(p))
          : true;

        // Rating match
        const matchesRating = game.rating >= minRating;

        return matchesSearch && matchesCategory && matchesPrice && matchesDiscount && matchesPlatform && matchesRating;
      })
      .sort((a, b) => {
        const finalPriceA = a.discountPercentage > 0 ? a.price * (1 - a.discountPercentage / 100) : a.price;
        const finalPriceB = b.discountPercentage > 0 ? b.price * (1 - b.discountPercentage / 100) : b.price;

        if (sortBy === 'price-low') return finalPriceA - finalPriceB;
        if (sortBy === 'price-high') return finalPriceB - finalPriceA;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'date') return new Date(b.releaseDate) - new Date(a.releaseDate);
        if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
        
        // Popularity: default (highest rating first, with custom order if needed)
        return b.rating - a.rating;
      });
  }, [searchQuery, selectedCategory, priceRange, onlyDiscounts, selectedPlatforms, minRating, sortBy]);

  // Sidebar Component for Filters
  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category Selection */}
      <div>
        <h3 className="text-sm font-bold text-text-primary mb-3 uppercase tracking-wider text-accent">Genres</h3>
        <div className="flex flex-col gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setSearchParams((prev) => {
                  if (cat === 'All') prev.delete('category');
                  else prev.set('category', cat);
                  return prev;
                });
              }}
              className={`text-left px-3 py-2 text-xs font-semibold rounded-lg transition-colors w-full ${
                selectedCategory === cat
                  ? 'bg-accent text-text-primary'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-card/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price Range Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider text-accent">Max Price</h3>
          <span className="text-xs font-bold text-text-primary bg-bg-secondary px-2 py-0.5 rounded border border-border-custom">${priceRange}</span>
        </div>
        <input
          type="range"
          min="0"
          max="70"
          step="5"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-accent bg-bg-secondary h-1.5 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-text-muted mt-1 font-semibold">
          <span>$0</span>
          <span>$35</span>
          <span>$70</span>
        </div>
      </div>

      {/* Special Deals Checkbox */}
      <div className="flex items-center justify-between p-3 rounded-xl border border-border-custom bg-bg-card/20">
        <label htmlFor="discount-check" className="text-xs font-bold text-text-primary cursor-pointer select-none">
          Special Discounts Only
        </label>
        <input
          type="checkbox"
          id="discount-check"
          checked={onlyDiscounts}
          onChange={(e) => setOnlyDiscounts(e.target.checked)}
          className="w-4 h-4 rounded accent-accent bg-bg-secondary border-border-custom cursor-pointer"
        />
      </div>

      {/* Platforms Filter */}
      <div>
        <h3 className="text-sm font-bold text-text-primary mb-3 uppercase tracking-wider text-accent">Platforms</h3>
        <div className="flex flex-col gap-2">
          {platforms.map((plat) => (
            <div key={plat} className="flex items-center gap-3">
              <input
                type="checkbox"
                id={`plat-${plat}`}
                checked={selectedPlatforms.includes(plat)}
                onChange={() => handlePlatformToggle(plat)}
                className="w-4 h-4 rounded accent-accent bg-bg-secondary border-border-custom cursor-pointer"
              />
              <label htmlFor={`plat-${plat}`} className="text-xs text-text-muted hover:text-text-primary cursor-pointer select-none font-semibold">
                {plat}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h3 className="text-sm font-bold text-text-primary mb-3 uppercase tracking-wider text-accent">Minimum Rating</h3>
        <div className="flex flex-col gap-2">
          {[4.5, 4.0, 3.5, 0].map((rate) => (
            <div key={rate} className="flex items-center gap-3">
              <input
                type="radio"
                name="rating-radio"
                id={`rate-${rate}`}
                checked={minRating === rate}
                onChange={() => setMinRating(rate)}
                className="w-4 h-4 accent-accent bg-bg-secondary border-border-custom cursor-pointer"
              />
              <label htmlFor={`rate-${rate}`} className="text-xs text-text-muted hover:text-text-primary cursor-pointer select-none font-semibold">
                {rate === 0 ? 'Any Rating' : `${rate} Stars & Up`}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={handleResetFilters}
        className="w-full border border-border-custom bg-bg-card hover:bg-bg-secondary text-text-primary hover:text-accent font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Reset Filters</span>
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Search Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-secondary/40 border border-border-custom p-6 rounded-3xl">
        <div>
          <h1 className="text-2xl font-black text-text-primary tracking-tight">Game Catalog</h1>
          <p className="text-xs text-text-muted mt-1">
            {searchQuery
              ? `Search results for "${searchQuery}" (${filteredGames.length} found)`
              : `Browse all games (${filteredGames.length} available)`}
          </p>
        </div>

        {/* Search Input Bar (Internal to Catalog) */}
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchParams((prev) => {
                if (!e.target.value) prev.delete('q');
                else prev.set('q', e.target.value);
                return prev;
              });
            }}
            placeholder="Filter catalog..."
            className="w-full h-10 px-4 bg-bg-card text-text-primary placeholder-text-muted rounded-xl border border-border-custom focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-xs"
          />
        </div>
      </div>

      {/* Toolbar Grid Header */}
      <div className="flex justify-between items-center bg-bg-secondary/20 border-b border-border-custom pb-4">
        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setIsMobileFiltersOpen(true)}
          className="lg:hidden flex items-center gap-2 border border-border-custom bg-bg-card px-4 py-2.5 rounded-xl text-xs font-bold text-text-primary hover:text-accent transition-colors focus:outline-none"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filters</span>
        </button>

        {/* Desktop Filler / Count info */}
        <div className="hidden lg:block text-xs font-semibold text-text-muted">
          Showing <span className="text-text-primary font-bold">{filteredGames.length}</span> of {games.length} products
        </div>

        {/* Sort Select Dropdown */}
        <div className="flex items-center gap-2 ml-auto">
          <ArrowUpDown className="w-3.5 h-3.5 text-text-muted" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-bg-card border border-border-custom text-text-primary px-3 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:border-accent transition-all cursor-pointer"
          >
            <option value="popularity">Sort: Popularity</option>
            <option value="price-low">Sort: Price Low to High</option>
            <option value="price-high">Sort: Price High to Low</option>
            <option value="rating">Sort: Rating</option>
            <option value="date">Sort: Release Date</option>
            <option value="discount">Sort: Special Discounts</option>
          </select>
        </div>
      </div>

      {/* Primary Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column: Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-1 bg-bg-secondary/20 p-5 rounded-2xl border border-border-custom h-fit">
          <FilterContent />
        </aside>

        {/* Right Column: Game Products Grid */}
        <div className="lg:col-span-3">
          {filteredGames.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
              <h3 className="text-lg font-bold text-text-primary">No games match your filters</h3>
              <p className="text-xs text-text-muted max-w-sm">Try resetting some settings or searching for a different keyword.</p>
              <button
                onClick={handleResetFilters}
                className="bg-accent hover:bg-accent-hover text-text-primary font-bold px-5 py-2.5 rounded-full text-xs transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop overlay */}
          <div
            onClick={() => setIsMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Body container */}
          <div className="relative w-80 max-w-full bg-bg-secondary h-full p-6 shadow-2xl overflow-y-auto flex flex-col border-l border-border-custom">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-base font-black text-text-primary">Filter Catalog</h2>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1 rounded-full hover:bg-bg-card transition-colors text-text-muted hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow pb-10">
              <FilterContent />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Store;
