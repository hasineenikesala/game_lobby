import { create } from 'zustand';

export const useAuthStore = create((set, get) => {
  // Get active user session on startup
  const getInitialUser = () => {
    try {
      const existingUsers = localStorage.getItem('gamevault_users');
      if (!existingUsers) {
        const defaultUsers = [
          {
            id: 'usr_demo123',
            username: 'DemoPlayer',
            email: 'test@test.com',
            password: '123456',
            avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=DemoPlayer',
            purchaseHistory: [],
            accountSettings: {
              newsletter: true,
              twoFactor: false
            }
          }
        ];
        localStorage.setItem('gamevault_users', JSON.stringify(defaultUsers));
      }

      const activeUser = localStorage.getItem('gamevault_active_user');
      return activeUser ? JSON.parse(activeUser) : null;
    } catch (e) {
      console.error("Failed to parse active user", e);
      return null;
    }
  };

  return {
    user: getInitialUser(),
    error: null,
    loading: false,

    login: async (email, password) => {
      set({ loading: true, error: null });
      // Simulate network latency
      await new Promise((resolve) => setTimeout(resolve, 800));

      try {
        const users = JSON.parse(localStorage.getItem('gamevault_users') || '[]');
        const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!existingUser) {
          throw new Error('User not found. Please register first.');
        }

        if (existingUser.password !== password) {
          throw new Error('Invalid email or password.');
        }

        // Exclude password from active user session
        const { password: _, ...userSession } = existingUser;
        localStorage.setItem('gamevault_active_user', JSON.stringify(userSession));
        set({ user: userSession, loading: false });
        return userSession;
      } catch (err) {
        set({ error: err.message, loading: false });
        throw err;
      }
    },

    register: async (username, email, password) => {
      set({ loading: true, error: null });
      await new Promise((resolve) => setTimeout(resolve, 800));

      try {
        const users = JSON.parse(localStorage.getItem('gamevault_users') || '[]');
        
        if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
          throw new Error('Email is already registered.');
        }
        
        if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
          throw new Error('Username is already taken.');
        }

        const newUser = {
          id: 'usr_' + Math.random().toString(36).substring(2, 9),
          username,
          email,
          password, // Stored plain text for mock purposes
          avatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(username)}`,
          purchaseHistory: [],
          accountSettings: {
            newsletter: true,
            twoFactor: false
          }
        };

        users.push(newUser);
        localStorage.setItem('gamevault_users', JSON.stringify(users));

        // Auto log in after registration (exclude password)
        const { password: _, ...userSession } = newUser;
        localStorage.setItem('gamevault_active_user', JSON.stringify(userSession));
        set({ user: userSession, loading: false });
        return userSession;
      } catch (err) {
        set({ error: err.message, loading: false });
        throw err;
      }
    },

    logout: () => {
      localStorage.removeItem('gamevault_active_user');
      set({ user: null, error: null });
    },

    updateProfile: (username, avatar) => {
      const currentUser = get().user;
      if (!currentUser) return;

      const updatedUser = { ...currentUser, username, avatar };
      
      // Update active user
      localStorage.setItem('gamevault_active_user', JSON.stringify(updatedUser));

      // Update in users registry
      const users = JSON.parse(localStorage.getItem('gamevault_users') || '[]');
      const updatedUsers = users.map(u => {
        if (u.id === currentUser.id) {
          return { ...u, username, avatar };
        }
        return u;
      });
      localStorage.setItem('gamevault_users', JSON.stringify(updatedUsers));

      set({ user: updatedUser });
    },

    addPurchaseToHistory: (items, total, paymentMethod) => {
      const currentUser = get().user;
      if (!currentUser) return;

      // Generate key for each purchased game
      const purchasedGames = items.map(item => {
        const generatedKeys = Array.from({ length: item.quantity }, () => 
          Array.from({ length: 4 }, () => Math.random().toString(36).substring(2, 6).toUpperCase()).join('-')
        );

        return {
          id: item.game.id,
          title: item.game.title,
          image: item.game.image,
          price: item.game.price,
          quantity: item.quantity,
          keys: generatedKeys
        };
      });

      const order = {
        orderId: 'ord_' + Math.random().toString(36).substring(2, 9),
        date: new Date().toISOString().split('T')[0],
        items: purchasedGames,
        total: total,
        paymentMethod: paymentMethod
      };

      const users = JSON.parse(localStorage.getItem('gamevault_users') || '[]');
      const updatedUsers = users.map(u => {
        if (u.id === currentUser.id) {
          const history = u.purchaseHistory || [];
          return { ...u, purchaseHistory: [order, ...history] };
        }
        return u;
      });
      localStorage.setItem('gamevault_users', JSON.stringify(updatedUsers));

      const updatedUser = {
        ...currentUser,
        purchaseHistory: [order, ...(currentUser.purchaseHistory || [])]
      };
      localStorage.setItem('gamevault_active_user', JSON.stringify(updatedUser));
      set({ user: updatedUser });
      return order;
    }
  };
});
