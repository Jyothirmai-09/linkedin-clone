import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Profile from './components/profile/Profile';
import Feed from './components/posts/Feed';
import Network from './components/network/Network';
import Jobs from './components/jobs/Jobs';
import Messaging from './components/messaging/Messaging';
import Notifications from './components/notifications/Notifications';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Navbar from './components/Navbar';
import './App.css';

// Main app layout (with Navbar) - for authenticated pages only
const MainLayout = () => {
  const { currentUser } = useAuth();

  return (
    <div className="App">
      {currentUser && <Navbar />}
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

const AppRoutes = () => {
  const { loading, currentUser } = useAuth();

  // Show nothing while loading to prevent premature renders
  if (loading) {
    return null;
  }

  return (
    <Routes>
      {/* Public routes - no layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {/* Protected routes - with main layout */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<Navigate to="/feed" />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/network" element={<Network />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route
          path="/messaging"
          element={<Messaging />}
        />
        <Route
          path="/notifications"
          element={<Notifications />}
        />
        <Route
          path="/profile"
          element={<Profile />}
        />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
