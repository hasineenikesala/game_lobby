import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SearchBar } from './SearchBar';
import { UserMenu } from './UserMenu';
import { useCartStore } from '../hooks/useCartStore';
import { ShoppingCart, Heart, Compass, LayoutGrid } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();
  const { cart, wishlist, setCartOpen } = useCartStore();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 w-full h-[72px] glass flex items-center px-4 md:px-8 justify-between border-b border-border-custom">
      {/* Brand Logo */}
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-black bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent tracking-wider">
            GAMEVAULT
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-4 text-sm font-semibold text-text-muted">
          <Link
            to="/store"
            className={`flex items-center gap-1.5 py-1 px-3 rounded-lg hover:text-text-primary transition-colors ${
              isActive('/store') ? 'text-accent bg-accent/10 border border-accent/20' : ''
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Store</span>
          </Link>
          <Link
            to="/categories"
            className={`flex items-center gap-1.5 py-1 px-3 rounded-lg hover:text-text-primary transition-colors ${
              isActive('/categories') ? 'text-accent bg-accent/10 border border-accent/20' : ''
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Categories</span>
          </Link>
        </div>
      </div>

      {/* Desktop Search Bar */}
      <div className="hidden md:block flex-grow max-w-md mx-6">
        <SearchBar />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Wishlist Button */}
        <Link
          to="/profile?tab=wishlist"
          className="relative p-2 text-text-muted hover:text-text-primary transition-colors rounded-full hover:bg-bg-secondary focus:outline-none"
          title="Wishlist"
        >
          <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-accent text-accent' : ''}`} />
          {wishlistCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-[9px] font-bold text-text-primary rounded-full flex items-center justify-center">
              {wishlistCount}
            </span>
          )}
        </Link>

        {/* Cart Button */}
        <button
          onClick={() => setCartOpen(true)}
          className="relative p-2 text-text-muted hover:text-text-primary transition-colors rounded-full hover:bg-bg-secondary focus:outline-none"
          title="Open Cart"
        >
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-[9px] font-bold text-text-primary rounded-full flex items-center justify-center animate-bounce">
              {cartCount}
            </span>
          )}
        </button>

        <div className="h-6 w-px bg-border-custom" />

        {/* User Menu */}
        <UserMenu />
      </div>
    </nav>
  );
};
export default Navbar;
