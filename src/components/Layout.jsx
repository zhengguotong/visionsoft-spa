import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Github, Twitter, Linkedin } from 'lucide-react';
import logo from '../assets/logo.png';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="app-container">
      <header className="header">
        <div className="container header-content">
          <Link to="/" className="logo">
            <img src={logo} alt="VisionSoft" style={{ height: '32px', marginRight: '8px' }} />
            VisionSoft
          </Link>
          
          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/tags/ai" className="nav-link" onClick={() => setIsMenuOpen(false)}>AI</Link>
            <Link to="/tags/architecture" className="nav-link" onClick={() => setIsMenuOpen(false)}>Architecture</Link>
            <Link to="/tags/integration" className="nav-link" onClick={() => setIsMenuOpen(false)}>Integration</Link>
          </nav>

          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-section">
            <h3>VisionSoft</h3>
            <p>Empowering the future with technology.</p>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <div className="social-links">
              <a href="https://github.com/zhengguotong" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
              <a href="#"><Twitter size={20} /></a>
              <a href="#"><Linkedin size={20} /></a>
            </div>
          </div>
          <div className="footer-section">
            <p>&copy; {new Date().getFullYear()} VisionSoft. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
