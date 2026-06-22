import React, { useMemo } from 'react';
import { games } from '../data/games';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { GameCard } from '../components/GameCard';
import { Compass, Flame, Sparkles, TrendingUp, Percent, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  // Memoize sections based on mock data
  const carouselGames = useMemo(() => games.slice(0, 4), []);

  const trendingGames = useMemo(() => {
    return [...games]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  }, []);

  const newReleases = useMemo(() => {
    return [...games]
      .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))
      .slice(0, 4);
  }, []);

  const topSellers = useMemo(() => {
    // Arbitrary formula for mock "popularity"
    return [...games]
      .filter(g => g.price > 19)
      .sort((a, b) => (b.rating * 1.5) - (a.rating))
      .slice(0, 4);
  }, []);

  const specialDiscounts = useMemo(() => {
    return games.filter(g => g.discountPercentage > 0).slice(0, 4);
  }, []);

  const recommendedGames = useMemo(() => {
    // Mix of indie and highly rated games
    return games.filter(g => g.category === 'Indie' || g.rating >= 4.7).slice(0, 4);
  }, []);

  const SectionHeader = ({ icon, title, subtitle, viewAllLink }) => (
    <div className="flex justify-between items-end mb-6">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-text-primary">
          {icon}
          <h2 className="text-xl md:text-2xl font-black tracking-tight">{title}</h2>
        </div>
        <p className="text-xs text-text-muted">{subtitle}</p>
      </div>
      {viewAllLink && (
        <Link
          to={viewAllLink}
          className="text-xs font-bold text-accent hover:text-accent-hover transition-colors shrink-0 uppercase tracking-wider"
        >
          View All &rarr;
        </Link>
      )}
    </div>
  );

  return (
    <div className="space-y-12">
      {/* Hero Banner Area */}
      <section>
        <FeaturedCarousel games={carouselGames} />
      </section>

      {/* Special Discounts Section */}
      <section>
        <SectionHeader
          icon={<Percent className="w-5 h-5 text-accent" />}
          title="Special Discounts"
          subtitle="Top tier titles with legendary price cuts"
          viewAllLink="/store?sort=discount"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {specialDiscounts.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Trending Games Section */}
      <section>
        <SectionHeader
          icon={<Flame className="w-5 h-5 text-warning" />}
          title="Trending Games"
          subtitle="What the community is playing right now"
          viewAllLink="/store?sort=popularity"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {trendingGames.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* New Releases Section */}
      <section>
        <SectionHeader
          icon={<Sparkles className="w-5 h-5 text-success" />}
          title="New Releases"
          subtitle="Fresh off the digital key press"
          viewAllLink="/store?sort=date"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newReleases.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Top Sellers Section */}
      <section>
        <SectionHeader
          icon={<TrendingUp className="w-5 h-5 text-accent" />}
          title="Top Sellers"
          subtitle="The most sought after game keys"
          viewAllLink="/store?sort=popularity"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {topSellers.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Recommended For You Section */}
      <section className="bg-bg-secondary/40 border border-border-custom p-6 md:p-8 rounded-3xl">
        <SectionHeader
          icon={<Award className="w-5 h-5 text-accent" />}
          title="Recommended For You"
          subtitle="Hand-picked gaming gems based on player reviews"
          viewAllLink="/store?sort=rating"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recommendedGames.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
};
export default Home;
