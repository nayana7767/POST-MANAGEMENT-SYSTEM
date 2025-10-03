import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import PostList from './pages/PostList';
import PostCreate from './pages/PostCreate';
import PostEdit from './pages/PostEdit';
import PostView from './pages/PostView';

const AppRoutes = ({ posts, onAddPost, onUpdatePost, onDeletePost }) => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={onDeletePost} />} />
        <Route path="/posts/new" element={<PostCreate onAddPost={onAddPost} />} />
        <Route path="/posts/:id/edit" element={<PostEdit posts={posts} onUpdatePost={onUpdatePost} />} />
        <Route path="/posts/:id" element={<PostView posts={posts} />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
