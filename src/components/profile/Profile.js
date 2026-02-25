import React, { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/firebase';
import { useAuth } from '../../context/AuthContext';
import { ToastContainer } from '../Toast';
import { FaChevronRight, FaUserEdit, FaChartLine, FaCog, FaSignOutAlt, FaEye, FaBookmark, FaChartBar } from 'react-icons/fa';
import './Profile.css';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Toast message state
  const [toasts, setToasts] = useState([]);

  // Show toast function with auto-hide
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
  };

  // Remove toast
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      showToast('Logged out successfully');
    } catch (error) {
      showToast('Error logging out');
    }
  };

  // Handle edit profile
  const handleEditProfile = () => {
    showToast('Edit profile - Feature coming soon');
  };

  // Handle view analytics
  const handleViewAnalytics = () => {
    showToast('View analytics - Feature coming soon');
  };

  // Handle manage account
  const handleManageAccount = () => {
    showToast('Manage account - Feature coming soon');
  };

  // Handle saved items click
  const handleSavedItems = () => {
    showToast('Saved items - Feature coming soon');
  };

  // Handle profile views click
  const handleProfileViews = () => {
    showToast('Profile views - Feature coming soon');
  };

  // Handle post impressions click
  const handlePostImpressions = () => {
    showToast('Post impressions - Feature coming soon');
  };

  useEffect(() => {
    const fetchUserData = async () => {
      if (currentUser) {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }
        setLoading(false);
      }
    };

    fetchUserData();
  }, [currentUser]);

  // Default profile photo if user doesn't have one
  const defaultPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a66c2'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";
  
  // Get user display name or email
  const userName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User';
  const userPhoto = currentUser?.photoURL || defaultPhoto;
  const userHeadline = userData?.headline || currentUser?.email || '';

  if (loading) {
    return <div className="profile-page"><div className="profile-container-layout"><div>Loading...</div></div></div>;
  }

  return (
    <div className="profile-page">
      {/* Toast Container - placed outside the grid */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <div className="profile-container-layout">
        {/* Left Sidebar - Profile Summary Card */}
        <div className="profile-left">
          <div className="profile-summary-card">
            <div className="profile-cover-area"></div>
            <div className="profile-avatar-container">
              <img src={userPhoto} alt={userName} className="profile-avatar" />
            </div>
            <div className="profile-user-info">
              <h3 className="profile-user-name">{userName}</h3>
              <p className="profile-user-headline">{userHeadline}</p>
            </div>
            <div className="profile-stats-section">
              <div className="profile-stat-row">
                <span className="profile-stat-label">Connections</span>
                <span className="profile-stat-value">500+</span>
              </div>
              <div className="profile-stat-row">
                <span className="profile-stat-label">Profile views</span>
                <span className="profile-stat-value">42</span>
              </div>
              <div className="profile-stat-row">
                <span className="profile-stat-label">Post impressions</span>
                <span className="profile-stat-value">128</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Content - Stacked Cards */}
        <div className="profile-center">
          {/* 1️⃣ Profile Details Card */}
          <div className="profile-details-card">
            <div className="profile-details-header">
              <h2 className="profile-details-title">Profile details</h2>
              <button className="profile-edit-btn" onClick={handleEditProfile}>
                <FaUserEdit style={{ marginRight: '4px' }} /> Edit profile
              </button>
            </div>
            <div className="profile-detail-row">
              <span className="profile-detail-label">Name</span>
              <span className="profile-detail-value">{userName}</span>
            </div>
            <div className="profile-detail-row">
              <span className="profile-detail-label">Email</span>
              <span className="profile-detail-value">{currentUser?.email}</span>
            </div>
            <div className="profile-detail-row">
              <span className="profile-detail-label">Headline</span>
              <span className="profile-detail-value">{userHeadline || 'Add a headline'}</span>
            </div>
            <div className="profile-detail-row">
              <span className="profile-detail-label">Location</span>
              <span className="profile-detail-value">{userData?.location || 'Add location'}</span>
            </div>
            <div className="profile-detail-row">
              <span className="profile-detail-label">Industry</span>
              <span className="profile-detail-value">{userData?.industry || 'Add industry'}</span>
            </div>
          </div>

          {/* 2️⃣ Activity Card */}
          <div className="profile-activity-card">
            <h2 className="profile-activity-header">Activity</h2>
            <div className="profile-activity-row">
              <span className="profile-activity-label">Posts</span>
              <span className="profile-activity-value">12</span>
            </div>
            <div className="profile-activity-row">
              <span className="profile-activity-label">Comments</span>
              <span className="profile-activity-value">48</span>
            </div>
            <div className="profile-activity-row">
              <span className="profile-activity-label">Articles</span>
              <span className="profile-activity-value">3</span>
            </div>
          </div>

          {/* 3️⃣ Settings & Privacy Card */}
          <div className="profile-settings-card">
            <h2 className="profile-settings-header">Settings & privacy</h2>
            <div className="profile-settings-row" onClick={handleViewAnalytics}>
              <span className="profile-settings-label"><FaChartLine style={{ marginRight: '8px' }} /> View analytics</span>
              <FaChevronRight className="profile-settings-icon" />
            </div>
            <div className="profile-settings-row" onClick={handleManageAccount}>
              <span className="profile-settings-label"><FaCog style={{ marginRight: '8px' }} /> Manage account</span>
              <FaChevronRight className="profile-settings-icon" />
            </div>
            <div className="profile-settings-row" onClick={handleLogout}>
              <span className="profile-settings-label"><FaSignOutAlt style={{ marginRight: '8px' }} /> Sign out</span>
              <FaChevronRight className="profile-settings-icon" />
            </div>
          </div>
        </div>

        {/* Right Sidebar - Quick Links Card */}
        <div className="profile-right">
          <div className="profile-quick-links-card">
            <h3 className="profile-quick-links-header">Quick links</h3>
            <div className="profile-quick-link-item" onClick={handleSavedItems}>
              <span className="profile-quick-link-label"><FaBookmark style={{ marginRight: '8px' }} /> Saved items</span>
              <span className="profile-quick-link-count">8</span>
            </div>
            <div className="profile-quick-link-item" onClick={handleProfileViews}>
              <span className="profile-quick-link-label"><FaEye style={{ marginRight: '8px' }} /> Profile views</span>
              <span className="profile-quick-link-count">42</span>
            </div>
            <div className="profile-quick-link-item" onClick={handlePostImpressions}>
              <span className="profile-quick-link-label"><FaChartBar style={{ marginRight: '8px' }} /> Post impressions</span>
              <span className="profile-quick-link-count">128</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
