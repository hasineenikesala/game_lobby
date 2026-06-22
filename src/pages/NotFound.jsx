import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, HelpCircle } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="flex-grow flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full text-center space-y-6 bg-bg-secondary/40 border border-border-custom p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-danger/5 rounded-full blur-2xl pointer-events-none" />

        <div className="w-16 h-16 bg-danger/10 border border-danger/30 rounded-full flex items-center justify-center mx-auto text-danger">
          <HelpCircle className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h1 className="text-5xl font-black text-text-primary tracking-tighter">404</h1>
          <h2 className="text-lg font-bold text-text-primary tracking-tight">Mission Out of Bounds</h2>
          <p className="text-xs text-text-muted leading-relaxed max-w-xs mx-auto">
            The page you are looking for has been moved, deleted, or never existed in the database.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-text-primary font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-lg shadow-accent/20"
        >
          <Compass className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
};
export default NotFound;
