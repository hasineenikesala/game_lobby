import { create } from 'zustand';

export const useCartStore = create((set, get) => {
  const getInitialCart = () => {
    try {
      const savedCart = localStorage.getItem('gamevault_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      return [];
    }
  };

  const getInitialWishlist = () => {
    try {
      const savedWishlist = localStorage.getItem('gamevault_wishlist');
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (e) {
      return [];
    }
  };

  const saveCart = (cart) => {
    localStorage.setItem('gamevault_cart', JSON.stringify(cart));
  };

  const saveWishlist = (wishlist) => {
    localStorage.setItem('gamevault_wishlist', JSON.stringify(wishlist));
  };

  return {
    cart: getInitialCart(),
    wishlist: getInitialWishlist(),
    isCartOpen: false,

    setCartOpen: (open) => set({ isCartOpen: open }),

    addToCart: (game) => {
      const currentCart = get().cart;
      const existingItem = currentCart.find((item) => item.game.id === game.id);
      let updatedCart;

      if (existingItem) {
        updatedCart = currentCart.map((item) =>
          item.game.id === game.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updatedCart = [...currentCart, { game, quantity: 1 }];
      }

      set({ cart: updatedCart, isCartOpen: true }); // Automatically open cart drawer on add!
      saveCart(updatedCart);
    },

    removeFromCart: (gameId) => {
      const currentCart = get().cart;
      const updatedCart = currentCart.filter((item) => item.game.id !== gameId);
      set({ cart: updatedCart });
      saveCart(updatedCart);
    },

    updateQuantity: (gameId, quantity) => {
      if (quantity <= 0) {
        get().removeFromCart(gameId);
        return;
      }
      const currentCart = get().cart;
      const updatedCart = currentCart.map((item) =>
        item.game.id === gameId ? { ...item, quantity } : item
      );
      set({ cart: updatedCart });
      saveCart(updatedCart);
    },

    clearCart: () => {
      set({ cart: [] });
      saveCart([]);
    },

    // Wishlist Methods
    toggleWishlist: (game) => {
      const currentWishlist = get().wishlist;
      const isInWishlist = currentWishlist.some((item) => item.id === game.id);
      let updatedWishlist;

      if (isInWishlist) {
        updatedWishlist = currentWishlist.filter((item) => item.id !== game.id);
      } else {
        updatedWishlist = [...currentWishlist, game];
      }

      set({ wishlist: updatedWishlist });
      saveWishlist(updatedWishlist);
    },

    isInWishlist: (gameId) => {
      return get().wishlist.some((item) => item.id === gameId);
    },

    // Helper Selectors
    getCartTotal: () => {
      return get().cart.reduce((total, item) => {
        const price = item.game.price;
        const discount = item.game.discountPercentage;
        const finalPrice = discount > 0 ? price * (1 - discount / 100) : price;
        return total + finalPrice * item.quantity;
      }, 0);
    },

    getCartSubtotal: () => {
      return get().cart.reduce((total, item) => {
        return total + item.game.price * item.quantity;
      }, 0);
    },

    getCartCount: () => {
      return get().cart.reduce((count, item) => count + item.quantity, 0);
    }
  };
});
