import React from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { v4 as uuidv4 } from 'uuid';

const PostCreate = ({ onAddPost }) => {
  const navigate = useNavigate();

  const handleSubmit = (postData) => {
    const newPost = {
      ...postData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    onAddPost(newPost);
    navigate('/');
  };

  return (
    <div className="container mt-4">
      <h1>Create Post</h1>
      <PostForm onSubmit={handleSubmit} />
    </div>
  );
};

export default PostCreate;
