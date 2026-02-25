import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaEye, FaBookmark } from 'react-icons/fa';
import './SidebarLeft.css';

const SidebarLeft = () => {
  const { currentUser } = useAuth();

  // Default profile photo if user doesn't have one
  const defaultPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a66c2'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";
  
  // Get user display name or email
  const userName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User';
  const firstName = userName.split(' ')[0];
  const userEmail = currentUser?.email || '';
  const userPhoto = currentUser?.photoURL || defaultPhoto;

  // Dummy network connections data
  const dummyConnections = [
    { id: 1, name: 'Jane Smith', headline: 'Product Manager at TechCorp', photo: 'https://via.placeholder.com/40' },
    { id: 2, name: 'Mike Johnson', headline: 'UX Designer at StartupXYZ', photo: 'https://via.placeholder.com/40' },
    { id: 3, name: 'Sarah Wilson', headline: 'Data Scientist at BigData Inc', photo: 'https://via.placeholder.com/40' },
    { id: 4, name: 'Alex Brown', headline: 'Full Stack Developer at CodeMasters', photo: 'https://via.placeholder.com/40' },
    { id: 5, name: 'Emily Davis', headline: 'Marketing Specialist at BrandCo', photo: 'https://via.placeholder.com/40' },
    { id: 6, name: 'Chris Lee', headline: 'DevOps Engineer at CloudTech', photo: 'https://via.placeholder.com/40' },
  ];

  return (
    <div className="sidebar-left">
      <div className="profile-card">
        <div className="profile-background"></div>
        <div className="profile-card-content">
          <img src={userPhoto} alt={userName} className="profile-photo" />
          <div className="profile-info">
            <h3>{userName}</h3>
            <p className="profile-headline">{userEmail}</p>
          </div>
        </div>
        <div className="profile-stats">
          <div className="stat-item">
            <div className="stat-left">
              <span className="stat-label">Connections</span>
              <span className="stat-count">500+</span>
            </div>
          </div>
          <div className="stat-item grow-item">
            <span className="stat-label">Grow your network</span>
          </div>
        </div>
      </div>

      <div className="sidebar-card">
        <div className="sidebar-item">
          <span className="sidebar-item-text">Who viewed your profile</span>
          <span className="sidebar-item-count">42</span>
        </div>
        <div className="sidebar-item">
          <span className="sidebar-item-text">Post impressions</span>
          <span className="sidebar-item-count">128</span>
        </div>
      </div>

      <div className="sidebar-card saved-items">
        <span className="saved-items-label">Saved items</span>
        <span className="saved-items-count">5</span>
      </div>

      <div className="sidebar-card community-card">
        <span className="community-label">Groups</span>
        <div className="sidebar-item">
          <span className="sidebar-item-text">Software Engineers</span>
          <span className="sidebar-item-count">1.2K</span>
        </div>
        <div className="sidebar-item">
          <span className="sidebar-item-text">React Developers</span>
          <span className="sidebar-item-count">856</span>
        </div>
        <div className="sidebar-item">
          <span className="sidebar-item-text">Tech Jobs</span>
          <span className="sidebar-item-count">2.3K</span>
        </div>
      </div>
    </div>
  );
};

export default SidebarLeft;
