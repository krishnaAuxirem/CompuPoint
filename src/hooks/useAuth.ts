import { useState, useEffect, useCallback } from "react";
import { getStoredUser, setStoredUser, clearStoredUser } from "@/lib/auth";
import type { User } from "@/types";

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => getStoredUser());
  const [loading, setLoading] = useState(false);

  const syncUser = useCallback(() => {
    const stored = getStoredUser();
    setUser(stored);
  }, []);

  useEffect(() => {
    syncUser();
    window.addEventListener("storage", syncUser);
    window.addEventListener("auth-change", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("auth-change", syncUser);
    };
  }, [syncUser]);

  const updateUser = (updates: Partial<User>) => {
    const current = user || getStoredUser();
    if (!current) return;
    const updated = { ...current, ...updates };
    setStoredUser(updated);
    setUser(updated);
  };

  const logout = () => {
    clearStoredUser();
    setUser(null);
  };

  const login = (userData: User) => {
    setStoredUser(userData);
    setUser(userData);
  };

  const currentUser = user || getStoredUser();

  return {
    user: currentUser,
    loading,
    isLoggedIn: !!currentUser,
    updateUser,
    logout,
    login,
  };
}
