import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post, onDelete }) => {
  const excerpt = post.content.length > 100 ? post.content.substring(0, 100) + '...' : post.content;

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h5>
        <h6 className="card-subtitle mb-2 text-muted">
          By {post.author} on {new Date(post.createdAt).toLocaleDateString()}
        </h6>
        <p className="card-text">{excerpt}</p>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(post.id)}>
          Delete
        </button>
        <Link to={`/posts/${post.id}/edit`} className="btn btn-primary btn-sm ms-2">
          Edit
        </Link>
      </div>
    </div>
  );
};

export default PostCard;
