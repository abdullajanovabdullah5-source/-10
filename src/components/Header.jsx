import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, Compass, Award, Calendar, Search } from 'lucide-react';

const Header = ({ activeSection, setActiveSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'properties', label: 'Properties' },
    { id: 'map', label: 'Estate Map' },
    { id: 'sell', label: 'Sell With Us' },
    { id: 'calculator', label: 'Mortgage Calculator' },
    { id: 'agents', label: 'Elite Agents' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Elegant Logo */}
        <div className="logo-container" onClick={() => setActiveSection('home')}>
          <svg className="logo-svg" viewBox="0 0 100 100" width="40" height="40">
            <path
              d="M 50 15 L 85 45 L 85 85 L 15 85 L 15 45 Z"
              stroke="#C5A880"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M 50 15 L 50 85 M 35 45 L 65 45"
              stroke="rgba(197, 168, 128, 0.4)"
              strokeWidth="1.5"
              fill="none"
            />
            <circle cx="50" cy="45" r="5" fill="#C5A880" />
          </svg>
          <div className="logo-text">
            <span className="logo-title">AURA</span>
            <span className="logo-subtitle">L'EXCLUSIF</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          <button 
            className="btn-gold header-cta gold-glow-hover"
            onClick={() => setActiveSection('agents')}
          >
            <Calendar size={16} />
            <span>Book Showing</span>
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setIsMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            className="btn-gold mobile-cta"
            onClick={() => {
              setActiveSection('agents');
              setIsMobileMenuOpen(false);
            }}
          >
            <Calendar size={18} />
            <span>Book Showing</span>
          </button>
        </nav>
      </div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: var(--transition-smooth);
          background: linear-gradient(to bottom, rgba(7, 8, 10, 0.8) 0%, rgba(7, 8, 10, 0) 100%);
        }

        .header.scrolled {
          padding: 0.8rem 0;
          background: rgba(13, 14, 18, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(197, 168, 128, 0.1);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.4);
        }

        .header-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          cursor: pointer;
          user-select: none;
        }

        .logo-svg {
          transition: var(--transition-smooth);
        }

        .logo-container:hover .logo-svg {
          transform: rotate(180deg);
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-title {
          font-family: var(--font-serif);
          font-size: 1.4rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: var(--text-primary);
          line-height: 1.1;
        }

        .logo-subtitle {
          font-size: 0.6rem;
          letter-spacing: 0.4em;
          color: var(--accent-gold);
          margin-top: 0.1rem;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2.2rem;
        }

        .nav-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          padding: 0.5rem 0;
          position: relative;
          transition: var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--accent-gold);
          transition: var(--transition-medium);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .nav-link.active {
          color: var(--accent-gold-bright);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .header-cta {
          padding: 0.6rem 1.4rem;
          font-size: 0.75rem;
        }

        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
          transition: var(--transition-fast);
        }

        .mobile-menu-toggle:hover {
          color: var(--accent-gold-bright);
        }

        /* Mobile Nav Drawer */
        .mobile-nav-drawer {
          position: fixed;
          top: 0;
          right: -100%;
          width: 300px;
          height: 100vh;
          background: rgba(13, 14, 18, 0.95);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border-left: 1px solid rgba(197, 168, 128, 0.15);
          padding: 8rem 2rem 2rem 2rem;
          transition: cubic-bezier(0.16, 1, 0.3, 1) 0.6s;
          z-index: 999;
          box-shadow: -10px 0 30px rgba(0,0,0,0.5);
        }

        .mobile-nav-drawer.open {
          right: 0;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .mobile-nav-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          text-align: left;
          cursor: pointer;
          padding: 0.5rem 0;
          transition: var(--transition-fast);
          border-bottom: 1px solid rgba(255,255,255,0.03);
          width: 100%;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          color: var(--accent-gold-bright);
          padding-left: 8px;
        }

        .mobile-cta {
          margin-top: 1rem;
          width: 100%;
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            display: none;
          }
          .mobile-menu-toggle {
            display: block;
          }
          .header-cta {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
