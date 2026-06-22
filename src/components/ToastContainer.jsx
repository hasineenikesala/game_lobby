import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToastStore } from '../hooks/useToastStore';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';

const icons = {
  success: <CheckCircle className="w-5 h-5 text-success" />,
  warning: <AlertTriangle className="w-5 h-5 text-warning" />,
  danger: <AlertCircle className="w-5 h-5 text-danger" />,
  info: <Info className="w-5 h-5 text-accent" />
};

const bgColors = {
  success: 'border-success/30 bg-bg-secondary/90',
  warning: 'border-warning/30 bg-bg-secondary/90',
  danger: 'border-danger/30 bg-bg-secondary/90',
  info: 'border-accent/30 bg-bg-secondary/90'
};

export const ToastContainer = () => {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed top-24 right-4 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={`flex items-start gap-3 p-4 rounded-xl border glass shadow-2xl pointer-events-auto ${bgColors[toast.type] || bgColors.info}`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {icons[toast.type] || icons.info}
            </div>
            <div className="flex-grow text-sm font-medium text-text-primary">
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 text-text-muted hover:text-text-primary transition-colors focus:outline-none"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
