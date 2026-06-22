import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { games } from '../data/games';
import { GameCard } from '../components/GameCard';
import { Compass, Search } from 'lucide-react';

export const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = useMemo(() => {
    if (!query) return [];
    return games.filter(
      (game) =>
        game.title.toLowerCase().includes(query.toLowerCase()) ||
        game.description.toLowerCase().includes(query.toLowerCase()) ||
        game.category.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bg-secondary/40 border border-border-custom p-6 rounded-3xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-accent/10 border border-accent/20 rounded-2xl text-accent">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-text-primary tracking-tight">Search Results</h1>
            <p className="text-xs text-text-muted mt-1">
              Found <span className="text-text-primary font-bold">{results.length}</span> games matching "{query}"
            </p>
          </div>
        </div>

        <Link
          to="/store"
          className="border border-border-custom bg-bg-card hover:bg-bg-secondary text-text-primary text-xs font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
        >
          <Compass className="w-4 h-4 text-accent" />
          <span>Browse Full Catalog</span>
        </Link>
      </div>

      {/* Grid of matching games */}
      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-bg-card border border-border-custom flex items-center justify-center text-text-muted">
            <Search className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary text-base">No matches found</h3>
            <p className="text-text-muted text-xs mt-1">
              We couldn't find any games matching "{query}". Double-check spelling or try other keywords.
            </p>
          </div>
          <Link
            to="/store"
            className="bg-accent hover:bg-accent-hover text-text-primary px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
};
export default SearchResults;
