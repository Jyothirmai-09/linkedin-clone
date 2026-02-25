import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Post from './Post';
import CreatePost from './CreatePost';
import SidebarLeft from '../SidebarLeft';
import SidebarRight from '../SidebarRight';
import { samplePosts } from './samplePosts';
import './Feed.css';

const Feed = () => {
  const { currentUser } = useAuth();
  const [posts, setPosts] = useState(samplePosts);

  const addPost = (newPost) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  const handleAddComment = (postId, comment) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? {
              ...post,
              comments: [...(post.comments || []), comment],
              commentCount: (post.commentCount || 0) + 1
            }
          : post
      )
    );
  };

  const handleDeletePost = (postId) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
  };

  return (
    <>
      <SidebarLeft />

      <div className="feed-center">
        <CreatePost addPost={addPost} />
        {posts.length === 0 ? (
          <p className="no-posts">No posts yet.</p>
        ) : (
          posts.map(post => (
            <Post
              key={post.id}
              post={post}
              currentUser={currentUser}
              onAddComment={handleAddComment}
              onDelete={handleDeletePost}
            />
          ))
        )}
      </div>

      <SidebarRight />
    </>
  );
};

export default Feed;
