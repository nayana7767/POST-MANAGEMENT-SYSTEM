import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PostForm from '../components/PostForm';

const PostEdit = ({ posts, onUpdatePost }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <div>Post not found</div>;
  }

  const handleSubmit = (postData) => {
    const updatedPost = {
      ...postData,
      id,
      updatedAt: new Date().toISOString(),
    };
    onUpdatePost(updatedPost);
    navigate(`/posts/${id}`);
  };

  const initialData = {
    ...post,
    tags: post.tags.join(', '),
  };

  return (
    <div className="container mt-4">
      <h1>Edit Post</h1>
      <PostForm initialData={initialData} onSubmit={handleSubmit} />
    </div>
  );
};

export default PostEdit;
