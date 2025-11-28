import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const ArticleCard = ({ article }) => {
  return (
    <article className="article-card fade-in">
      <div className="card-image">
        <img src={article.coverImage} alt={article.title} loading="lazy" />
      </div>
      <div className="card-content">
        <div className="card-meta">
          <span className="meta-item">
            <Calendar size={14} />
            {article.date}
          </span>
          <span className="meta-item">
            <User size={14} />
            {article.author}
          </span>
        </div>
        <Link to={`/blog/${article.slug}`}>
          <h2 className="card-title">{article.title}</h2>
        </Link>
        <p className="card-excerpt">{article.excerpt}</p>
        <div className="card-tags">
          {article.tags.map(tag => (
            <Link key={tag} to={`/tags/${tag.toLowerCase()}`} className="tag">
              #{tag}
            </Link>
          ))}
        </div>
        <Link to={`/blog/${article.slug}`} className="read-more">
          Read Article <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;
