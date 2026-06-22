import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, RefreshCw, KeyRound, Cpu } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-bg-secondary border-t border-border-custom text-text-muted mt-auto">
      {/* Features ribbon */}
      <div className="border-b border-border-custom bg-bg-card/10">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-accent flex-shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-text-primary">100% Secure</h4>
              <p className="text-xs text-text-muted mt-0.5">Mock checkout guarantee</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <KeyRound className="w-8 h-8 text-accent flex-shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-text-primary">Instant Delivery</h4>
              <p className="text-xs text-text-muted mt-0.5">Keys delivered to dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RefreshCw className="w-8 h-8 text-accent flex-shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-text-primary">Simulated Refunds</h4>
              <p className="text-xs text-text-muted mt-0.5">14-day mock policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Cpu className="w-8 h-8 text-accent flex-shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-text-primary">Multi-Platform</h4>
              <p className="text-xs text-text-muted mt-0.5">PC, PS5, Xbox, Switch keys</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Branding column */}
        <div className="space-y-4">
          <Link to="/" className="text-xl font-black bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent tracking-wider">
            GAMEVAULT
          </Link>
          <p className="text-xs leading-relaxed">
            GameVault is a premium Steam-inspired mock marketplace for digital game keys. Experience the cleanest game-buying simulation online.
          </p>
        </div>

        {/* Navigation column */}
        <div>
          <h5 className="text-text-primary font-bold text-sm mb-4">Discover</h5>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/store" className="hover:text-text-primary transition-colors">All Games</Link>
            </li>
            <li>
              <Link to="/store?sort=discount" className="hover:text-text-primary transition-colors">Special Offers</Link>
            </li>
            <li>
              <Link to="/categories" className="hover:text-text-primary transition-colors">Categories</Link>
            </li>
            <li>
              <Link to="/store?sort=rating" className="hover:text-text-primary transition-colors">Top Rated</Link>
            </li>
          </ul>
        </div>

        {/* Account column */}
        <div>
          <h5 className="text-text-primary font-bold text-sm mb-4">My Account</h5>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/profile" className="hover:text-text-primary transition-colors">Dashboard</Link>
            </li>
            <li>
              <Link to="/profile?tab=orders" className="hover:text-text-primary transition-colors">Purchase History</Link>
            </li>
            <li>
              <Link to="/profile?tab=wishlist" className="hover:text-text-primary transition-colors">My Wishlist</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-text-primary transition-colors">Sign In</Link>
            </li>
          </ul>
        </div>

        {/* Payment column */}
        <div className="space-y-4">
          <h5 className="text-text-primary font-bold text-sm mb-4">We Accept (Simulated)</h5>
          <div className="flex gap-2 flex-wrap opacity-50">
            <span className="bg-bg-card border border-border-custom px-2 py-1 rounded text-[10px] font-bold">VISA</span>
            <span className="bg-bg-card border border-border-custom px-2 py-1 rounded text-[10px] font-bold">MASTERCARD</span>
            <span className="bg-bg-card border border-border-custom px-2 py-1 rounded text-[10px] font-bold">PAYPAL</span>
            <span className="bg-bg-card border border-border-custom px-2 py-1 rounded text-[10px] font-bold">APPLE PAY</span>
            <span className="bg-bg-card border border-border-custom px-2 py-1 rounded text-[10px] font-bold">STEAM</span>
          </div>
          <p className="text-[10px] text-text-muted leading-tight">
            Designed for demonstration purposes. No real transactions are processed, and no real keys are generated.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-custom py-6 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <span>&copy; {new Date().getFullYear()} GameVault Inc. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-text-primary transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
