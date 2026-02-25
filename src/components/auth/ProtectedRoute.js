import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  // If loading, don't render anything (or show a spinner)
  // This prevents premature redirects before Firebase auth state is determined
  if (loading) {
    return null;
  }

  // If not logged in, redirect to login page
  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  // If logged in, render the protected content
  return children;
};

export default ProtectedRoute;
