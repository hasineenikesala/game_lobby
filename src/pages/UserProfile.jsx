import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuthStore';
import { useCartStore } from '../hooks/useCartStore';
import { useToast } from '../hooks/useToastStore';
import { User, ShoppingBag, Heart, Settings, Key, Copy, Check, Eye, Trash2, Mail, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export const UserProfile = () => {
  const navigate = useNavigate();
  const showToast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard';

  const { user, updateProfile } = useAuthStore();
  const { wishlist, toggleWishlist, addToCart } = useCartStore();

  const [usernameInput, setUsernameInput] = useState(user?.username || '');
  const [copiedKey, setCopiedKey] = useState('');
  const [activeAvatar, setActiveAvatar] = useState(user?.avatar || '');

  // Keep state sync
  useEffect(() => {
    if (user) {
      setUsernameInput(user.username);
      setActiveAvatar(user.avatar);
    }
  }, [user]);

  // Dicebear avatar seeds to select from
  const avatarSeeds = ['GamerPro', 'ShadowNinja', 'V_Netrunner', 'PixelKing', 'OdinSon', 'CosmoExplorer'];

  const handleCopyKey = (key) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    showToast("Key copied to clipboard!", "success");
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!usernameInput.trim()) {
      showToast("Username cannot be empty", "danger");
      return;
    }
    updateProfile(usernameInput.trim(), activeAvatar);
    showToast("Profile updated successfully!", "success");
  };

  const setTab = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  if (!user) return null; // Handled by ProtectedRoute but safe fallback

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Menu Column */}
      <aside className="lg:col-span-3 space-y-4">
        {/* User Card */}
        <div className="bg-bg-card border border-border-custom p-6 rounded-2xl flex flex-col items-center text-center">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-20 h-20 rounded-full border-2 border-accent shadow-xl bg-bg-primary"
          />
          <h2 className="font-black text-text-primary text-lg mt-3">{user.username}</h2>
          <p className="text-xs text-text-muted mt-0.5">{user.email}</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-col gap-1.5">
          {[
            { id: 'dashboard', label: 'Overview', icon: <User className="w-4 h-4" /> },
            { id: 'orders', label: 'Order History', icon: <ShoppingBag className="w-4 h-4" /> },
            { id: 'wishlist', label: 'Wishlist', icon: <Heart className="w-4 h-4" /> },
            { id: 'settings', label: 'Account Settings', icon: <Settings className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl text-left transition-colors w-full focus:outline-none ${
                activeTab === tab.id
                  ? 'bg-accent text-text-primary shadow-lg shadow-accent/25'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-secondary/50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Right Content Column */}
      <section className="lg:col-span-9 bg-bg-secondary/20 border border-border-custom p-6 md:p-8 rounded-2xl h-fit space-y-6">
        
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-text-primary tracking-tight">Account Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-bg-card border border-border-custom p-5 rounded-2xl space-y-1">
                <span className="text-xs font-semibold text-text-muted">Total Games Owned</span>
                <p className="text-2xl font-black text-accent">
                  {(user.purchaseHistory || []).reduce((acc, order) => acc + order.items.reduce((sum, item) => sum + item.quantity, 0), 0)}
                </p>
              </div>
              <div className="bg-bg-card border border-border-custom p-5 rounded-2xl space-y-1">
                <span className="text-xs font-semibold text-text-muted">Wishlisted Items</span>
                <p className="text-2xl font-black text-accent">{wishlist.length}</p>
              </div>
              <div className="bg-bg-card border border-border-custom p-5 rounded-2xl space-y-1">
                <span className="text-xs font-semibold text-text-muted">Account Tier</span>
                <p className="text-2xl font-black text-success">VIP Member</p>
              </div>
            </div>

            {/* Quick action banners */}
            <div className="bg-bg-card border border-border-custom p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-bold text-text-primary">Looking for new adventures?</h3>
                <p className="text-xs text-text-muted">Check out today's special deals in the game catalog.</p>
              </div>
              <button
                onClick={() => navigate('/store')}
                className="bg-accent hover:bg-accent-hover text-text-primary text-xs font-semibold py-2.5 px-5 rounded-full transition-colors shrink-0"
              >
                Browse Catalog
              </button>
            </div>
          </div>
        )}

        {/* Order History Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-text-primary tracking-tight flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-accent" />
              <span>Purchase History</span>
            </h2>

            {(!user.purchaseHistory || user.purchaseHistory.length === 0) ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <p className="text-sm text-text-muted">You haven't bought any keys yet.</p>
                <button
                  onClick={() => navigate('/store')}
                  className="bg-accent hover:bg-accent-hover text-text-primary text-xs font-semibold py-2.5 px-5 rounded-full transition-colors"
                >
                  Buy Your First Game
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {user.purchaseHistory.map((order) => (
                  <div key={order.orderId} className="bg-bg-card border border-border-custom rounded-2xl overflow-hidden shadow-lg">
                    {/* Order header information */}
                    <div className="p-4 bg-bg-secondary/40 border-b border-border-custom flex flex-wrap justify-between items-center gap-3 text-xs">
                      <div>
                        <span className="text-text-muted">Order ID: </span>
                        <span className="font-bold text-text-primary">{order.orderId}</span>
                      </div>
                      <div className="flex items-center gap-4 text-text-muted font-medium">
                        <span>Date: {order.date}</span>
                        <span>Paid: <span className="text-accent font-bold">${order.total.toFixed(2)}</span></span>
                        <span className="uppercase font-bold bg-bg-secondary px-2 py-0.5 rounded border border-border-custom">
                          {order.paymentMethod}
                        </span>
                      </div>
                    </div>

                    {/* Order games list */}
                    <div className="p-5 space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-3 bg-bg-secondary/20 rounded-xl border border-border-custom">
                          <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.title} className="w-12 h-16 object-cover rounded-lg border border-border-custom shrink-0" />
                            <div>
                              <h4 className="font-bold text-text-primary text-sm">{item.title}</h4>
                              <p className="text-xs text-text-muted mt-0.5">Price: ${item.price.toFixed(2)} x {item.quantity}</p>
                            </div>
                          </div>

                          {/* Digital Game Keys */}
                          <div className="space-y-1.5 shrink-0 max-w-full">
                            <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">
                              Claimed Digital Keys
                            </span>
                            <div className="flex flex-col gap-1">
                              {item.keys.map((key, keyIdx) => (
                                <div key={keyIdx} className="flex items-center gap-2 bg-bg-card px-3 py-1.5 rounded-lg border border-border-custom">
                                  <Key className="w-3.5 h-3.5 text-success shrink-0" />
                                  <span className="text-xs font-mono font-bold text-text-primary select-all tracking-wider">
                                    {key}
                                  </span>
                                  <button
                                    onClick={() => handleCopyKey(key)}
                                    className="p-0.5 text-text-muted hover:text-text-primary transition-colors focus:outline-none"
                                    title="Copy Key"
                                  >
                                    {copiedKey === key ? (
                                      <Check className="w-3.5 h-3.5 text-success" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-text-primary tracking-tight flex items-center gap-2">
              <Heart className="w-5 h-5 text-accent fill-accent" />
              <span>My Wishlist</span>
            </h2>

            {wishlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <p className="text-sm text-text-muted">Your wishlist is currently empty.</p>
                <button
                  onClick={() => navigate('/store')}
                  className="bg-accent hover:bg-accent-hover text-text-primary text-xs font-semibold py-2.5 px-5 rounded-full transition-colors"
                >
                  Explore Games
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {wishlist.map((game) => (
                  <div
                    key={game.id}
                    className="flex gap-4 p-4 bg-bg-card border border-border-custom rounded-2xl hover:border-accent/30 transition-all duration-200"
                  >
                    <img
                      src={game.image}
                      alt={game.title}
                      className="w-16 h-20 object-cover rounded-lg border border-border-custom shrink-0 cursor-pointer"
                      onClick={() => navigate(`/game/${game.id}`)}
                    />
                    <div className="flex-grow flex flex-col justify-between py-0.5">
                      <div>
                        <h3
                          onClick={() => navigate(`/game/${game.id}`)}
                          className="font-bold text-text-primary text-sm hover:text-accent cursor-pointer transition-colors"
                        >
                          {game.title}
                        </h3>
                        <span className="text-[10px] text-text-muted font-bold tracking-wider uppercase bg-bg-secondary px-2 py-0.5 rounded border border-border-custom mt-1 inline-block">
                          {game.category}
                        </span>
                      </div>
                      <div className="text-sm font-black text-accent">
                        {game.price === 0 ? 'Free to Play' : `$${(game.price * (1 - game.discountPercentage / 100)).toFixed(2)}`}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0 self-center">
                      <button
                        onClick={() => addToCart(game)}
                        className="bg-accent hover:bg-accent-hover text-text-primary font-bold text-xs py-2 px-4 rounded-xl transition-colors shrink-0"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => toggleWishlist(game)}
                        className="p-2 border border-border-custom hover:bg-danger/10 hover:text-danger rounded-xl text-text-muted transition-colors"
                        title="Remove Wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-text-primary tracking-tight">Account Settings</h2>

            <form onSubmit={handleUpdateProfile} className="space-y-6">
              {/* Avatar Switcher */}
              <div className="space-y-2">
                <label className="text-xs text-text-muted font-bold uppercase tracking-wider block">
                  Select Custom Avatar
                </label>
                <div className="flex gap-3 flex-wrap">
                  {avatarSeeds.map((seed) => {
                    const avatarUrl = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${seed}`;
                    return (
                      <button
                        key={seed}
                        type="button"
                        onClick={() => setActiveAvatar(avatarUrl)}
                        className={`p-1 rounded-full border-2 bg-bg-primary transition-all focus:outline-none ${
                          activeAvatar === avatarUrl ? 'border-accent scale-110 shadow-lg shadow-accent/20' : 'border-border-custom hover:border-text-muted'
                        }`}
                      >
                        <img src={avatarUrl} alt={seed} className="w-10 h-10 rounded-full" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Username Edit */}
              <div className="space-y-1 max-w-sm">
                <label className="text-xs text-text-muted font-bold uppercase tracking-wider block">
                  Profile Username
                </label>
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="w-full h-11 px-4 bg-bg-card text-text-primary placeholder-text-muted/50 rounded-xl border border-border-custom focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm"
                  placeholder="DemoPlayer"
                />
              </div>

              <div className="space-y-4 pt-4 border-t border-border-custom max-w-md">
                {/* Security settings checks */}
                <div className="flex items-center justify-between p-3 rounded-xl border border-border-custom bg-bg-card/20 text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-accent" />
                    <span className="font-bold text-text-primary">Receive promo newsletters</span>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-accent" />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl border border-border-custom bg-bg-card/20 text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-accent" />
                    <span className="font-bold text-text-primary">Enable simulated 2FA</span>
                  </div>
                  <input type="checkbox" className="w-4 h-4 rounded accent-accent" />
                </div>
              </div>

              {/* Submit Update Profile */}
              <button
                type="submit"
                className="bg-accent hover:bg-accent-hover text-text-primary py-2.5 px-6 rounded-xl font-bold text-xs transition-all duration-200"
              >
                Save Changes
              </button>
            </form>
          </div>
        )}
      </section>
    </div>
  );
};
export default UserProfile;
