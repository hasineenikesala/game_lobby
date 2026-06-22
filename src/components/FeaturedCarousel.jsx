import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Info } from 'lucide-react';

export const FeaturedCarousel = ({ games = [] }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  // We only feature 4 games in the hero carousel
  const featuredGames = games.slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredGames.length);
    }, 6000); // Rotate every 6 seconds

    return () => clearInterval(timer);
  }, [featuredGames.length]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredGames.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + featuredGames.length) % featuredGames.length);
  };

  if (featuredGames.length === 0) return null;

  const activeGame = featuredGames[currentIndex];
  const finalPrice = activeGame.discountPercentage > 0
    ? activeGame.price * (1 - activeGame.discountPercentage / 100)
    : activeGame.price;

  return (
    <div className="relative w-full h-[320px] md:h-[450px] rounded-3xl overflow-hidden border border-border-custom shadow-2xl bg-bg-secondary">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGame.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          {/* Main Cinematic Artwork */}
          <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/70 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent z-10" />
          <img
            src={activeGame.image}
            alt={activeGame.title}
            className="w-full h-full object-cover object-center scale-102"
          />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-12 max-w-xl space-y-4">
        <div className="space-y-2">
          {/* Badge */}
          <span className="bg-accent/20 text-accent border border-accent/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Featured Title
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold text-text-primary tracking-tight line-clamp-2">
            {activeGame.title}
          </h1>
        </div>

        <p className="text-text-muted text-xs md:text-sm leading-relaxed line-clamp-3 md:line-clamp-4">
          {activeGame.description}
        </p>

        {/* Price and CTA Actions */}
        <div className="flex items-center gap-4 pt-2">
          <div className="flex flex-col">
            {activeGame.discountPercentage > 0 && (
              <span className="text-xs text-text-muted line-through">
                ${activeGame.price.toFixed(2)}
              </span>
            )}
            <span className="text-lg md:text-xl font-black text-text-primary">
              {activeGame.price === 0 ? 'Free to Play' : `$${finalPrice.toFixed(2)}`}
            </span>
          </div>

          <button
            onClick={() => navigate(`/game/${activeGame.id}`)}
            className="bg-accent hover:bg-accent-hover text-text-primary px-5 py-2.5 rounded-full font-bold text-xs md:text-sm transition-all duration-200 flex items-center gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Discover Now</span>
          </button>
        </div>
      </div>

      {/* Manual Slide Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-border-custom glass hover:bg-accent hover:border-accent text-text-primary transition-all duration-200 focus:outline-none"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-border-custom glass hover:bg-accent hover:border-accent text-text-primary transition-all duration-200 focus:outline-none"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 right-12 z-30 flex gap-2">
        {featuredGames.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === idx ? 'bg-accent w-6' : 'bg-text-muted/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
export default FeaturedCarousel;
