import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Public Pages
import { Home } from '../pages/Home';
import { Store } from '../pages/Store';
import { GameDetails } from '../pages/GameDetails';
import { Categories } from '../pages/Categories';
import { SearchResults } from '../pages/SearchResults';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { NotFound } from '../pages/NotFound';

// Protected Pages
import { CartPage } from '../pages/CartPage';
import { Checkout } from '../pages/Checkout';
import { PurchaseSuccess } from '../pages/PurchaseSuccess';
import { UserProfile } from '../pages/UserProfile';

import { ProtectedRoute } from '../components/ProtectedRoute';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/store" element={<Store />} />
      <Route path="/game/:id" element={<GameDetails />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/purchase-success"
        element={
          <ProtectedRoute>
            <PurchaseSuccess />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        }
      />

      {/* 404 Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
export default AppRoutes;
