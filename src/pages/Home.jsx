import React, { useEffect, useState } from 'react';
import { fetchArticles } from '../services/api';
import ArticleCard from '../components/ArticleCard';

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      const data = await fetchArticles();
      setArticles(data);
      setLoading(false);
    };
    loadArticles();
  }, []);

  if (loading) {
    return <div className="loading">Loading articles...</div>;
  }

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to VisionSoft Blog</h1>
        <p>Insights into technology, gaming, and the future.</p>
      </section>

      <div className="articles-grid">
        {articles.map(article => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};

export default Home;
