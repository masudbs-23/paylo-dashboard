'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '@/services/authService';

interface User {
  id: number;
  phone: string;
  pin: string;
  name: string | null;
  profile_image: string;
  user_type: string;
  otp: string | null;
  isverified: boolean;
  last_otp_sent_at: string;
  fcm_token: string | null;
}

interface Wallet {
  id: number;
  user_id: number;
  balance: string;
  created_at: string;
  status: string;
}

interface AuthContextType {
  token: string | null;
  user: User | null;
  wallet: Wallet | null;
  login: (phone: string, pin: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);

  useEffect(() => {
    // Load token and user data from localStorage on mount
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    const storedWallet = localStorage.getItem('wallet');

    if (storedToken) setToken(storedToken);
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedWallet) setWallet(JSON.parse(storedWallet));

    // Also set token in cookies for server-side access
    if (storedToken) {
      document.cookie = `token=${storedToken}; path=/; max-age=86400`;
    }
  }, []);

  const login = async (phone: string, pin: string) => {
    const data = await authService.login({ phone, pin });

    setToken(data.token);
    setUser(data.user);
    setWallet(data.wallet);

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('wallet', JSON.stringify(data.wallet));

    // Set token in cookies for server-side access
    document.cookie = `token=${data.token}; path=/; max-age=86400`;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setWallet(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('wallet');

    // Remove token from cookies
    document.cookie = 'token=; path=/; max-age=0';
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        wallet,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
