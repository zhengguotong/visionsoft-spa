import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchArticlesByTag } from '../services/api';
import ArticleCard from '../components/ArticleCard';

const Category = () => {
  const { tag } = useParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true);
      const data = await fetchArticlesByTag(tag);
      setArticles(data);
      setLoading(false);
    };
    loadArticles();
  }, [tag]);

  if (loading) return <div className="loading">Loading articles...</div>;

  return (
    <div className="category-page">
      <header className="category-header">
        <h1>Topic: <span>#{tag}</span></h1>
        <p>{articles.length} article{articles.length !== 1 ? 's' : ''} found</p>
      </header>

      {articles.length > 0 ? (
        <div className="articles-grid">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No articles found for this topic.</p>
        </div>
      )}
    </div>
  );
};

export default Category;
