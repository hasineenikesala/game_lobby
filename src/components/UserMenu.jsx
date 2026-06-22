import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuthStore';
import { useToastStore } from '../hooks/useToastStore';
import { User, LogOut, ShoppingBag, Settings, ChevronDown } from 'lucide-react';

export const UserMenu = () => {
  const { user, logout } = useAuthStore();
  const showToast = useToast();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    showToast("Logged out successfully.", "success");
    navigate('/');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="text-text-muted hover:text-text-primary text-sm font-semibold transition-colors py-2 px-3"
        >
          Sign In
        </Link>
        <Link
          to="/register"
          className="bg-accent hover:bg-accent-hover text-text-primary text-sm font-semibold py-2 px-4 rounded-full transition-all duration-200 shadow-md shadow-accent/20"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 p-1.5 rounded-full hover:bg-bg-secondary transition-colors focus:outline-none"
      >
        <img
          src={user.avatar}
          alt={user.username}
          className="w-8 h-8 rounded-full border border-accent/40 bg-bg-primary"
        />
        <span className="hidden md:inline text-sm font-semibold text-text-primary pr-1">
          {user.username}
        </span>
        <ChevronDown className="w-4 h-4 text-text-muted hidden md:inline" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-border-custom glass shadow-2xl overflow-hidden z-50 py-2">
          <div className="px-4 py-2 border-b border-border-custom">
            <p className="text-xs text-text-muted">Signed in as</p>
            <p className="text-sm font-bold text-text-primary truncate">{user.username}</p>
            <p className="text-xs text-text-muted truncate">{user.email}</p>
          </div>
          
          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-text-muted hover:text-text-primary hover:bg-bg-secondary/50 transition-colors"
          >
            <User className="w-4 h-4" />
            My Dashboard
          </Link>
          
          <Link
            to="/profile?tab=orders"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-text-muted hover:text-text-primary hover:bg-bg-secondary/50 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Order History
          </Link>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-danger hover:bg-danger/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};
// Help helper for imports
import { useToast } from '../hooks/useToastStore';
