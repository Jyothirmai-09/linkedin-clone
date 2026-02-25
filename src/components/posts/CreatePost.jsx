import React, { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaVideo, FaImage, FaPencilAlt, FaTimes } from 'react-icons/fa';
import './CreatePost.css';

const CreatePost = ({ addPost }) => {
  const { currentUser } = useAuth();
  const [postContent, setPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [isInputOpen, setIsInputOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  // Generate random profile picture using pravatar.cc
  const getRandomAvatar = () => {
    const randomId = Math.floor(Math.random() * 70) + 1;
    return `https://i.pravatar.cc/150?img=${randomId}`;
  };

  // Default profile photo if user doesn't have one
  const defaultPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a66c2'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";

  const handleOpenInput = () => {
    setIsInputOpen(true);
  };

  const handleCloseInput = () => {
    setIsInputOpen(false);
    setPostContent('');
    setImagePreview(null);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePost = () => {
    if (!postContent.trim() && !imagePreview) {
      return;
    }

    setIsPosting(true);

    // Create new post object
    const newPost = {
      id: Date.now(),
      authorName: currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Anonymous User',
      authorHeadline: 'Student',
      authorPhoto: currentUser?.photoURL || getRandomAvatar(),
      text: postContent,
      imageUrl: imagePreview,
      createdAt: new Date().toISOString(),
      likeCount: 0,
      commentCount: 0,
      comments: []
    };

    // Add post to state (at top of feed)
    addPost(newPost);

    // Clear the textarea and close panel
    setPostContent('');
    setImagePreview(null);
    setIsPosting(false);
    setIsInputOpen(false);
  };

  const userPhoto = currentUser?.photoURL || defaultPhoto;

  return (
    <div className="create-post">
      {/* Initial View - Avatar + Start a post button */}
      {!isInputOpen ? (
        <>
          <div className="create-post-top">
            <img src={userPhoto} alt="Profile" className="create-post-pic" />
            <button className="create-post-trigger" onClick={handleOpenInput}>
              Start a post
            </button>
          </div>
          <div className="create-post-actions-row">
            <button className="create-post-action-btn" onClick={handleOpenInput}>
              <FaImage className="action-icon photo-icon" />
              <span>Photo</span>
            </button>
            <button className="create-post-action-btn" onClick={handleOpenInput}>
              <FaVideo className="action-icon video-icon" />
              <span>Video</span>
            </button>
            <button className="create-post-action-btn" onClick={handleOpenInput}>
              <FaPencilAlt className="action-icon article-icon" />
              <span>Write article</span>
            </button>
          </div>
        </>
      ) : (
        /* Input Panel - Textarea + Post button */
        <div className="create-post-input-panel">
          <div className="create-post-input-header">
            <img src={userPhoto} alt="Profile" className="create-post-pic" />
            <span className="create-post-author-name">
              {currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Anonymous User'}
            </span>
          </div>
          
          <textarea
            className="create-post-textarea"
            placeholder="What do you want to talk about?"
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            autoFocus
          />

          {/* Image Preview */}
          {imagePreview && (
            <div className="create-post-image-preview">
              <img src={imagePreview} alt="Preview" />
              <button className="remove-image-btn" onClick={handleRemoveImage}>
                <FaTimes />
              </button>
            </div>
          )}

          {/* Image Selection Button */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageSelect}
            accept="image/*"
            style={{ display: 'none' }}
            id="create-post-image-input"
          />
          
          <div className="create-post-input-footer">
            <div className="create-post-input-actions">
              <label htmlFor="create-post-image-input" className="create-post-action-btn">
                <FaImage className="action-icon photo-icon" />
                <span>Photo</span>
              </label>
            </div>
            <div className="create-post-submit-area">
              <button className="cancel-btn" onClick={handleCloseInput}>
                Cancel
              </button>
              <button 
                className="post-btn" 
                onClick={handlePost}
                disabled={(!postContent.trim() && !imagePreview) || isPosting}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePost;
