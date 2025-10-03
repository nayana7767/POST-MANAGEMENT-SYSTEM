import React from 'react';
import AppRoutes from './routes';
import useLocalStorage from './hooks/useLocalStorage';
import 'bootstrap/dist/css/bootstrap.min.css';

const seedPosts = [
  {
    id: '1',
    title: 'First Post',
    author: 'Alice',
    content: 'This is the first post content. It has more than 10 characters to pass validation.',
    tags: ['react', 'javascript'],
    createdAt: '2025-07-01T10:00:00Z',
    updatedAt: '2025-07-01T10:00:00Z',
  },
  {
    id: '2',
    title: 'Second Post',
    author: 'Bob',
    content: 'This is the second post content. It has more than 10 characters to pass validation.',
    tags: ['ui', 'design'],
    createdAt: '2025-07-02T10:00:00Z',
    updatedAt: '2025-07-02T10:00:00Z',
  },
  {
    id: '3',
    title: 'Third Post',
    author: 'Charlie',
    content: 'This is the third post content. It has more than 10 characters to pass validation.',
    tags: ['web', 'development'],
    createdAt: '2025-07-03T10:00:00Z',
    updatedAt: '2025-07-03T10:00:00Z',
  },
  {
    id: '4',
    title: 'Fourth Post',
    author: 'Diana',
    content: 'This is the fourth post content. It has more than 10 characters to pass validation.',
    tags: ['api', 'backend'],
    createdAt: '2025-07-04T10:00:00Z',
    updatedAt: '2025-07-04T10:00:00Z',
  },
  {
    id: '5',
    title: 'Fifth Post',
    author: 'Eve',
    content: 'This is the fifth post content. It has more than 10 characters to pass validation.',
    tags: ['testing', 'jest'],
    createdAt: '2025-07-05T10:00:00Z',
    updatedAt: '2025-07-05T10:00:00Z',
  },
  {
    id: '6',
    title: 'Sixth Post',
    author: 'Frank',
    content: 'This is the sixth post content. It has more than 10 characters to pass validation.',
    tags: ['performance', 'optimization'],
    createdAt: '2025-07-06T10:00:00Z',
    updatedAt: '2025-07-06T10:00:00Z',
  },
  {
    id: '7',
    title: 'Seventh Post',
    author: 'Grace',
    content: 'This is the seventh post content. It has more than 10 characters to pass validation.',
    tags: ['security', 'auth'],
    createdAt: '2025-07-07T10:00:00Z',
    updatedAt: '2025-07-07T10:00:00Z',
  },
  {
    id: '8',
    title: 'Eighth Post',
    author: 'Henry',
    content: 'This is the eighth post content. It has more than 10 characters to pass validation.',
    tags: ['mobile', 'responsive'],
    createdAt: '2025-07-08T10:00:00Z',
    updatedAt: '2025-07-08T10:00:00Z',
  },
  {
    id: '9',
    title: 'Ninth Post',
    author: 'Ivy',
    content: 'This is the ninth post content. It has more than 10 characters to pass validation.',
    tags: ['data', 'analytics'],
    createdAt: '2025-07-09T10:00:00Z',
    updatedAt: '2025-07-09T10:00:00Z',
  },
  {
    id: '10',
    title: 'Tenth Post',
    author: 'Jack',
    content: 'This is the tenth post content. It has more than 10 characters to pass validation.',
    tags: ['ai', 'machine learning'],
    createdAt: '2025-07-10T10:00:00Z',
    updatedAt: '2025-07-10T10:00:00Z',
  },
];

function App() {
  const [posts, setPosts] = useLocalStorage('posts', seedPosts);

  const handleAddPost = (newPost) => {
    setPosts((prevPosts) => [...prevPosts, newPost]);
  };

  const handleUpdatePost = (updatedPost) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => (post.id === updatedPost.id ? updatedPost : post))
    );
  };

  const handleDeletePost = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));
    }
  };

  return (
    <AppRoutes
      posts={posts}
      onAddPost={handleAddPost}
      onUpdatePost={handleUpdatePost}
      onDeletePost={handleDeletePost}
    />
  );
}

export default App;
