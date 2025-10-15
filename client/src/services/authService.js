import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  // Authentication
  login: (email, password) => {
    return api.post('/auth/login', { email, password });
  },

  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  logout: () => {
    return api.post('/auth/logout');
  },

  getCurrentUser: () => {
    return api.get('/auth/me');
  },

  forgotPassword: (email) => {
    return api.post('/auth/forgot-password', { email });
  },

  resetPassword: (token, password) => {
    return api.post('/auth/reset-password', { token, password });
  },

  // Profile Management
  updateProfile: (profileData) => {
    return api.put('/auth/profile', profileData);
  },

  updatePassword: (currentPassword, newPassword) => {
    return api.put('/auth/password', { currentPassword, newPassword });
  },

  uploadAvatar: (formData) => {
    return api.post('/auth/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  deleteAccount: () => {
    return api.delete('/auth/account');
  },

  // Social Authentication
  googleAuth: (token) => {
    return api.post('/auth/google', { token });
  },

  facebookAuth: (token) => {
    return api.post('/auth/facebook', { token });
  },

  // Email Verification
  sendVerificationEmail: () => {
    return api.post('/auth/send-verification');
  },

  verifyEmail: (token) => {
    return api.post('/auth/verify-email', { token });
  },

  // Two-Factor Authentication
  enable2FA: () => {
    return api.post('/auth/2fa/enable');
  },

  verify2FA: (token) => {
    return api.post('/auth/2fa/verify', { token });
  },

  disable2FA: (password) => {
    return api.post('/auth/2fa/disable', { password });
  }
};



