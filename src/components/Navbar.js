import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaLinkedin, FaHome, FaUserFriends, FaBriefcase, FaCommentDots, FaBell, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out:', error.message);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <FaLinkedin className="linkedin-logo" />
        <div className="search-bar">
          <input type="text" placeholder="Search" />
        </div>
      </div>
      <div className="navbar-right">
        <NavLink to="/feed" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <FaHome className="nav-icon" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/network" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <FaUserFriends className="nav-icon" />
          <span>My Network</span>
        </NavLink>
        <NavLink to="/jobs" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <FaBriefcase className="nav-icon" />
          <span>Jobs</span>
        </NavLink>
        <NavLink to="/messaging" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <FaCommentDots className="nav-icon" />
          <span>Messaging</span>
        </NavLink>
        <NavLink to="/notifications" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <FaBell className="nav-icon" />
          <span>Notifications</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <img src="https://via.placeholder.com/32" alt="Profile" className="profile-pic" />
          <span>Me</span>
        </NavLink>
        <button onClick={handleLogout} className="nav-item logout-btn">
          <FaSignOutAlt className="nav-icon" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
