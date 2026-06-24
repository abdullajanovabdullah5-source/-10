import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchFilters from './components/SearchFilters';
import PropertyCard from './components/PropertyCard';
import PropertyDetailsModal from './components/PropertyDetailsModal';
import NeighborhoodMap from './components/NeighborhoodMap';
import MortgageCalculator from './components/MortgageCalculator';
import SellProperty from './components/SellProperty';
import AgentProfiles from './components/AgentProfiles';
import { propertiesData } from './data/properties';
import { ArrowRight, Mail, Phone, MapPin, Award, Check } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home'); // home, properties, map, sell, calculator, agents
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Property filtering states
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    beds: '',
    purpose: '',
    maxPrice: 50000000,
    minArea: 1000
  });

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Preloader Simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const resetFilters = () => {
    setFilters({
      location: '',
      type: '',
      beds: '',
      purpose: '',
      maxPrice: 50000000,
      minArea: 1000
    });
  };

  const handleHeroSearch = (searchParams) => {
    // Translate hero quick search parameters to filters
    let maxPriceVal = 50000000;
    if (searchParams.priceRange === '0-5m') maxPriceVal = 5000000;
    if (searchParams.priceRange === '5-10m') maxPriceVal = 10000000;
    if (searchParams.priceRange === '10-20m') maxPriceVal = 20000000;
    if (searchParams.priceRange === '20m+') maxPriceVal = 50000000;

    setFilters({
      location: searchParams.location,
      type: searchParams.propertyType,
      beds: '',
      purpose: searchParams.searchType,
      maxPrice: maxPriceVal,
      minArea: 1000
    });
    setActiveSection('properties');
  };

  // Filter logic
  const filteredProperties = propertiesData.filter((property) => {
    if (filters.location && property.location !== filters.location) return false;
    if (filters.type && property.type !== filters.type) return false;
    if (filters.beds && property.beds < filters.beds) return false;
    if (filters.purpose && property.purpose !== filters.purpose) return false;
    if (property.price > filters.maxPrice) return false;
    if (property.area < filters.minArea) return false;
    return true;
  });

  const featuredProperties = propertiesData.slice(0, 3);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <>
      {/* 1. Preloader Screen */}
      <div className={`preloader ${!isLoading ? 'hidden' : ''}`}>
        <svg className="preloader-logo" viewBox="0 0 100 100">
          <path
            d="M 50 15 L 85 45 L 85 85 L 15 85 L 15 45 Z"
            stroke="#C5A880"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M 50 15 L 50 85 M 35 45 L 65 45"
            stroke="rgba(197, 168, 128, 0.4)"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="50" cy="45" r="5" fill="#C5A880" />
        </svg>
        <h2 className="preloader-text">AURA</h2>
        <div className="preloader-bar">
          <div className="preloader-bar-fill"></div>
        </div>
      </div>

      {/* Main Layout */}
      {!isLoading && (
        <div className="app-layout">
          <Header activeSection={activeSection} setActiveSection={setActiveSection} />

          {/* Render Sections Dynamically with Fade Animation */}
          <main className="main-content">
            {activeSection === 'home' && (
              <div className="animate-fade-in">
                {/* Hero Section */}
                <Hero onSearch={handleHeroSearch} setActiveSection={setActiveSection} />

                {/* Featured Properties */}
                <section className="featured-section section-padding">
                  <div className="container">
                    <span className="section-subtitle">CURATED SELECTION</span>
                    <h2>Featured Masterpieces</h2>
                    <p className="featured-intro">
                      Delve into our elite showcases representing the pinnacle of international design, exclusivity, and landscape integration.
                    </p>

                    <div className="grid-3">
                      {featuredProperties.map((property) => (
                        <PropertyCard
                          key={property.id}
                          property={property}
                          onSelect={setSelectedProperty}
                        />
                      ))}
                    </div>

                    <div className="view-all-cta-row">
                      <button 
                        className="btn-outline view-all-btn"
                        onClick={() => {
                          resetFilters();
                          setActiveSection('properties');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        <span>View Full Portfolio</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </section>

                {/* Interactive Map Teaser */}
                <section className="teaser-map-section glass-panel">
                  <div className="teaser-container container">
                    <div className="teaser-meta">
                      <span className="section-subtitle">SPATIAL DISTRIBUTION</span>
                      <h3>Estate Navigation</h3>
                      <p>
                        Our private peninsula layout lets you explore structural positioning, relative shorelines, and panoramic angles prior to visiting the estate.
                      </p>
                      <button 
                        className="btn-gold gold-glow-hover"
                        onClick={() => {
                          setActiveSection('map');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        Open Interactive Map
                      </button>
                    </div>
                    <div className="teaser-preview-window">
                      <img 
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" 
                        alt="Peninsula Shoreline Preview" 
                        className="teaser-img"
                      />
                      <div className="teaser-image-overlay"></div>
                    </div>
                  </div>
                </section>

                {/* Brand Showcase */}
                <section className="brand-syndicate-section section-padding">
                  <div className="container text-center">
                    <span className="section-subtitle">TRUSTED PARTNER</span>
                    <h3>The Syndicate Affiliation</h3>
                    <div className="brand-logos-row">
                      <div className="brand-logo">ROYAL COVE</div>
                      <div className="brand-logo">MONTE CARLO ASSETS</div>
                      <div className="brand-logo">BEL-AIR CLUB</div>
                      <div className="brand-logo">APEX HORIZONS</div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeSection === 'properties' && (
              <div className="container section-padding animate-fade-in">
                <div style={{ marginTop: '3rem' }}>
                  <span className="section-subtitle">OUR COLLECTION</span>
                  <h2 style={{ textAlign: 'left', marginBottom: '1rem' }}>Global Real Estate Portfolio</h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', fontWeight: '300' }}>
                    Browse through our entire database of active luxury listings, customized for high-net-worth investments.
                  </p>

                  <SearchFilters
                    filters={filters}
                    setFilters={setFilters}
                    resetFilters={resetFilters}
                  />

                  {filteredProperties.length === 0 ? (
                    <div className="no-results glass-panel flex-center">
                      <div className="text-center">
                        <h4>No Matching Estates</h4>
                        <p>Adjust your search criteria to discover hidden off-market portfolios.</p>
                        <button className="btn-gold mt-4" onClick={resetFilters}>Reset Filters</button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid-3">
                      {filteredProperties.map((property) => (
                        <PropertyCard
                          key={property.id}
                          property={property}
                          onSelect={setSelectedProperty}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeSection === 'map' && (
              <div style={{ marginTop: '3rem' }} className="animate-fade-in">
                <NeighborhoodMap onSelectProperty={setSelectedProperty} />
              </div>
            )}

            {activeSection === 'sell' && (
              <div style={{ marginTop: '3rem' }} className="animate-fade-in">
                <SellProperty setActiveSection={setActiveSection} />
              </div>
            )}

            {activeSection === 'calculator' && (
              <div style={{ marginTop: '3rem' }} className="animate-fade-in">
                <MortgageCalculator />
              </div>
            )}

            {activeSection === 'agents' && (
              <div style={{ marginTop: '3rem' }} className="animate-fade-in">
                <AgentProfiles />
              </div>
            )}
          </main>

          {/* 3. Global Footer */}
          <footer className="footer-panel">
            <div className="footer-top container">
              {/* Brand Meta */}
              <div className="footer-brand-col">
                <div className="logo-container" onClick={() => { setActiveSection('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  <svg viewBox="0 0 100 100" width="35" height="35">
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
                <p className="footer-desc">
                  Providing unmatched advisory, micro-market analytics, and access to private estate networks globally.
                </p>
                <div className="social-links">
                  <a href="#" className="social-icon" aria-label="Instagram">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </a>
                  <a href="#" className="social-icon" aria-label="LinkedIn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                  <a href="#" className="social-icon" aria-label="YouTube">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                  </a>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="footer-links-col">
                <h4>Navigation</h4>
                <ul className="footer-links-list">
                  <li><button onClick={() => { setActiveSection('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home Portal</button></li>
                  <li><button onClick={() => { resetFilters(); setActiveSection('properties'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Portfolio Search</button></li>
                  <li><button onClick={() => { setActiveSection('map'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Private Map</button></li>
                  <li><button onClick={() => { setActiveSection('sell'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Sell Assets</button></li>
                </ul>
              </div>

              {/* Quick Contacts */}
              <div className="footer-links-col">
                <h4>Syndicate Desk</h4>
                <ul className="footer-contacts-list">
                  <li>
                    <MapPin size={14} className="gold-text" />
                    <span>Avenue Princesse Grace, Monaco</span>
                  </li>
                  <li>
                    <Phone size={14} className="gold-text" />
                    <span>+377 93 25 12 34</span>
                  </li>
                  <li>
                    <Mail size={14} className="gold-text" />
                    <span>desk@auraexclusif.com</span>
                  </li>
                </ul>
              </div>

              {/* Newsletter Sub */}
              <div className="footer-news-col">
                <h4>Membership Registry</h4>
                <p>Register to receive priority off-market listings and private syndicate reports.</p>
                
                {newsletterSubscribed ? (
                  <div className="news-success animate-fade-in">
                    <Check size={16} className="gold-text" />
                    <span>Registered for Private Desk</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="footer-news-form">
                    <input 
                      type="email" 
                      placeholder="Your Private Email" 
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="form-input news-input"
                      required
                    />
                    <button type="submit" className="btn-gold news-submit">Join</button>
                  </form>
                )}
              </div>
            </div>

            <div className="footer-bottom">
              <div className="container flex-footer-bottom">
                <span>© {new Date().getFullYear()} AURA L'EXCLUSIF. All Rights Reserved. Private Syndicate Registry.</span>
                <div className="footer-bottom-links">
                  <a href="#">Privacy Act</a>
                  <span>•</span>
                  <a href="#">Terms of Disclaimers</a>
                </div>
              </div>
            </div>
          </footer>

          {/* 4. Global Details Modal */}
          {selectedProperty && (
            <PropertyDetailsModal
              property={selectedProperty}
              onClose={() => setSelectedProperty(null)}
            />
          )}
        </div>
      )}

      <style>{`
        .app-layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .main-content {
          flex-grow: 1;
        }

        /* Featured Section */
        .featured-section {
          background-color: var(--bg-primary);
        }

        .featured-intro {
          max-width: 600px;
          margin: 0 auto 4rem auto;
          color: var(--text-secondary);
          text-align: center;
          font-weight: 300;
        }

        .view-all-cta-row {
          display: flex;
          justify-content: center;
          margin-top: 4rem;
        }

        .view-all-btn {
          padding: 0.9rem 2.5rem;
          font-size: 0.9rem;
        }

        /* Map Teaser Panel */
        .teaser-map-section {
          margin: 4rem auto;
          max-width: 1400px;
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(197, 168, 128, 0.15);
          overflow: hidden;
          background: rgba(13, 14, 18, 0.5);
        }

        .teaser-container {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          padding: 0;
          align-items: center;
        }

        .teaser-meta {
          padding: 4rem;
          text-align: left;
        }

        .teaser-meta h3 {
          font-size: 2.2rem;
          margin: 0.5rem 0 1.5rem 0;
        }

        .teaser-meta p {
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          line-height: 1.8;
          font-weight: 300;
        }

        .teaser-preview-window {
          height: 100%;
          position: relative;
          min-height: 350px;
          overflow: hidden;
        }

        .teaser-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 2s ease;
        }

        .teaser-map-section:hover .teaser-img {
          transform: scale(1.08);
        }

        .teaser-image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to right,
            rgba(13, 14, 18, 1) 0%,
            rgba(13, 14, 18, 0) 100%
          );
        }

        /* Syndicate Affiliation Logos */
        .brand-syndicate-section {
          background-color: var(--bg-primary);
          border-top: 1px solid rgba(255,255,255,0.02);
        }

        .brand-logos-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
          margin-top: 3rem;
          opacity: 0.6;
        }

        .brand-logo {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          letter-spacing: 0.25em;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .brand-logo:hover {
          color: var(--accent-gold-bright);
          opacity: 1;
        }

        /* No results design */
        .no-results {
          height: 300px;
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(197, 168, 128, 0.1);
        }

        .mt-4 {
          margin-top: 1rem;
        }

        /* Footer layout */
        .footer-panel {
          background-color: #07080A;
          border-top: 1px solid rgba(197, 168, 128, 0.12);
          padding-top: 5rem;
          margin-top: auto;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
          gap: 3rem;
          padding-bottom: 4rem;
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .footer-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.7;
          font-weight: 300;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--border-radius-full);
          border: 1px solid rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .social-icon:hover {
          border-color: var(--accent-gold);
          color: var(--accent-gold-bright);
          transform: translateY(-3px);
        }

        .footer-links-col h4 {
          font-size: 0.9rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }

        .footer-links-list, .footer-contacts-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .footer-links-list button {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.85rem;
          cursor: pointer;
          text-align: left;
          transition: var(--transition-fast);
          padding: 0;
        }

        .footer-links-list button:hover {
          color: var(--accent-gold-bright);
          padding-left: 5px;
        }

        .footer-contacts-list li {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .footer-news-col h4 {
          font-size: 0.9rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }

        .footer-news-col p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          font-weight: 300;
        }

        .footer-news-form {
          display: flex;
          gap: 0.5rem;
        }

        .news-input {
          font-size: 0.8rem !important;
          padding: 0.6rem 0.8rem !important;
        }

        .news-submit {
          padding: 0 1.2rem !important;
          height: 38px;
        }

        .news-success {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--accent-gold-bright);
          font-weight: 600;
          padding: 0.5rem 0;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.03);
          padding: 2rem 0;
        }

        .flex-footer-bottom {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .footer-bottom-links {
          display: flex;
          gap: 0.8rem;
        }

        .footer-bottom-links a:hover {
          color: var(--accent-gold-bright);
        }

        @media (max-width: 1024px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }
          .teaser-container {
            grid-template-columns: 1fr;
          }
          .teaser-meta {
            padding: 2.5rem;
          }
          .teaser-preview-window {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .flex-footer-bottom {
            flex-direction: column;
            gap: 1rem;
            align-items: center;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}

export default App;
