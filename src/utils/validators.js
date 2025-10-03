export const validatePost = (post) => {
  const errors = {};

  if (!post.title || post.title.trim().length === 0) {
    errors.title = 'Title is required';
  }

  if (!post.author || post.author.trim().length === 0) {
    errors.author = 'Author is required';
  }

  if (!post.content || post.content.trim().length < 10) {
    errors.content = 'Content is required and must be at least 10 characters';
  }

  return errors;
};
