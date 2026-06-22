import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../hooks/useCartStore';
import { useAuthStore } from '../hooks/useAuthStore';
import { useToast } from '../hooks/useToastStore';
import { CreditCard, ShoppingBag, ShieldCheck, Check, ArrowRight, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';

export const Checkout = () => {
  const navigate = useNavigate();
  const showToast = useToast();
  
  const { cart, getCartTotal, clearCart } = useCartStore();
  const { addPurchaseToHistory } = useAuthStore();
  
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalAmount = getCartTotal();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      cardNumber: '',
      cardName: '',
      expiry: '',
      cvv: ''
    }
  });

  const handleNextStep = () => {
    if (cart.length === 0) {
      showToast("Your cart is empty", "danger");
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const onSubmitPayment = () => {
    // Validated card info submit
    setStep(3);
  };

  const handleConfirmPurchase = async () => {
    setIsSubmitting(true);
    // Simulate payment processing latency
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      // Add purchase history to auth store and get order object
      const order = addPurchaseToHistory(cart, totalAmount, paymentMethod.toUpperCase());
      
      // Clear shopping cart
      clearCart();
      
      setIsSubmitting(false);
      showToast("Purchase completed successfully!", "success");
      
      // Redirect to success page and pass order object
      navigate('/purchase-success', { state: { order } });
    } catch (err) {
      showToast("Failed to complete purchase. Try again.", "danger");
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0 && step < 4) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-text-primary">No items to checkout</h2>
        <p className="text-xs text-text-muted">Your cart is empty. Add games from our store to start checkout.</p>
        <button
          onClick={() => navigate('/store')}
          className="bg-accent hover:bg-accent-hover text-text-primary px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
        >
          Return to Store
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Checkout Steps Tracker Header */}
      <div className="flex justify-between items-center bg-bg-secondary/40 border border-border-custom p-4 rounded-2xl">
        {[
          { num: 1, label: 'Review Cart' },
          { num: 2, label: 'Payment Method' },
          { num: 3, label: 'Confirm' }
        ].map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              step >= s.num ? 'bg-accent text-text-primary' : 'bg-bg-card border border-border-custom text-text-muted'
            }`}>
              {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
            </span>
            <span className={`text-xs font-bold hidden sm:inline ${
              step >= s.num ? 'text-text-primary' : 'text-text-muted'
            }`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Steps Content body */}
      <div className="bg-bg-secondary/20 border border-border-custom p-6 md:p-8 rounded-2xl shadow-xl">
        
        {/* Step 1: Review Cart */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-black text-text-primary uppercase tracking-wider text-accent flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>Review Your Cart</span>
            </h2>

            {/* List games inside cart */}
            <div className="space-y-3">
              {cart.map(({ game, quantity }) => {
                const finalPrice = game.discountPercentage > 0
                  ? game.price * (1 - game.discountPercentage / 100)
                  : game.price;
                return (
                  <div key={game.id} className="flex items-center justify-between gap-4 p-3 bg-bg-card border border-border-custom rounded-xl text-xs">
                    <div className="flex items-center gap-3">
                      <img src={game.image} alt={game.title} className="w-10 h-12 object-cover rounded-lg border border-border-custom shrink-0" />
                      <div>
                        <h4 className="font-bold text-text-primary line-clamp-1">{game.title}</h4>
                        <p className="text-[10px] text-text-muted mt-0.5">{game.category} key</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-text-primary block">${(finalPrice * quantity).toFixed(2)}</span>
                      <span className="text-[10px] text-text-muted">Qty: {quantity}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Totals Summary */}
            <div className="p-4 bg-bg-card border border-border-custom rounded-xl space-y-1.5 text-xs">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal</span>
                <span>${cart.reduce((sub, item) => sub + item.game.price * item.quantity, 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-text-primary font-bold text-sm border-t border-border-custom pt-2 mt-1">
                <span>Total Amount Due</span>
                <span className="text-accent text-base">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleNextStep}
              className="w-full bg-accent hover:bg-accent-hover text-text-primary py-3 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Payment Selector & Inputs */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-black text-text-primary uppercase tracking-wider text-accent flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              <span>Select Payment Method</span>
            </h2>

            {/* Payment options checkboxes */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'card', name: 'Credit Card' },
                { id: 'paypal', name: 'PayPal' },
                { id: 'wallet', name: 'Wallet Balance' }
              ].map((pm) => (
                <button
                  key={pm.id}
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`p-4 border rounded-xl font-bold text-xs text-center transition-all ${
                    paymentMethod === pm.id
                      ? 'border-accent bg-accent/10 text-text-primary'
                      : 'border-border-custom bg-bg-card hover:bg-bg-secondary text-text-muted'
                  }`}
                >
                  {pm.name}
                </button>
              ))}
            </div>

            {/* Credit Card Input Form */}
            {paymentMethod === 'card' ? (
              <form onSubmit={handleSubmit(onSubmitPayment)} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Card Number</label>
                    <input
                      type="text"
                      {...register("cardNumber", {
                        required: "Required",
                        pattern: { value: /^\d{16}$/, message: "Must be 16 digits" }
                      })}
                      placeholder="1234 5678 1234 5678"
                      className="w-full h-10 px-3 bg-bg-card text-text-primary placeholder-text-muted/40 rounded-xl border border-border-custom focus:outline-none focus:border-accent text-xs"
                    />
                    {errors.cardNumber && <span className="text-[10px] text-danger">{errors.cardNumber.message}</span>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Cardholder Name</label>
                    <input
                      type="text"
                      {...register("cardName", { required: "Required" })}
                      placeholder="John Doe"
                      className="w-full h-10 px-3 bg-bg-card text-text-primary placeholder-text-muted/40 rounded-xl border border-border-custom focus:outline-none focus:border-accent text-xs"
                    />
                    {errors.cardName && <span className="text-[10px] text-danger">{errors.cardName.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Expiry Date</label>
                    <input
                      type="text"
                      {...register("expiry", {
                        required: "Required",
                        pattern: { value: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/, message: "MM/YY" }
                      })}
                      placeholder="MM/YY"
                      className="w-full h-10 px-3 bg-bg-card text-text-primary placeholder-text-muted/40 rounded-xl border border-border-custom focus:outline-none focus:border-accent text-xs"
                    />
                    {errors.expiry && <span className="text-[10px] text-danger">{errors.expiry.message}</span>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">CVV</label>
                    <input
                      type="password"
                      {...register("cvv", {
                        required: "Required",
                        pattern: { value: /^\d{3}$/, message: "3 digits" }
                      })}
                      placeholder="123"
                      className="w-full h-10 px-3 bg-bg-card text-text-primary placeholder-text-muted/40 rounded-xl border border-border-custom focus:outline-none focus:border-accent text-xs"
                    />
                    {errors.cvv && <span className="text-[10px] text-danger">{errors.cvv.message}</span>}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex items-center gap-1 text-text-muted hover:text-text-primary font-bold text-xs"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="ml-auto bg-accent hover:bg-accent-hover text-text-primary px-6 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center gap-1"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6 pt-4 text-center">
                <p className="text-xs text-text-muted leading-relaxed">
                  You will pay using your selected {paymentMethod === 'paypal' ? 'PayPal account' : 'GameVault Wallet balance'}.
                </p>
                <div className="flex gap-4 pt-4 border-t border-border-custom">
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center gap-1 text-text-muted hover:text-text-primary font-bold text-xs"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="ml-auto bg-accent hover:bg-accent-hover text-text-primary px-6 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center gap-1"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Final confirmation review */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-black text-text-primary uppercase tracking-wider text-accent flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>Confirm Purchase</span>
            </h2>

            <div className="space-y-4 p-5 bg-bg-card border border-border-custom rounded-2xl text-xs">
              <div className="space-y-1">
                <span className="text-text-muted uppercase font-bold tracking-wider text-[10px]">Payment Method</span>
                <p className="font-bold text-text-primary capitalize">{paymentMethod} (Mock Integration)</p>
              </div>
              <div className="border-t border-border-custom pt-3 space-y-1">
                <span className="text-text-muted uppercase font-bold tracking-wider text-[10px]">Total Order Price</span>
                <p className="text-lg font-black text-accent">${totalAmount.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[10px] text-text-muted leading-relaxed bg-bg-secondary/40 border border-border-custom p-4 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-success shrink-0" />
              <span>
                By confirming, you authorize this simulated sandbox transaction. Your digital game keys will be generated instantly and delivered to your profile order history.
              </span>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={handlePrevStep}
                disabled={isSubmitting}
                className="flex items-center gap-1 text-text-muted hover:text-text-primary font-bold text-xs disabled:opacity-50"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                onClick={handleConfirmPurchase}
                disabled={isSubmitting}
                className="ml-auto bg-accent hover:bg-accent-hover text-text-primary px-8 py-3 rounded-xl font-bold text-xs transition-colors flex items-center gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <span>Authorize & Pay</span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Checkout;
