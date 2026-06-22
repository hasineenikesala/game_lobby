import React, { useState } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle, Key, Copy, Check, Calendar, ArrowRight, ShieldCheck, Home } from 'lucide-react';
import { useToast } from '../hooks/useToastStore';

export const PurchaseSuccess = () => {
  const location = useLocation();
  const showToast = useToast();
  const order = location.state?.order;

  const [copiedKey, setCopiedKey] = useState('');

  const handleCopyKey = (key) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    showToast("Key copied successfully!", "success");
    setTimeout(() => setCopiedKey(''), 2000);
  };

  // If no order object in state, redirect to safety (home page)
  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-4">
      {/* Visual Success Confirmation Banner */}
      <div className="text-center space-y-4 bg-bg-secondary/40 border border-border-custom p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-success/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="w-16 h-16 bg-success/10 border border-success/30 rounded-full flex items-center justify-center mx-auto text-success">
          <CheckCircle className="w-10 h-10" />
        </div>
        
        <div className="space-y-1">
          <span className="text-[10px] text-success font-black bg-success/10 border border-success/20 px-3 py-1 rounded-full uppercase tracking-wider">
            Transaction Confirmed
          </span>
          <h1 className="text-xl md:text-3xl font-black text-text-primary tracking-tight pt-1">
            Thank you for your purchase!
          </h1>
          <p className="text-xs text-text-muted max-w-md mx-auto">
            Order <span className="font-bold text-text-primary">{order.orderId}</span> is complete. Your mock digital keys have been issued below.
          </p>
        </div>
      </div>

      {/* Digital Keys Summary Box */}
      <div className="bg-bg-secondary/20 border border-border-custom p-6 md:p-8 rounded-3xl space-y-5 shadow-xl">
        <h2 className="text-base font-black text-text-primary uppercase tracking-wider text-accent flex items-center gap-2">
          <Key className="w-5 h-5 text-accent" />
          <span>Issued Game Licenses</span>
        </h2>

        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="p-4 bg-bg-card border border-border-custom rounded-2xl space-y-3">
              <div className="flex items-center gap-3">
                <img src={item.image} alt={item.title} className="w-10 h-14 object-cover rounded-lg border border-border-custom shrink-0" />
                <div>
                  <h3 className="font-bold text-text-primary text-sm">{item.title}</h3>
                  <p className="text-[10px] text-text-muted mt-0.5">Quantity: {item.quantity}</p>
                </div>
              </div>

              {/* Keys Column */}
              <div className="flex flex-col gap-2 pt-1">
                {item.keys.map((key, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3 bg-bg-secondary px-3 py-2 rounded-xl border border-border-custom text-xs">
                    <div className="flex items-center gap-2">
                      <Key className="w-3.5 h-3.5 text-success" />
                      <span className="font-mono font-bold text-text-primary tracking-wider select-all">
                        {key}
                      </span>
                    </div>
                    <button
                      onClick={() => handleCopyKey(key)}
                      className="p-1 text-text-muted hover:text-text-primary transition-colors focus:outline-none"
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
          ))}
        </div>

        {/* Order Info block */}
        <div className="p-4 bg-bg-card/50 border border-border-custom rounded-2xl flex flex-wrap justify-between items-center gap-4 text-xs">
          <div className="flex items-center gap-2 text-text-muted">
            <Calendar className="w-4 h-4 text-accent" />
            <span>Date: {order.date}</span>
          </div>
          <div className="text-text-muted">
            Total Paid: <span className="text-accent font-bold text-sm">${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Button Navigation Grid */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            to="/profile?tab=orders"
            className="flex-grow bg-accent hover:bg-accent-hover text-text-primary py-3 px-6 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 text-center"
          >
            <span>Go to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/store"
            className="bg-bg-card hover:bg-bg-secondary text-text-primary border border-border-custom py-3 px-6 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 text-center"
          >
            <Home className="w-4 h-4 text-accent" />
            <span>Browse More Games</span>
          </Link>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[9px] text-text-muted/60 pt-2 border-t border-border-custom">
          <ShieldCheck className="w-3.5 h-3.5 text-success" />
          <span>Keep your generated game keys safe. You can view them anytime on your profile dashboard.</span>
        </div>
      </div>
    </div>
  );
};
export default PurchaseSuccess;
