import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { games } from '../data/games';
import { Sword, Compass, Radio, Target, Brain, Award, Users, PlayCircle, Library } from 'lucide-react';
import { motion } from 'framer-motion';

const categoryIcons = {
  Action: <Sword className="w-8 h-8 text-accent" />,
  RPG: <Award className="w-8 h-8 text-accent" />,
  Adventure: <Compass className="w-8 h-8 text-accent" />,
  Shooter: <Target className="w-8 h-8 text-accent" />,
  Strategy: <Brain className="w-8 h-8 text-accent" />,
  Simulation: <PlayCircle className="w-8 h-8 text-accent" />,
  'Sports & Racing': <Radio className="w-8 h-8 text-accent" />,
  Indie: <Users className="w-8 h-8 text-accent" />
};

export const Categories = () => {
  const navigate = useNavigate();

  // Calculate counts per category
  const categoryData = useMemo(() => {
    const counts = {};
    games.forEach((game) => {
      counts[game.category] = (counts[game.category] || 0) + 1;
    });

    return Object.keys(counts).map((category) => ({
      name: category,
      count: counts[category],
      icon: categoryIcons[category] || <Library className="w-8 h-8 text-accent" />
    }));
  }, []);

  const handleCategorySelect = (categoryName) => {
    navigate(`/store?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex items-center gap-3 bg-bg-secondary/40 border border-border-custom p-6 rounded-3xl">
        <div className="p-3 bg-accent/10 border border-accent/20 rounded-2xl text-accent">
          <Library className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-black text-text-primary tracking-tight">Browse Categories</h1>
          <p className="text-xs text-text-muted mt-1">
            Browse our catalog of game keys organized by genre and theme.
          </p>
        </div>
      </div>

      {/* Grid List of Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categoryData.map((category) => (
          <motion.div
            key={category.name}
            onClick={() => handleCategorySelect(category.name)}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="p-6 bg-bg-card border border-border-custom hover:border-accent/40 rounded-2xl shadow-lg cursor-pointer flex flex-col items-center justify-center text-center gap-4 group transition-all duration-300 neon-glow-hover"
          >
            <div className="p-4 bg-bg-secondary/50 rounded-2xl group-hover:bg-accent/10 group-hover:scale-105 border border-border-custom group-hover:border-accent/30 transition-all duration-300">
              {category.icon}
            </div>

            <div>
              <h3 className="font-extrabold text-text-primary group-hover:text-accent transition-colors text-base">
                {category.name}
              </h3>
              <p className="text-xs text-text-muted mt-1">
                {category.count} {category.count === 1 ? 'Game' : 'Games'} Key
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default Categories;
