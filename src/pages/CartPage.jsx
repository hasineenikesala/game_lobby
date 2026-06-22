import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCartStore } from '../hooks/useCartStore';
import { Trash2, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight, Home } from 'lucide-react';
import { useToast } from '../hooks/useToastStore';

export const CartPage = () => {
  const navigate = useNavigate();
  const showToast = useToast();
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCartStore();

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      showToast("Your cart is empty", "danger");
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center gap-3 bg-bg-secondary/40 border border-border-custom p-6 rounded-3xl">
        <div className="p-3 bg-accent/10 border border-accent/20 rounded-2xl text-accent">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-black text-text-primary tracking-tight">Shopping Cart</h1>
          <p className="text-xs text-text-muted mt-1">
            Review the issued licenses in your shopping cart before checkout.
          </p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 bg-bg-secondary/20 border border-border-custom p-8 rounded-3xl">
          <div className="w-16 h-16 rounded-full bg-bg-card flex items-center justify-center border border-border-custom">
            <ShoppingBag className="w-8 h-8 text-text-muted" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary text-base">Your shopping cart is empty</h3>
            <p className="text-text-muted text-xs mt-1">Explore our store and add some digital keys to checkout.</p>
          </div>
          <button
            onClick={() => navigate('/store')}
            className="bg-accent hover:bg-accent-hover text-text-primary px-6 py-2.5 rounded-full text-xs font-semibold transition-colors"
          >
            Browse Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map(({ game, quantity }) => {
              const finalPrice = game.discountPercentage > 0
                ? game.price * (1 - game.discountPercentage / 100)
                : game.price;
              return (
                <div
                  key={game.id}
                  className="flex gap-4 p-4 bg-bg-card rounded-2xl border border-border-custom hover:border-accent/30 transition-all duration-200"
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

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-1 border border-border-custom rounded-lg bg-bg-secondary w-fit mt-2">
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
                  </div>

                  {/* Pricing and Action */}
                  <div className="flex flex-col justify-between items-end shrink-0">
                    <button
                      onClick={() => removeFromCart(game.id)}
                      className="p-1.5 border border-border-custom hover:bg-danger/10 hover:text-danger rounded-xl text-text-muted transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-text-muted line-through">
                        {game.discountPercentage > 0 && `$${(game.price * quantity).toFixed(2)}`}
                      </span>
                      <span className="text-sm font-bold text-accent">
                        ${(finalPrice * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Cart Summary Column */}
          <div className="lg:col-span-4 bg-bg-secondary/20 border border-border-custom p-6 rounded-2xl h-fit space-y-6">
            <h2 className="text-sm font-bold text-text-primary uppercase tracking-wider text-accent border-b border-border-custom pb-3">
              Order Summary
            </h2>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-text-muted">
                <span>Items Subtotal</span>
                <span>${cart.reduce((sub, item) => sub + item.game.price * item.quantity, 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Discount Savings</span>
                <span className="text-success">
                  -${(cart.reduce((sub, item) => sub + item.game.price * item.quantity, 0) - getCartTotal()).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-text-primary font-bold text-sm border-t border-border-custom pt-3 mt-2">
                <span>Estimated Total</span>
                <span className="text-accent text-base">${getCartTotal().toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleCheckoutClick}
                className="w-full bg-accent hover:bg-accent-hover text-text-primary py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-text-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-success" />
                <span>Simulated Sandbox Transaction</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default CartPage;
