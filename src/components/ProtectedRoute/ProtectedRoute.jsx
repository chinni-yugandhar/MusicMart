import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from '../Loader/Loader';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { currentUser, isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullPage />;
  }

  if (!isAuthenticated) {
    // Redirect to login page but save current location to return back
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    // Redirection if unauthorized (regular user trying to access admin dashboard)
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
