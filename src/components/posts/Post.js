import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaThumbsUp, FaComment, FaShare, FaPaperPlane, FaEllipsisH, FaTrash } from 'react-icons/fa';
import './Post.css';

const Post = ({ post, currentUser, onAddComment, onDelete }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);
  const [localLikeCount, setLocalLikeCount] = useState(post.likeCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [localComments, setLocalComments] = useState(post.comments || []);

  // Default profile photo if user doesn't have one
  const defaultPhoto = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230a66c2'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";

  // Use post author data if available, otherwise use fallback
  const authorName = post.authorName || 'Unknown User';
  const authorHeadline = post.authorHeadline || '';
  const authorPhoto = post.authorPhoto || defaultPhoto;

  // Get dynamic stats from post object
  const commentCount = post.commentCount || 0;
  const shareCount = post.shareCount || 0;

  // Format timestamp to LinkedIn-style relative time
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '';
    
    let date;
    if (timestamp.toDate && typeof timestamp.toDate === 'function') {
      date = timestamp.toDate();
    } else if (timestamp instanceof Date) {
      date = timestamp;
    } else {
      return '';
    }
    
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatCommentTime = (timestamp) => {
    if (!timestamp) return 'Just now';
    if (timestamp instanceof Date) {
      return 'Just now';
    }
    return 'Just now';
  };

  const formattedTime = formatTimestamp(post.createdAt);

  const handleLike = () => {
    if (isLiked) {
      setLocalLikeCount(localLikeCount - 1);
    } else {
      setLocalLikeCount(localLikeCount + 1);
      setShowLikeAnimation(true);
      setTimeout(() => setShowLikeAnimation(false), 1000);
    }
    setIsLiked(!isLiked);
  };

  const handleToggleComments = () => {
    setShowComments(!showComments);
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      userName: "You",
      userPhoto: currentUser?.photoURL || defaultPhoto,
      text: commentText,
      createdAt: new Date()
    };

    // Update local comments state
    setLocalComments([...localComments, newComment]);
    
    // Call the onAddComment prop if provided
    if (onAddComment) {
      onAddComment(post.id, newComment);
    }

    setCommentText('');
  };

  return (
    <div className="post">
      <div className="post-header">
        <img src={authorPhoto} alt="Profile" className="post-profile-pic" />
        <div className="post-user-info">
          <div className="post-user-name-row">
            <h4>{authorName}</h4>
            <span className="post-timestamp">• {formattedTime}</span>
          </div>
          <p className="post-headline">{authorHeadline}</p>
        </div>
        <div className="post-header-actions">
          <button className="post-menu-btn">
            <FaEllipsisH />
          </button>
          {onDelete && (
            <button className="post-delete-btn" onClick={() => onDelete(post.id)}>
              <FaTrash />
            </button>
          )}
        </div>
      </div>
      <div className="post-content">
        <p>{post.text}</p>
        {post.imageUrl && <img src={post.imageUrl} alt="Post" className="post-image" />}
      </div>
      <div className="post-stats">
        <span>
          {localLikeCount > 0 && (
            <>
              <span className="like-icon">👍</span> {localLikeCount}
            </>
          )}
        </span>
        <span>{commentCount} comments • {shareCount} reposts</span>
      </div>
      <div className="post-actions">
        <button className={`action-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
          <FaThumbsUp className={`action-icon ${isLiked ? 'liked-icon' : ''}`} />
          <span className={isLiked ? 'liked-text' : ''}>Like</span>
          {showLikeAnimation && <span className="like-bubble">👍</span>}
        </button>
        <button className="action-btn" onClick={handleToggleComments}>
          <FaComment className="action-icon" />
          <span>Comment</span>
        </button>
        <button className="action-btn">
          <FaShare className="action-icon" />
          <span>Repost</span>
        </button>
        <button className="action-btn">
          <FaPaperPlane className="action-icon" />
          <span>Send</span>
        </button>
      </div>

      {/* Comment Section */}
      {showComments && (
        <div className="comment-section">
          {/* Comment Input */}
          <form className="comment-input-container" onSubmit={handleSubmitComment}>
            <img 
              src={currentUser?.photoURL || defaultPhoto} 
              alt="Your profile" 
              className="comment-user-photo" 
            />
            <input
              type="text"
              className="comment-input"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" className="comment-submit-btn" disabled={!commentText.trim()}>
              Post
            </button>
          </form>

          {/* Comments List */}
          {localComments.length > 0 && (
            <div className="comments-list">
              {localComments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <img 
                    src={comment.userPhoto || defaultPhoto} 
                    alt={comment.userName} 
                    className="comment-user-photo" 
                  />
                  <div className="comment-content">
                    <div className="comment-bubble">
                      <span className="comment-user-name">{comment.userName}</span>
                      <p className="comment-text">{comment.text}</p>
                    </div>
                    <div className="comment-actions">
                      <span className="comment-action">Like</span>
                      <span className="comment-action">Reply</span>
                      <span className="comment-time">
                        {formatCommentTime(comment.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Post;
