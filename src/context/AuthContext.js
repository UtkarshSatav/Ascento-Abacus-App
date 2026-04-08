import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  loginStudent,
  logoutStudent,
  getStoredUser,
  clearSession,
  getSessionKey,
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  async function restoreSession() {
    try {
      const sessionKey = await getSessionKey();
      if (sessionKey) {
        const stored = await getStoredUser();
        if (stored) {
          setUser(stored);
        } else {
          // No stored user data, clear stale session
          await clearSession();
        }
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(identifier, password) {
    const data = await loginStudent(identifier, password);
    setUser(data.user);
    return data;
  }

  async function logout() {
    await logoutStudent();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
