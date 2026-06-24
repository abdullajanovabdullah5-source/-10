import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Home, ChevronDown } from 'lucide-react';

const Hero = ({ onSearch, setActiveSection }) => {
  const [searchType, setSearchType] = useState('buy'); // buy, rent
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [propertyType, setPropertyType] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ searchType, location, priceRange, propertyType });
    setActiveSection('properties');
  };

  const locations = ['Monaco', 'Beverly Hills', 'Dubai Marina', 'Aspen', 'Lake Como', 'St. Tropez'];
  const priceRanges = [
    { value: '0-5m', label: '$2M - $5M' },
    { value: '5-10m', label: '$5M - $10M' },
    { value: '10-20m', label: '$10M - $20M' },
    { value: '20m+', label: '$20M+' },
  ];
  const propertyTypes = ['Penthouse', 'Villa', 'Chalet', 'Private Island', 'Mansion'];

  return (
    <section className="hero">
      {/* Cinematic Background Video */}
      <div className="hero-video-container">
        <video 
          className="hero-video" 
          autoPlay 
          loop 
          muted 
          playsInline
          poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-41680-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay"></div>
      </div>

      {/* Hero Content */}
      <div className="hero-content container">
        <span className="hero-subtitle animate-fade-in">DEFINING THE ART OF LUXURY LIVING</span>
        <h1 className="hero-title animate-fade-in-up">
          ESTATES OF <br />
          <span className="gold-text">DISTINCTION</span>
        </h1>
        <p className="hero-description">
          Discover a curated portfolio of the world's most prestigious architectural marvels, bespoke estates, and ultra-exclusive residences.
        </p>

        {/* Floating Search Console */}
        <form onSubmit={handleSubmit} className="search-console glass-panel animate-fade-in-up">
          {/* Buy/Rent Toggle */}
          <div className="search-toggle-container">
            <button
              type="button"
              className={`search-toggle-btn ${searchType === 'buy' ? 'active' : ''}`}
              onClick={() => setSearchType('buy')}
            >
              Acquire
            </button>
            <button
              type="button"
              className={`search-toggle-btn ${searchType === 'rent' ? 'active' : ''}`}
              onClick={() => setSearchType('rent')}
            >
              Lease
            </button>
          </div>

          <div className="search-fields-grid">
            {/* Location */}
            <div className="search-field">
              <label className="field-label">
                <MapPin size={14} className="field-icon" />
                <span>Destination</span>
              </label>
              <select 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="field-input"
              >
                <option value="">Any Location</option>
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="search-field">
              <label className="field-label">
                <DollarSign size={14} className="field-icon" />
                <span>Price Index</span>
              </label>
              <select 
                value={priceRange} 
                onChange={(e) => setPriceRange(e.target.value)}
                className="field-input"
              >
                <option value="">Any Range</option>
                {priceRanges.map(pr => (
                  <option key={pr.value} value={pr.value}>{pr.label}</option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div className="search-field">
              <label className="field-label">
                <Home size={14} className="field-icon" />
                <span>Property Style</span>
              </label>
              <select 
                value={propertyType} 
                onChange={(e) => setPropertyType(e.target.value)}
                className="field-input"
              >
                <option value="">All Styles</option>
                {propertyTypes.map(pt => (
                  <option key={pt} value={pt}>{pt}</option>
                ))}
              </select>
            </div>

            {/* Search Submit Button */}
            <button type="submit" className="btn-gold search-submit gold-glow-hover">
              <Search size={18} />
              <span>Explore Portfolio</span>
            </button>
          </div>
        </form>
      </div>

      {/* Scroll Down Indicator */}
      <div 
        className="scroll-indicator"
        onClick={() => {
          window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' });
        }}
      >
        <span className="scroll-text">DISCOVER MORE</span>
        <ChevronDown size={18} className="scroll-arrow" />
      </div>

      <style>{`
        .hero {
          position: relative;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-video-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .hero-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(7, 8, 10, 0.6) 0%,
            rgba(7, 8, 10, 0.4) 50%,
            rgba(7, 8, 10, 0.95) 100%
          ),
          radial-gradient(circle at center, transparent 30%, rgba(7, 8, 10, 0.8) 100%);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 3rem;
        }

        .hero-subtitle {
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.35em;
          color: var(--accent-gold-bright);
          margin-bottom: 1.5rem;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }

        .hero-title {
          font-size: 5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);
        }

        .gold-text {
          background: linear-gradient(135deg, var(--accent-gold-bright) 0%, var(--accent-gold) 50%, #8c6f49 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          max-width: 650px;
          font-size: 1.05rem;
          font-weight: 300;
          color: var(--text-secondary);
          margin-bottom: 3.5rem;
          line-height: 1.8;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }

        /* Floating Search Console */
        .search-console {
          width: 100%;
          max-width: 1050px;
          border-radius: var(--border-radius-md);
          padding: 2rem;
          border: 1px solid rgba(197, 168, 128, 0.15);
          box-shadow: 0 20px 50px rgba(0,0,0,0.6);
          position: relative;
        }

        .search-toggle-container {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          justify-content: flex-start;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 1rem;
        }

        .search-toggle-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-family: var(--font-serif);
          font-size: 0.9rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          cursor: pointer;
          padding: 0.5rem 1.5rem;
          position: relative;
          transition: var(--transition-fast);
        }

        .search-toggle-btn:hover {
          color: var(--text-primary);
        }

        .search-toggle-btn.active {
          color: var(--accent-gold-bright);
        }

        .search-toggle-btn.active::after {
          content: '';
          position: absolute;
          bottom: -1rem;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--accent-gold);
        }

        .search-fields-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr auto;
          gap: 1.5rem;
          align-items: flex-end;
          text-align: left;
        }

        .search-field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .field-label {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
        }

        .field-icon {
          color: var(--accent-gold);
        }

        .field-input {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-sm);
          color: var(--text-primary);
          padding: 0.8rem 1rem;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          cursor: pointer;
          transition: var(--transition-medium);
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23C5A880'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1rem;
          padding-right: 2.5rem;
        }

        .field-input:focus {
          border-color: var(--accent-gold);
          background: rgba(255, 255, 255, 0.08);
        }

        .search-submit {
          padding: 0.8rem 2.2rem;
          height: 48px;
        }

        /* Scroll Down Indicator */
        .scroll-indicator {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .scroll-indicator:hover {
          color: var(--accent-gold-bright);
        }

        .scroll-text {
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.3em;
        }

        .scroll-arrow {
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-8px);
          }
          60% {
            transform: translateY(-4px);
          }
        }

        @media (max-width: 1024px) {
          .hero-title {
            font-size: 3.8rem;
          }
          .search-fields-grid {
            grid-template-columns: 1fr 1fr;
          }
          .search-submit {
            grid-column: span 2;
            width: 100%;
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.8rem;
          }
          .hero-description {
            font-size: 0.95rem;
            margin-bottom: 2rem;
          }
          .search-fields-grid {
            grid-template-columns: 1fr;
          }
          .search-submit {
            grid-column: span 1;
          }
          .search-console {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
