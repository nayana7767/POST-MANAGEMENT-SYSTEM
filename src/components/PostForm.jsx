import React, { useState, useEffect } from 'react';
import { validatePost } from '../utils/validators';

const PostForm = ({ initialData = {}, onSubmit }) => {
  const [post, setPost] = useState({
    title: '',
    author: '',
    content: '',
    tags: '',
    ...initialData,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setPost({
      title: '',
      author: '',
      content: '',
      tags: '',
      ...initialData,
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPost((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validatePost(post);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const tagsArray = post.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
    const postData = {
      ...post,
      tags: tagsArray,
    };
    onSubmit(postData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">Title</label>
        <input
          type="text"
          className={`form-control ${errors.title ? 'is-invalid' : ''}`}
          id="title"
          name="title"
          value={post.title}
          onChange={handleChange}
        />
        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="author" className="form-label">Author</label>
        <input
          type="text"
          className={`form-control ${errors.author ? 'is-invalid' : ''}`}
          id="author"
          name="author"
          value={post.author}
          onChange={handleChange}
        />
        {errors.author && <div className="invalid-feedback">{errors.author}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="content" className="form-label">Content</label>
        <textarea
          className={`form-control ${errors.content ? 'is-invalid' : ''}`}
          id="content"
          name="content"
          rows="5"
          value={post.content}
          onChange={handleChange}
        ></textarea>
        {errors.content && <div className="invalid-feedback">{errors.content}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="tags" className="form-label">Tags (comma-separated)</label>
        <input
          type="text"
          className="form-control"
          id="tags"
          name="tags"
          value={post.tags}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="btn btn-primary">Submit</button>
    </form>
  );
};

export default PostForm;
