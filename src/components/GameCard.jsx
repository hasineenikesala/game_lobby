import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCartStore } from '../hooks/useCartStore';
import { Heart, ShoppingBag, Star, Laptop, MonitorPlay } from 'lucide-react';

export const GameCard = ({ game }) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCartStore();

  const isWishlisted = isInWishlist(game.id);

  const finalPrice = game.discountPercentage > 0
    ? game.price * (1 - game.discountPercentage / 100)
    : game.price;

  const handleCardClick = () => {
    navigate(`/game/${game.id}`);
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    toggleWishlist(game);
  };

  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    addToCart(game);
  };

  // Determine platforms icons
  const renderPlatforms = () => {
    return (
      <div className="flex gap-1.5 text-text-muted mt-1.5">
        {game.platform.map((p) => {
          if (p === 'PC' || p === 'macOS') {
            return <Laptop key={p} className="w-3.5 h-3.5" title={p} />;
          }
          return <MonitorPlay key={p} className="w-3.5 h-3.5" title={p} />;
        })}
      </div>
    );
  };

  return (
    <motion.div
      onClick={handleCardClick}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="bg-bg-card rounded-2xl border border-border-custom hover:border-accent/40 shadow-xl overflow-hidden cursor-pointer flex flex-col h-[380px] group transition-all duration-300 neon-glow-hover relative"
    >
      {/* Cover Image Area */}
      <div className="relative h-48 w-full overflow-hidden bg-bg-secondary/40">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Discount Badge */}
        {game.discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-accent text-text-primary text-xs font-black px-2.5 py-1 rounded-lg shadow-lg">
            -{game.discountPercentage}%
          </div>
        )}

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={handleWishlistClick}
            className={`p-3 rounded-full border border-border-custom glass hover:bg-accent hover:border-accent hover:text-text-primary transition-all duration-200 focus:outline-none ${
              isWishlisted ? 'bg-accent border-accent text-text-primary' : 'text-text-muted'
            }`}
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          
          {game.price > 0 && (
            <button
              onClick={handleAddToCartClick}
              className="p-3 rounded-full border border-border-custom glass hover:bg-accent hover:border-accent hover:text-text-primary text-text-muted transition-all duration-200 focus:outline-none"
              title="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Card Info details */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex justify-between items-start gap-1">
            <h3 className="font-bold text-text-primary text-sm leading-snug line-clamp-1 group-hover:text-accent transition-colors">
              {game.title}
            </h3>
            <div className="flex items-center gap-0.5 text-warning shrink-0 text-xs font-bold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{game.rating}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-1">
            <span className="text-[10px] text-text-muted font-bold tracking-wider uppercase bg-bg-secondary px-2 py-0.5 rounded border border-border-custom">
              {game.category}
            </span>
            {renderPlatforms()}
          </div>
          
          <p className="text-text-muted text-[11px] line-clamp-2 mt-3 leading-relaxed">
            {game.description}
          </p>
        </div>

        {/* Price and Action bar */}
        <div className="flex justify-between items-center mt-4 pt-3 border-t border-border-custom bg-transparent">
          <div className="flex flex-col">
            {game.discountPercentage > 0 && (
              <span className="text-xs text-text-muted line-through">
                ${game.price.toFixed(2)}
              </span>
            )}
            <span className="text-sm font-black text-text-primary">
              {game.price === 0 ? (
                <span className="text-success uppercase tracking-wider text-xs">Free to Play</span>
              ) : (
                `$${finalPrice.toFixed(2)}`
              )}
            </span>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/game/${game.id}`);
            }}
            className="text-xs text-text-muted group-hover:text-accent font-bold transition-colors uppercase tracking-wider"
          >
            Details &rarr;
          </button>
        </div>
      </div>
    </motion.div>
  );
};
export default GameCard;
