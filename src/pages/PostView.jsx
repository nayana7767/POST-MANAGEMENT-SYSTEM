import React from 'react';
import { Link, useParams } from 'react-router-dom';

const PostView = ({ posts }) => {
  const { id } = useParams();

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div className="container mt-4">
      <h1>{post.title}</h1>
      <p className="text-muted">
        By {post.author} on {new Date(post.createdAt).toLocaleDateString()}
        {post.updatedAt !== post.createdAt && (
          <span> (Updated: {new Date(post.updatedAt).toLocaleDateString()})</span>
        )}
      </p>
      <div className="mb-3">
        {post.tags.map((tag, index) => (
          <span key={index} className="badge bg-secondary me-1">
            {tag}
          </span>
        ))}
      </div>
      <p>{post.content}</p>
      <Link to="/" className="btn btn-secondary">
        Back to List
      </Link>
    </div>
  );
};

export default PostView;
