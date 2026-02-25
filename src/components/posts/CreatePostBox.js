import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaImage, FaVideo, FaCalendarAlt, FaNewspaper } from 'react-icons/fa';
import './CreatePostBox.css';

const CreatePostBox = () => {
  const { currentUser } = useAuth();

  // Default profile photo if user doesn't have one
  const defaultPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a66c2'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";
  
  const userPhoto = currentUser?.photoURL || defaultPhoto;

  return (
    <div className="create-post-box">
      <div className="create-post-input-section">
        <img src={userPhoto} alt="Profile" className="create-post-pic" />
        <input type="text" placeholder="Start a post" className="create-post-input" />
      </div>
      <div className="create-post-actions">
        <button className="action-button">
          <FaImage className="action-icon" />
          <span>Photo</span>
        </button>
        <button className="action-button">
          <FaVideo className="action-icon" />
          <span>Video</span>
        </button>
        <button className="action-button">
          <FaCalendarAlt className="action-icon" />
          <span>Event</span>
        </button>
        <button className="action-button">
          <FaNewspaper className="action-icon" />
          <span>Article</span>
        </button>
      </div>
    </div>
  );
};

export default CreatePostBox;
