import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { ToastContainer } from '../components/ToastContainer';
import { MobileBottomNav } from '../components/MobileBottomNav';

export const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary">
      {/* Header Sticky Navbar */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-grow flex flex-col w-full max-w-7xl mx-auto px-4 md:px-8 py-6 pb-24 lg:pb-12">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent slide-in Cart Drawer */}
      <CartDrawer />

      {/* Toast Alert System overlay */}
      <ToastContainer />

      {/* Mobile-only Bottom Navigation Bar */}
      <MobileBottomNav />
    </div>
  );
};
export default MainLayout;
