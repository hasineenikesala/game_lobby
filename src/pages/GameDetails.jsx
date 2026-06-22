import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { games } from '../data/games';
import { useCartStore } from '../hooks/useCartStore';
import { useAuthStore } from '../hooks/useAuthStore';
import { useToast } from '../hooks/useToastStore';
import { Star, ShieldCheck, Heart, ShoppingBag, CreditCard, Calendar, Laptop, MonitorPlay } from 'lucide-react';
import { motion } from 'framer-motion';

export const GameDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { user } = useAuthStore();
  const { addToCart, toggleWishlist, isInWishlist } = useCartStore();

  // Find game details
  const game = useMemo(() => games.find((g) => g.id === id), [id]);

  const isWishlisted = isInWishlist(game?.id);
  const finalPrice = game ? (game.discountPercentage > 0 ? game.price * (1 - game.discountPercentage / 100) : game.price) : 0;

  // Active screenshot index state
  const [activeImage, setActiveImage] = useState(game?.image || '');

  if (!game) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <h3 className="text-xl font-bold text-text-primary">Game not found</h3>
        <p className="text-sm text-text-muted">The game you are looking for does not exist in our catalog.</p>
        <button
          onClick={() => navigate('/store')}
          className="bg-accent hover:bg-accent-hover text-text-primary px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
        >
          Return to Store
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(game);
    showToast(`${game.title} added to cart!`, 'success');
  };

  const handleBuyNow = () => {
    if (!user) {
      // Show toast and redirect to login
      showToast("Please login to continue your purchase.", "warning");
      navigate('/login', {
        state: {
          from: `/game/${game.id}`,
          message: "Please login to continue your purchase.",
          action: "buy-now"
        }
      });
    } else {
      // Add to cart and redirect to checkout
      addToCart(game);
      navigate('/checkout');
    }
  };

  const renderRatingStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= floorRating ? 'text-warning fill-current' : 'text-text-muted/30'
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="space-y-12">
      {/* Primary columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Cover & Screenshots */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Visual Display */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-border-custom bg-bg-secondary relative">
            <img
              src={activeImage || game.image}
              alt={game.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>

          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-4 gap-3">
            <button
              onClick={() => setActiveImage(game.image)}
              className={`aspect-video rounded-xl overflow-hidden border transition-all ${
                activeImage === game.image ? 'border-accent ring-1 ring-accent' : 'border-border-custom hover:border-text-muted'
              }`}
            >
              <img src={game.image} alt="Cover" className="w-full h-full object-cover" />
            </button>
            {game.screenshots.map((screen, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(screen)}
                className={`aspect-video rounded-xl overflow-hidden border transition-all ${
                  activeImage === screen ? 'border-accent ring-1 ring-accent' : 'border-border-custom hover:border-text-muted'
                }`}
              >
                <img src={screen} alt={`Screenshot ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Game buying information */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Title & Category info */}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] text-accent font-bold bg-accent/15 px-2.5 py-0.5 rounded-lg border border-accent/25 uppercase tracking-wider">
                  {game.category}
                </span>
                <div className="flex gap-1.5 text-text-muted">
                  {game.platform.map((p) => (
                    <span key={p} className="flex items-center text-[10px] font-bold bg-bg-secondary border border-border-custom px-2 py-0.5 rounded-lg">
                      {p === 'PC' || p === 'macOS' ? <Laptop className="w-3 h-3 mr-1" /> : <MonitorPlay className="w-3 h-3 mr-1" />}
                      {p}
                    </span>
                  ))}
                </div>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-text-primary tracking-tight mt-2 leading-snug">
                {game.title}
              </h1>
            </div>

            {/* Rating summary */}
            <div className="flex items-center gap-3 py-1.5 border-y border-border-custom">
              <div className="flex items-center gap-1">
                {renderRatingStars(game.rating)}
              </div>
              <span className="text-xs font-bold text-text-primary">{game.rating} / 5.0</span>
              <span className="text-xs text-text-muted">({game.reviews.length} reviews)</span>
            </div>

            {/* Price display block */}
            <div className="bg-bg-secondary/40 border border-border-custom p-5 rounded-2xl flex justify-between items-center">
              <div>
                <p className="text-xs text-text-muted font-semibold">Digital Key Price</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xl font-black text-text-primary">
                    {game.price === 0 ? 'Free to Play' : `$${finalPrice.toFixed(2)}`}
                  </span>
                  {game.discountPercentage > 0 && (
                    <span className="text-sm text-text-muted line-through">
                      ${game.price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
              {game.discountPercentage > 0 && (
                <div className="bg-accent text-text-primary text-xs font-black px-3 py-1.5 rounded-xl shadow-lg shadow-accent/20">
                  Save {game.discountPercentage}%
                </div>
              )}
            </div>

            {/* Features layout list */}
            <div>
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Game Features</h4>
              <div className="flex flex-wrap gap-2">
                {game.features.map((feat) => (
                  <span key={feat} className="text-xs font-semibold text-text-primary bg-bg-card border border-border-custom py-1 px-3 rounded-full">
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Checkout CTA Buttons */}
          <div className="space-y-3 pt-4 border-t border-border-custom mt-auto">
            <div className="flex gap-3">
              {/* Buy Now (Direct purchase or auth redirect) */}
              <button
                onClick={handleBuyNow}
                className="flex-grow bg-accent hover:bg-accent-hover text-text-primary py-3 px-6 rounded-2xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40"
              >
                <CreditCard className="w-4 h-4" />
                <span>Buy Now</span>
              </button>

              {/* Add to Cart */}
              {game.price > 0 && (
                <button
                  onClick={handleAddToCart}
                  className="bg-bg-card hover:bg-bg-secondary text-text-primary border border-border-custom p-3.5 rounded-2xl transition-colors focus:outline-none"
                  title="Add to Cart"
                >
                  <ShoppingBag className="w-5 h-5 text-accent" />
                </button>
              )}

              {/* Wishlist toggle */}
              <button
                onClick={() => toggleWishlist(game)}
                className={`border p-3.5 rounded-2xl transition-all focus:outline-none ${
                  isWishlisted
                    ? 'bg-accent/10 border-accent/40 text-accent'
                    : 'bg-bg-card border-border-custom text-text-muted hover:text-text-primary'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="flex items-center gap-2 justify-center text-[10px] text-text-muted pt-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Released on {new Date(game.releaseDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
              <span className="text-border-custom">|</span>
              <ShieldCheck className="w-3.5 h-3.5 text-success" />
              <span>Instant Simulated Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Reviews area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-border-custom">
        {/* About the Game details */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg font-black text-text-primary tracking-tight">About The Game</h2>
          <p className="text-text-muted text-sm leading-relaxed whitespace-pre-line bg-bg-secondary/20 p-5 rounded-2xl border border-border-custom">
            {game.description}
            {"\n\n"}
            Experience high-performance gameplay, detailed worlds, and captivating narration. Optimized for your systems, this digital game key grants full access to the official game license.
          </p>
        </div>

        {/* Reviews panel */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-black text-text-primary tracking-tight">Player Reviews</h2>
          <div className="space-y-4">
            {game.reviews.map((rev) => (
              <div key={rev.id} className="p-4 bg-bg-card border border-border-custom rounded-2xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-text-primary">{rev.username}</span>
                  <div className="flex gap-0.5 text-warning">
                    {renderRatingStars(rev.rating)}
                  </div>
                </div>
                <p className="text-text-muted text-xs leading-relaxed">{rev.comment}</p>
                <p className="text-[10px] text-text-muted/60 text-right">{new Date(rev.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default GameDetails;
