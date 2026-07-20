import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    // Check if user session exists in local storage on mount
    const savedUser = localStorage.getItem('mm_session');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const users = await apiService.getUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      
      if (user) {
        // Redact password for security
        const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone, address: user.address, avatar: user.avatar || '' };
        setCurrentUser(safeUser);
        localStorage.setItem('mm_session', JSON.stringify(safeUser));
        addToast(`Welcome back, ${safeUser.name}!`, 'success');
        return safeUser;
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      addToast(error.message || 'Login failed', 'danger');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('mm_session');
    addToast('Logged out successfully', 'info');
  };

  const register = async (name, email, password, role = 'customer') => {
    setLoading(true);
    try {
      const users = await apiService.getUsers();
      const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existingUser) {
        throw new Error('Email is already registered');
      }

      const newUser = {
        name,
        email,
        password,
        role,
        phone: '',
        address: '',
        avatar: ''
      };

      const createdUser = await apiService.createUser(newUser);
      const safeUser = { 
        id: createdUser.id, 
        name: createdUser.name, 
        email: createdUser.email, 
        role: createdUser.role,
        phone: createdUser.phone,
        address: createdUser.address,
        avatar: createdUser.avatar || ''
      };
      
      setCurrentUser(safeUser);
      localStorage.setItem('mm_session', JSON.stringify(safeUser));
      addToast('Registration successful!', 'success');
      return safeUser;
    } catch (error) {
      addToast(error.message || 'Registration failed', 'danger');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (id, name, phone, address, avatar) => {
    setLoading(true);
    try {
      const updatedUser = await apiService.updateUser(id, { name, phone, address, avatar });
      setCurrentUser(updatedUser);
      localStorage.setItem('mm_session', JSON.stringify(updatedUser));
      addToast('Profile updated successfully!', 'success');
      return updatedUser;
    } catch (error) {
      addToast(error.message || 'Update profile failed', 'danger');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (email) => {
    try {
      const users = await apiService.getUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!user) {
        throw new Error('User not found with this email');
      }
      addToast('Password reset link sent to your email!', 'success');
      return true;
    } catch (error) {
      addToast(error.message || 'Action failed', 'danger');
      throw error;
    }
  };

  const isAuthenticated = !!currentUser;
  const isAdmin = currentUser?.role === 'admin';

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated,
      isAdmin,
      loading,
      login,
      logout,
      register,
      updateProfile,
      forgotPassword
    }}>
      {children}
    </AuthContext.Provider>
  );
};
