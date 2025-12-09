import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Game, CartItem, User, Order } from '../types';
import { MOCK_GAMES } from '../constants';

interface StoreContextType {
  games: Game[];
  cart: CartItem[];
  user: User | null;
  wishlist: string[]; // Game IDs
  addToCart: (game: Game) => void;
  removeFromCart: (gameId: string) => void;
  updateQuantity: (gameId: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (gameId: string) => void;
  login: (email: string, role: 'user' | 'admin') => void;
  logout: () => void;
  placeOrder: () => void;
  orders: Order[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children?: ReactNode }) => {
  const [games, setGames] = useState<Game[]>(MOCK_GAMES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Simulate local storage persistence
  useEffect(() => {
    const savedCart = localStorage.getItem('nexus_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    
    const savedUser = localStorage.getItem('nexus_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
        localStorage.setItem('nexus_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('nexus_user');
    }
  }, [user]);

  const addToCart = (game: Game) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === game.id);
      if (existing) {
        return prev.map(item => 
          item.id === game.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...game, quantity: 1 }];
    });
  };

  const removeFromCart = (gameId: string) => {
    setCart(prev => prev.filter(item => item.id !== gameId));
  };

  const updateQuantity = (gameId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === gameId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (gameId: string) => {
    setWishlist(prev => 
      prev.includes(gameId) ? prev.filter(id => id !== gameId) : [...prev, gameId]
    );
  };

  const login = (email: string, role: 'user' | 'admin') => {
    setUser({
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email,
      role,
      avatar: `https://ui-avatars.com/api/?name=${email}&background=06b6d4&color=fff`
    });
  };

  const logout = () => {
    setUser(null);
    clearCart();
  };

  const placeOrder = () => {
    if (!user) return;
    const newOrder: Order = {
        id: 'ord_' + Math.random().toString(36).substr(2, 9),
        userId: user.id,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.discountPrice || item.price) * item.quantity, 0),
        status: 'completed',
        date: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  return (
    <StoreContext.Provider value={{
      games,
      cart,
      user,
      wishlist,
      orders,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      login,
      logout,
      placeOrder
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};