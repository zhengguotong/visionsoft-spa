import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
        <div className="hero-inner">
          <span className="hero-eyebrow">Engineering Journal</span>
          <h1>
            Clarity in <span>Software Architecture</span> &amp; Applied AI
          </h1>
          <p>
            Deep dives, field notes, and architectural patterns from the VisionSoft engineering team.
          </p>
          <div className="hero-topics">
            <Link to="/tags/ai" className="hero-topic-pill">AI &amp; LLMs</Link>
            <Link to="/tags/architecture" className="hero-topic-pill">Architecture</Link>
            <Link to="/tags/integration" className="hero-topic-pill">Integration</Link>
          </div>
        </div>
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
