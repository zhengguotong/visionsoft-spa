import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import SinglePost from './pages/SinglePost';
import Category from './pages/Category';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:slug" element={<SinglePost />} />
          <Route path="/tags/:tag" element={<Category />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
