import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AuthUser } from '../types';
import { DEMO_USERS, DEMO_PASSWORD } from '../data/mockData';

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('pgma_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('pgma_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    await new Promise(r => setTimeout(r, 800));
    const found = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      return { success: false, error: 'Adresse email inconnue ou accès non autorisé.' };
    }
    if (password !== DEMO_PASSWORD) {
      return { success: false, error: 'Mot de passe incorrect. Vérifiez vos identifiants.' };
    }
    const authed = { ...found, lastLogin: new Date().toISOString() };
    setUser(authed);
    localStorage.setItem('pgma_user', JSON.stringify(authed));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pgma_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
