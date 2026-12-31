import { createContext, useContext, useState } from 'react';
import axios from 'axios';
import { getApiBaseURL } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  /** User is read synchronously from localStorage; no async session bootstrap yet. */
  const loading = false;

  const authenticate = async (path, payload) => {
    const { data } = await axios.post(`${getApiBaseURL()}/auth/${path}`, payload);
    if (!data?.token || !data?.user) throw new Error('Unexpected response from server');
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const login = (email, password) => authenticate('login', { email, password });
  const register = (payload) => authenticate('register', payload);
  const loginWithGoogle = (credential) => authenticate('google', { credential });

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const isAdmin = user?.role === 'admin';
  const isClient = user?.role === 'client';

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginWithGoogle, logout, isAdmin, isClient }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
