import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../hooks/useCartStore';
import { X, Trash2, Plus, Minus, ShoppingCart, ShieldCheck } from 'lucide-react';

export const CartDrawer = () => {
  const { cart, isCartOpen, setCartOpen, updateQuantity, removeFromCart, getCartTotal } = useCartStore();
  const navigate = useNavigate();
  const drawerRef = useRef(null);

  // Close drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setCartOpen]);

  const handleCheckoutClick = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black z-40 backdrop-blur-sm"
          />

          {/* Drawer content */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-bg-secondary border-l border-border-custom shadow-2xl z-50 flex flex-col h-full"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-border-custom flex justify-between items-center bg-bg-card/30">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-accent" />
                <h2 className="text-lg font-bold text-text-primary">Your Cart</h2>
                <span className="bg-accent/20 text-accent text-xs font-semibold px-2 py-0.5 rounded-full">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 rounded-full hover:bg-bg-card transition-colors text-text-muted hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items Area */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-bg-card flex items-center justify-center border border-border-custom">
                    <ShoppingCart className="w-8 h-8 text-text-muted" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary text-base">Your cart is empty</h3>
                    <p className="text-text-muted text-xs mt-1">Explore our store and add some keys to get started.</p>
                  </div>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/store');
                    }}
                    className="bg-accent hover:bg-accent-hover text-text-primary px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
                  >
                    Browse Store
                  </button>
                </div>
              ) : (
                cart.map(({ game, quantity }) => {
                  const finalPrice = game.discountPercentage > 0
                    ? game.price * (1 - game.discountPercentage / 100)
                    : game.price;
                  return (
                    <div
                      key={game.id}
                      className="flex gap-3 p-3 bg-bg-card rounded-xl border border-border-custom hover:border-accent/30 transition-all duration-200"
                    >
                      {/* Game Image */}
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-20 h-24 object-cover rounded-lg border border-border-custom flex-shrink-0"
                      />

                      {/* Content details */}
                      <div className="flex-grow flex flex-col justify-between py-0.5">
                        <div>
                          <h4 className="font-bold text-text-primary text-sm line-clamp-1 hover:text-accent cursor-pointer"
                              onClick={() => {
                                setCartOpen(false);
                                navigate(`/game/${game.id}`);
                              }}>
                            {game.title}
                          </h4>
                          <span className="text-xs text-text-muted bg-bg-secondary px-2 py-0.5 rounded border border-border-custom mt-1 inline-block">
                            {game.category}
                          </span>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-border-custom rounded-lg bg-bg-secondary">
                            <button
                              onClick={() => updateQuantity(game.id, quantity - 1)}
                              className="p-1 hover:text-text-primary text-text-muted"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-text-primary">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(game.id, quantity + 1)}
                              className="p-1 hover:text-text-primary text-text-muted"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Price Display */}
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-text-muted line-through">
                              {game.discountPercentage > 0 && `$${(game.price * quantity).toFixed(2)}`}
                            </span>
                            <span className="text-sm font-bold text-accent">
                              ${(finalPrice * quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Trash action */}
                      <button
                        onClick={() => removeFromCart(game.id)}
                        className="p-1 self-start text-text-muted hover:text-danger rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Summary Area */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-border-custom bg-bg-card/40 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-text-muted">
                    <span>Subtotal</span>
                    <span>${cart.reduce((sub, item) => sub + item.game.price * item.quantity, 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-text-muted">
                    <span>Discount Savings</span>
                    <span className="text-success">
                      -${(cart.reduce((sub, item) => sub + item.game.price * item.quantity, 0) - getCartTotal()).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-text-primary font-bold text-base border-t border-border-custom pt-2 mt-1">
                    <span>Total Amount</span>
                    <span className="text-accent text-lg">${getCartTotal().toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <button
                    onClick={handleCheckoutClick}
                    className="w-full bg-accent hover:bg-accent-hover text-text-primary py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40"
                  >
                    <span>Proceed to Checkout</span>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-text-muted mt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-success" />
                    <span>Secure mock Checkout. Keys instantly delivered.</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;
