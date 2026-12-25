import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchArticles } from '../services/api';
import ArticleCard from '../components/ArticleCard';

const ARTICLES_PER_PAGE = 6;

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const articlesSectionRef = useRef(null);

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

  const totalPages = Math.max(1, Math.ceil(articles.length / ARTICLES_PER_PAGE));
  const rawPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const currentPage = Number.isNaN(rawPage)
    ? 1
    : Math.min(Math.max(rawPage, 1), totalPages);

  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const paginatedArticles = articles.slice(startIndex, startIndex + ARTICLES_PER_PAGE);
  const showingFrom = articles.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + ARTICLES_PER_PAGE, articles.length);

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) return;

    if (nextPage === 1) {
      setSearchParams({});
    } else {
      setSearchParams({ page: String(nextPage) });
    }

    articlesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

      <section ref={articlesSectionRef} className="articles-section">
        <div className="articles-toolbar">
          <span className="articles-count">
            Showing {showingFrom}–{showingTo} of {articles.length} articles
          </span>
          {totalPages > 1 && (
            <span className="articles-page-indicator">
              Page {currentPage} of {totalPages}
            </span>
          )}
        </div>

        <div className="articles-grid">
          {paginatedArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="pagination" aria-label="Articles pagination">
            <button
              type="button"
              className="pagination-btn pagination-nav"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            <div className="pagination-pages">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`pagination-btn pagination-number${page === currentPage ? ' active' : ''}`}
                  onClick={() => handlePageChange(page)}
                  aria-label={`Page ${page}`}
                  aria-current={page === currentPage ? 'page' : undefined}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="pagination-btn pagination-nav"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
};

export default Home;
