import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaUserPlus, FaCheck, FaTimes, FaUserFriends, FaAddressBook, FaBookmark, FaUsers, FaCalendarAlt } from 'react-icons/fa';
import { ToastContainer } from '../Toast';
import './Network.css';

const Network = () => {
  const { currentUser } = useAuth();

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

  // Default profile photo if user doesn't have one
  const defaultPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a66c2'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";
  
  // Get user display name or email
  const userName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User';
  const userPhoto = currentUser?.photoURL || defaultPhoto;

  // Dummy invitations data
  const [invitations, setInvitations] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      headline: 'Senior Software Engineer at Google',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'Michael Chen',
      headline: 'Product Manager at Meta',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: 'Emily Davis',
      headline: 'UX Designer at Apple',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
  ]);

  // Dummy connections data
  const [connections, setConnections] = useState([
    {
      id: 1,
      name: 'John Smith',
      headline: 'Full Stack Developer at Amazon',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'Anna Williams',
      headline: 'Data Scientist at Netflix',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: 'Robert Brown',
      headline: 'DevOps Engineer at Microsoft',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
    },
    {
      id: 4,
      name: 'Lisa Anderson',
      headline: 'Marketing Director at Spotify',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
    }
  ]);

  // Dummy people you may know data
  const [suggestions, setSuggestions] = useState([
    {
      id: 1,
      name: 'David Lee',
      headline: 'Software Engineer at Twitter',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      connections: 12
    },
    {
      id: 2,
      name: 'Jessica Taylor',
      headline: 'Product Designer at Airbnb',
      photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
      connections: 8
    },
    {
      id: 3,
      name: 'Christopher Martinez',
      headline: 'Data Analyst at Uber',
      photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop',
      connections: 15
    },
    {
      id: 4,
      name: 'Amanda White',
      headline: 'Frontend Developer at Stripe',
      photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop',
      connections: 6
    },
    {
      id: 5,
      name: 'Kevin Thompson',
      headline: 'Backend Engineer at Dropbox',
      photo: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop',
      connections: 20
    }
  ]);

  const handleAcceptInvitation = (id) => {
    showToast("Connection accepted");
    setInvitations(invitations.filter(inv => inv.id !== id));
    // Add to connections (in real app, this would be an API call)
    const acceptedInvitation = invitations.find(inv => inv.id === id);
    if (acceptedInvitation) {
      setConnections([...connections, { ...acceptedInvitation, id: Date.now() }]);
    }
  };

  const handleIgnoreInvitation = (id) => {
    showToast("Invitation ignored");
    setInvitations(invitations.filter(inv => inv.id !== id));
  };

  const handleConnect = (suggestionId) => {
    showToast("Connection request sent");
    // Remove the suggestion after connecting
    setSuggestions(suggestions.filter(s => s.id !== suggestionId));
  };

  return (
    <div className="network-page">
      {/* Toast Container - placed outside the grid */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <div className="network-container">
        {/* Left Sidebar - Network Stats */}
        <div className="network-left">
          {/* Manage My Network Card */}
          <div className="manage-network-card">
            <h3>Manage my network</h3>
            <ul className="manage-network-menu">
              <li>
                <FaUserFriends />
                <span>Connections</span>
              </li>
              <li>
                <FaAddressBook />
                <span>Contacts</span>
              </li>
              <li>
                <FaBookmark />
                <span>Following</span>
              </li>
              <li>
                <FaUsers />
                <span>Groups</span>
              </li>
              <li>
                <FaCalendarAlt />
                <span>Events</span>
              </li>
            </ul>
          </div>

          <div className="profile-card">
            <div className="profile-background"></div>
            <div className="profile-card-content">
              <img src={userPhoto} alt={userName} className="profile-photo" />
              <div className="profile-info">
                <h3>{userName}</h3>
                <p className="profile-headline">{currentUser?.email}</p>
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
        </div>

        {/* Center Section - Invitations & Connections */}
        <div className="network-center">
          <div className="manage-network-header">
            <h2>Manage my network</h2>
          </div>

          {/* Invitations Section */}
          {invitations.length > 0 && (
            <div className="invitations-card">
              <div className="card-header">
                <h3>Invitations</h3>
                <span className="invitation-count">{invitations.length}</span>
              </div>
              {invitations.map(invitation => (
                <div key={invitation.id} className="invitation-item">
                  <img src={invitation.photo} alt={invitation.name} className="invitation-photo" />
                  <div className="invitation-info">
                    <h4>{invitation.name}</h4>
                    <p className="invitation-headline">{invitation.headline}</p>
                    <div className="invitation-actions">
                      <button 
                        className="accept-btn"
                        onClick={() => handleAcceptInvitation(invitation.id)}
                      >
                        <FaCheck /> Accept
                      </button>
                      <button 
                        className="ignore-btn"
                        onClick={() => handleIgnoreInvitation(invitation.id)}
                      >
                        <FaTimes /> Ignore
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Connections Section */}
          <div className="connections-card">
            <div className="card-header">
              <h3>Connections</h3>
              <span className="connection-count">{connections.length}</span>
            </div>
            {connections.map(connection => (
              <div key={connection.id} className="connection-item">
                <img src={connection.photo} alt={connection.name} className="connection-photo" />
                <div className="connection-info">
                  <h4>{connection.name}</h4>
                  <p className="connection-headline">{connection.headline}</p>
                </div>
                <button className="message-btn">
                  Message
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar - Suggestions */}
        <div className="network-right">
          <div className="suggestions-card">
            <h3>People you may know</h3>
            {suggestions.map(suggestion => (
              <div key={suggestion.id} className="suggestion-item">
                <img src={suggestion.photo} alt={suggestion.name} className="suggestion-photo" />
                <div className="suggestion-info">
                  <h4>{suggestion.name}</h4>
                  <p className="suggestion-headline">{suggestion.headline}</p>
                  <p className="suggestion-mutual">{suggestion.connections} mutual connections</p>
                  <button 
                    className="connect-btn"
                    onClick={() => handleConnect(suggestion.id)}
                  >
                    <FaUserPlus /> Connect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Network;
