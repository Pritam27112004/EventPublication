import React, { createContext, useContext, useState, useEffect } from 'react';
import adminService from '../services/adminService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from local storage on mount
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('ieeecs_admin_token');
      const storedUser = localStorage.getItem('ieeecs_admin_user');

      if (storedToken && storedUser) {
        try {
          setToken(storedToken);
          setAdmin(JSON.parse(storedUser));
          // Optionally verify token validity
          const profile = await adminService.getProfile();
          if (profile.success && profile.data) {
            setAdmin(profile.data);
            localStorage.setItem('ieeecs_admin_user', JSON.stringify(profile.data));
          }
        } catch (error) {
          console.warn('[AuthContext] Session expired or invalid:', error.message);
          localStorage.removeItem('ieeecs_admin_token');
          localStorage.removeItem('ieeecs_admin_user');
          setAdmin(null);
          setToken(null);
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const res = await adminService.login(email, password);
    if (res.success && res.data) {
      const { token: newToken, admin: adminData } = res.data;
      localStorage.setItem('ieeecs_admin_token', newToken);
      localStorage.setItem('ieeecs_admin_user', JSON.stringify(adminData));
      setToken(newToken);
      setAdmin(adminData);
      return res;
    }
    throw new Error(res.message || 'Login failed');
  };

  const logout = () => {
    localStorage.removeItem('ieeecs_admin_token');
    localStorage.removeItem('ieeecs_admin_user');
    setAdmin(null);
    setToken(null);
  };

  const updateProfile = async (data) => {
    const res = await adminService.updateProfile(data);
    if (res.success && res.data) {
      setAdmin(res.data);
      localStorage.setItem('ieeecs_admin_user', JSON.stringify(res.data));
      return res;
    }
    throw new Error(res.message || 'Update profile failed');
  };

  const value = {
    admin,
    token,
    isAuthenticated: !!token && !!admin,
    loading,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;

