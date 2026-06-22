import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../hooks/useAuthStore';
import { useToastStore } from '../hooks/useToastStore';

export const ProtectedRoute = ({ children }) => {
  const { user } = useAuthStore();
  const location = useLocation();
  const showToast = useToastStore((state) => state.showToast);

  useEffect(() => {
    if (!user) {
      showToast("Please login to continue.", "warning");
    }
  }, [user, showToast]);

  if (!user) {
    // Save the location they were trying to access to redirect them back after login
    return <Navigate to="/login" state={{ from: location, message: "Please login to continue your purchase." }} replace />;
  }

  return children;
};
