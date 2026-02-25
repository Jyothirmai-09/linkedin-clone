import React, { useState, useEffect } from 'react';
import { ToastContainer } from '../Toast';
import './Notifications.css';

// Dummy notification data
const initialNotifications = [
  {
    id: 1,
    type: 'like',
    text: <><strong>Sarah Johnson</strong> liked your post about React development</>,
    time: '2 minutes ago',
    isRead: false,
  },
  {
    id: 2,
    type: 'connection',
    text: <><strong>Michael Chen</strong> sent you a connection request</>,
    time: '15 minutes ago',
    isRead: false,
    actionRequired: true,
  },
  {
    id: 3,
    type: 'comment',
    text: <><strong>Emma Wilson</strong> commented on your post</>,
    time: '1 hour ago',
    isRead: false,
  },
  {
    id: 4,
    type: 'profile',
    text: <><strong>David Brown</strong> viewed your profile</>,
    time: '2 hours ago',
    isRead: true,
  },
  {
    id: 5,
    type: 'job',
    text: <><strong>Tech Corp</strong> has a job recommendation for you</>,
    time: '3 hours ago',
    isRead: false,
  },
  {
    id: 6,
    type: 'mention',
    text: <><strong>Lisa Anderson</strong> mentioned you in a post</>,
    time: '5 hours ago',
    isRead: true,
  },
  {
    id: 7,
    type: 'like',
    text: <><strong>James Martinez</strong> and <strong>3 others</strong> liked your post</>,
    time: '6 hours ago',
    isRead: true,
  },
  {
    id: 8,
    type: 'connection',
    text: <><strong>Jennifer Taylor</strong> sent you a connection request</>,
    time: '8 hours ago',
    isRead: false,
    actionRequired: true,
  },
  {
    id: 9,
    type: 'comment',
    text: <><strong>Robert Garcia</strong> commented on your photo</>,
    time: '1 day ago',
    isRead: true,
  },
  {
    id: 10,
    type: 'job',
    text: <><strong>Startup Inc</strong> is hiring: Senior Developer</>,
    time: '1 day ago',
    isRead: false,
  },
];

// Filter types
const filters = [
  { id: 'all', label: 'All' },
  { id: 'posts', label: 'My posts' },
  { id: 'mentions', label: 'Mentions' },
  { id: 'connections', label: 'Connections' },
];

// Notification type icons
const getNotificationIcon = (type) => {
  const icons = {
    like: '❤️',
    connection: '🙋',
    comment: '💬',
    profile: '👤',
    job: '💼',
    mention: '@',
  };
  return icons[type] || '📌';
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState('all');
  const [toasts, setToasts] = useState([]);

  // Show toast notification
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
  };

  // Remove toast notification
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Filter notifications
  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'posts') return notification.type === 'like' || notification.type === 'comment';
    if (activeFilter === 'mentions') return notification.type === 'mention';
    if (activeFilter === 'connections') return notification.type === 'connection';
    return true;
  });

  // Mark notification as read
  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, isRead: true } : notification
      )
    );
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({ ...notification, isRead: true }))
    );
    showToast("All notifications marked as read");
  };

  // Delete notification
  const deleteNotification = (id) => {
    setNotifications(notifications.filter((notification) => notification.id !== id));
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
    showToast("All notifications cleared");
  };

  return (
    <div className="notifications-page">
      {/* Toast Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <div className="notifications-container">
        {/* Left Sidebar - Filters */}
        <div className="notifications-left">
          <div className="filters-card">
            <h3>Filters</h3>
            <div className="filter-buttons">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
              <button className="clear-all-btn" onClick={clearAllNotifications}>
                Clear all
              </button>
            </div>
          </div>
        </div>

        {/* Center Section - Notifications Feed */}
        <div className="notifications-center">
          <div className="notifications-feed">
            <div className="notifications-feed-header">
              <h2>Notifications</h2>
              <button className="mark-all-read-btn" onClick={markAllAsRead}>
                Mark all as read
              </button>
            </div>

            {filteredNotifications.length > 0 ? (
              <ul className="notification-list">
                {filteredNotifications.map((notification) => (
                  <li
                    key={notification.id}
                    className={`notification-item ${notification.isRead ? 'read' : 'unread'}`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="notification-icon">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="notification-content">
                      <p className="notification-text">{notification.text}</p>
                      <span className="notification-time">{notification.time}</span>
                    </div>
                    <button
                      className="notification-delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-notifications">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
                </svg>
                <p>No notifications to show</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Tips */}
        <div className="notifications-right">
          <div className="tips-card">
            <h3>Stay updated</h3>
            <ul className="tips-list">
              <li>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span>Turn on notifications to stay updated on your posts</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span>Respond to connection requests to grow your network</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span>Check who viewed your profile this week</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span>Discover jobs that match your profile</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
