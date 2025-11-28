import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchArticleBySlug } from '../services/api';
import { Calendar, User, ArrowLeft } from 'lucide-react';

const SinglePost = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticle = async () => {
      const data = await fetchArticleBySlug(slug);
      setArticle(data);
      setLoading(false);
    };
    loadArticle();
  }, [slug]);

  if (loading) return <div className="loading">Loading article...</div>;
  if (!article) return <div className="loading">Article not found</div>;

  return (
    <div className="single-post fade-in">
      <Link to="/" className="back-link">
        <ArrowLeft size={20} /> Back to Home
      </Link>

      <article>
        <header className="post-header">
          <div className="post-meta">
            <span className="meta-item"><Calendar size={16} /> {article.date}</span>
            <span className="meta-item"><User size={16} /> {article.author}</span>
          </div>
          <h1 className="post-title">{article.title}</h1>
          <div className="post-tags">
            {article.tags.map(tag => (
              <Link key={tag} to={`/tags/${tag.toLowerCase()}`} className="tag">#{tag}</Link>
            ))}
          </div>
        </header>

        <div className="post-image">
          <img src={article.coverImage} alt={article.title} />
        </div>

        <div className="post-content" dangerouslySetInnerHTML={{ __html: article.content }} />
      </article>
    </div>
  );
};

export default SinglePost;
