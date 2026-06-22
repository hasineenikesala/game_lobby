import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../hooks/useCartStore';
import { Home, Compass, Heart, ShoppingCart, User } from 'lucide-react';

export const MobileBottomNav = () => {
  const location = useLocation();
  const { cart, wishlist, setCartOpen } = useCartStore();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const isActive = (path) => location.pathname === path;
  const isProfileWishlist = location.pathname === '/profile' && location.search.includes('tab=wishlist');

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 glass border-t border-border-custom z-40 lg:hidden flex justify-around items-center px-2">
      {/* Home Link */}
      <Link
        to="/"
        className={`flex flex-col items-center justify-center w-12 h-12 text-center rounded-xl transition-all ${
          isActive('/') ? 'text-accent' : 'text-text-muted hover:text-text-primary'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] mt-1 font-bold">Home</span>
      </Link>

      {/* Store Link */}
      <Link
        to="/store"
        className={`flex flex-col items-center justify-center w-12 h-12 text-center rounded-xl transition-all ${
          isActive('/store') ? 'text-accent' : 'text-text-muted hover:text-text-primary'
        }`}
      >
        <Compass className="w-5 h-5" />
        <span className="text-[10px] mt-1 font-bold">Store</span>
      </Link>

      {/* Cart Action (Toggles Drawer) */}
      <button
        onClick={() => setCartOpen(true)}
        className="flex flex-col items-center justify-center w-12 h-12 text-center rounded-xl transition-all text-text-muted hover:text-text-primary relative"
      >
        <ShoppingCart className="w-5 h-5" />
        {cartCount > 0 && (
          <span className="absolute top-1 right-2.5 bg-accent text-text-primary text-[8px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center animate-bounce">
            {cartCount}
          </span>
        )}
        <span className="text-[10px] mt-1 font-bold">Cart</span>
      </button>

      {/* Wishlist Link */}
      <Link
        to="/profile?tab=wishlist"
        className={`flex flex-col items-center justify-center w-12 h-12 text-center rounded-xl transition-all relative ${
          isProfileWishlist ? 'text-accent' : 'text-text-muted hover:text-text-primary'
        }`}
      >
        <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-accent text-accent' : ''}`} />
        {wishlistCount > 0 && (
          <span className="absolute top-1 right-2 bg-accent text-text-primary text-[8px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
        <span className="text-[10px] mt-1 font-bold">Wishlist</span>
      </Link>

      {/* Profile Link */}
      <Link
        to="/profile"
        className={`flex flex-col items-center justify-center w-12 h-12 text-center rounded-xl transition-all ${
          isActive('/profile') && !location.search.includes('tab=wishlist')
            ? 'text-accent'
            : 'text-text-muted hover:text-text-primary'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[10px] mt-1 font-bold">Profile</span>
      </Link>
    </div>
  );
};
export default MobileBottomNav;
