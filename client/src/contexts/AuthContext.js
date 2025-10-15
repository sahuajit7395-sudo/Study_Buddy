import React, { createContext, useContext, useState, useEffect } from 'react';
// NOTE: Temporarily using mocked auth to avoid backend validation errors.
// When backend is ready, replace mocked sections with authService calls.
// import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      if (token && storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      // Mocked validation (frontend-only)
      if (!email?.includes('@') || (password || '').length < 6) {
        throw new Error('Please enter a valid email and password (min 6 chars).');
      }
      const userData = { id: 'u_' + Date.now(), email, name: email.split('@')[0] };
      const token = 'mock-token';
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setIsAuthenticated(true);
      toast.success('Login successful! Welcome back!');
      return { success: true };
    } catch (error) {
      const message = error?.message || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      // Mocked validation
      const { name, email, password } = userData || {};
      if (!name?.trim() || !email?.includes('@') || (password || '').length < 6) {
        throw new Error('Please enter name, valid email, and password (min 6 chars).');
      }
      const newUser = { id: 'u_' + Date.now(), name: name.trim(), email };
      const token = 'mock-token';
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      setIsAuthenticated(true);
      toast.success('Registration successful! Welcome to Study Buddy!');
      return { success: true };
    } catch (error) {
      const message = error?.message || 'Registration failed';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Mock logout; replace with API call if needed
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      setIsAuthenticated(false);
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateProfile = async (profileData) => {
    // Mocked profile update; replace with API call later
    try {
      setUser((prev) => ({ ...(prev || {}), ...(profileData || {}) }));
      toast.success('Profile updated successfully!');
      return { success: true };
    } catch (error) {
      const message = 'Profile update failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const updatePassword = async (currentPassword, newPassword) => {
    // Mocked password update; replace with API call later
    try {
      if ((newPassword || '').length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      toast.success('Password updated successfully!');
      return { success: true };
    } catch (error) {
      const message = error?.message || 'Password update failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const forgotPassword = async (email) => {
    // Mocked forgot password; replace with API call later
    try {
      if (!email?.includes('@')) {
        throw new Error('Enter a valid email');
      }
      toast.success('Password reset email sent!');
      return { success: true };
    } catch (error) {
      const message = error?.message || 'Password reset failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    updatePassword,
    forgotPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
