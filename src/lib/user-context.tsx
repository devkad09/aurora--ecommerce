import React, { createContext, useContext, useState, useEffect } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

type UserContextType = {
  user: User | null;
  isLoggedIn: boolean;
  wishlist: Set<string>;
  compareList: Set<string>;
  login: (user: User) => void;
  logout: () => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [compareList, setCompareList] = useState<Set<string>>(new Set());
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem("aurora_wishlist");
      const savedCompare = localStorage.getItem("aurora_compare");
      
      if (savedWishlist) {
        setWishlist(new Set(JSON.parse(savedWishlist)));
      }
      if (savedCompare) {
        setCompareList(new Set(JSON.parse(savedCompare)));
      }
    } catch (error) {
      console.error("Failed to load user data from localStorage:", error);
    }
    setIsHydrated(true);
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("aurora_wishlist", JSON.stringify(Array.from(wishlist)));
    }
  }, [wishlist, isHydrated]);

  // Save compareList to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("aurora_compare", JSON.stringify(Array.from(compareList)));
    }
  }, [compareList, isHydrated]);

  const login = (newUser: User) => setUser(newUser);
  const logout = () => setUser(null);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(productId) ? next.delete(productId) : next.add(productId);
      return next;
    });
  };

  const toggleCompare = (productId: string) => {
    setCompareList((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else if (next.size < 4) {
        next.add(productId);
      }
      return next;
    });
  };

  return (
    <UserContext.Provider value={{ user, isLoggedIn: !!user, wishlist, compareList, login, logout, toggleWishlist, toggleCompare }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
}
