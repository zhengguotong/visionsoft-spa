import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Github, Twitter, Linkedin } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="app-container">
      <header className="header">
        <div className="container header-content">
          <Link to="/" className="logo" aria-label="VisionSoft Home" onClick={closeMenu}>
            <BrandLogo variant="light" size="md" />
          </Link>

          <nav className={`nav ${isMenuOpen ? 'open' : ''}`} aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={closeMenu}
            >
              Home
            </NavLink>
            <NavLink
              to="/tags/ai"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={closeMenu}
            >
              AI
            </NavLink>
            <NavLink
              to="/tags/architecture"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={closeMenu}
            >
              Architecture
            </NavLink>
            <NavLink
              to="/tags/integration"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={closeMenu}
            >
              Integration
            </NavLink>
          </nav>

          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <Link to="/" className="footer-logo-link" aria-label="VisionSoft Home">
                <BrandLogo variant="dark" size="sm" />
              </Link>
              <p className="footer-tagline">
                Engineering clarity across applied AI, distributed software architecture, and enterprise integration.
              </p>
            </div>

            <div className="footer-section">
              <h3>Topics</h3>
              <ul className="footer-links">
                <li><Link to="/tags/ai">Artificial Intelligence</Link></li>
                <li><Link to="/tags/architecture">Software Architecture</Link></li>
                <li><Link to="/tags/integration">System Integration</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Connect</h3>
              <div className="social-links">
                <a
                  href="https://github.com/zhengguotong"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="VisionSoft on GitHub"
                >
                  <Github size={18} />
                </a>
                <a href="#" aria-label="VisionSoft on Twitter">
                  <Twitter size={18} />
                </a>
                <a href="#" aria-label="VisionSoft on LinkedIn">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} VisionSoft. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
