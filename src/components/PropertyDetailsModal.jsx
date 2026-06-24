import React, { useState, useRef, useEffect } from 'react';
import { X, BedDouble, Bath, Maximize, Calendar, Award, Compass, Send, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { agentsData } from '../data/properties';

const PropertyDetailsModal = ({ property, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [is360Mode, setIs360Mode] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryDate, setInquiryDate] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  // 360 Panoramic Viewer State
  const [panAngle, setPanAngle] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const currentPan = useRef(0);

  const agent = agentsData.find(a => a.id === property.agentId) || agentsData[0];

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    currentPan.current = panAngle;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - startX.current;
    // Map movement to angle shift
    const newAngle = (currentPan.current + deltaX * 0.15) % 100;
    setPanAngle(newAngle);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchStart = (e) => {
    isDragging.current = true;
    startX.current = e.touches[0].clientX;
    currentPan.current = panAngle;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    const deltaX = e.touches[0].clientX - startX.current;
    const newAngle = (currentPan.current + deltaX * 0.15) % 100;
    setPanAngle(newAngle);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    
    // Simulate API Call
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryDate('');
    }, 4000);
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="modal-container glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Modal Grid */}
        <div className="modal-grid">
          {/* Left Column: Visuals */}
          <div className="modal-visual-column">
            {/* View Mode Toggle */}
            <div className="view-mode-toggle">
              <button 
                className={`toggle-btn ${!is360Mode ? 'active' : ''}`}
                onClick={() => setIs360Mode(false)}
              >
                Gallery View
              </button>
              <button 
                className={`toggle-btn ${is360Mode ? 'active' : ''}`}
                onClick={() => setIs360Mode(true)}
              >
                <Compass size={14} />
                <span>360° Virtual Tour</span>
              </button>
            </div>

            {/* Visual Container */}
            <div className="visual-display">
              {!is360Mode ? (
                // Image Gallery Mode
                <div className="gallery-viewer">
                  <img 
                    src={property.images[activeImageIndex]} 
                    alt={property.title} 
                    className="gallery-main-img"
                  />
                  <div className="gallery-nav">
                    <button 
                      className="nav-btn prev"
                      onClick={() => setActiveImageIndex(prev => prev === 0 ? property.images.length - 1 : prev - 1)}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      className="nav-btn next"
                      onClick={() => setActiveImageIndex(prev => prev === property.images.length - 1 ? 0 : prev + 1)}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              ) : (
                // 360 Draggable Panoramic Viewer Simulator
                <div 
                  className="panoramic-viewer"
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleMouseUp}
                  style={{
                    backgroundImage: `url(${property.panoramicImage})`,
                    backgroundPosition: `${panAngle * 10}px center`,
                  }}
                >
                  <div className="viewer-instruction">
                    <Compass size={24} className="compass-icon animate-pulse-gold" />
                    <span>Click & Drag to Look Around</span>
                  </div>
                  <div className="compass-overlay">
                    <span>N</span>
                    <span>E</span>
                    <span>S</span>
                    <span>W</span>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail Navigation Strip */}
            {!is360Mode && (
              <div className="thumbnail-strip">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    className={`thumb-btn ${idx === activeImageIndex ? 'active' : ''}`}
                    onClick={() => setActiveImageIndex(idx)}
                  >
                    <img src={img} alt="Property thumbnail" className="thumb-img" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Information & Booking */}
          <div className="modal-info-column">
            <div className="info-header">
              <span className="info-location">{property.location}</span>
              <h2 className="info-title">{property.title}</h2>
              <span className="info-address">{property.address}</span>
              <div className="info-price">
                {property.purpose === 'rent' ? `$${property.price.toLocaleString()}/mo` : `$${property.price.toLocaleString()}`}
              </div>
            </div>

            {/* Key Specs */}
            <div className="info-specs">
              <div className="spec-tile">
                <BedDouble size={18} className="tile-icon" />
                <span className="tile-value">{property.beds}</span>
                <span className="tile-label">Bedrooms</span>
              </div>
              <div className="spec-tile">
                <Bath size={18} className="tile-icon" />
                <span className="tile-value">{property.baths}</span>
                <span className="tile-label">Bathrooms</span>
              </div>
              <div className="spec-tile">
                <Maximize size={18} className="tile-icon" />
                <span className="tile-value">{property.area.toLocaleString()}</span>
                <span className="tile-label">Sq Ft Area</span>
              </div>
              <div className="spec-tile">
                <Calendar size={18} className="tile-icon" />
                <span className="tile-value">{property.yearBuilt}</span>
                <span className="tile-label">Year Built</span>
              </div>
            </div>

            {/* Description */}
            <div className="info-section">
              <h3>Estate Overview</h3>
              <p className="description-text">{property.description}</p>
            </div>

            {/* Amenities Grid */}
            <div className="info-section">
              <h3>Bespoke Amenities</h3>
              <div className="amenities-list">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="amenity-tag">
                    <Award size={12} className="gold-text" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Broker & Booking Contact Panel */}
            <div className="contact-panel glass-card">
              <div className="broker-header">
                <img src={agent.image} alt={agent.name} className="broker-avatar" />
                <div className="broker-meta">
                  <h4>{agent.name}</h4>
                  <span className="broker-role">{agent.role}</span>
                  <span className="broker-specialty">{agent.specialty}</span>
                </div>
              </div>

              {/* Booking Request Form */}
              {inquirySent ? (
                <div className="booking-success animate-fade-in">
                  <CheckCircle2 size={36} className="success-icon" />
                  <h5>Showing Request Logged</h5>
                  <p>Genevieve or a representative will coordinate a private presentation within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="booking-form">
                  <h5>Schedule Private Preview</h5>
                  <div className="form-row">
                    <div className="form-group flex-1">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="form-input text-xs"
                        required
                      />
                    </div>
                    <div className="form-group flex-1">
                      <input
                        type="email"
                        placeholder="Your Email Address"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="form-input text-xs"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group flex-1">
                      <input
                        type="date"
                        value={inquiryDate}
                        onChange={(e) => setInquiryDate(e.target.value)}
                        className="form-input text-xs"
                      />
                    </div>
                    <button type="submit" className="btn-gold booking-submit-btn gold-glow-hover">
                      <Send size={12} />
                      <span>Request Booking</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(4, 5, 6, 0.9);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .modal-container {
          width: 100%;
          max-width: 1200px;
          height: 90vh;
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(197, 168, 128, 0.2);
          overflow-y: auto;
          position: relative;
          display: flex;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
        }

        .modal-close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(13, 14, 18, 0.8);
          border: 1px solid rgba(255,255,255,0.08);
          color: var(--text-secondary);
          width: 40px;
          height: 40px;
          border-radius: var(--border-radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: var(--transition-fast);
        }

        .modal-close-btn:hover {
          color: var(--text-primary);
          border-color: var(--accent-gold);
          transform: rotate(90deg);
        }

        .modal-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          width: 100%;
          height: 100%;
        }

        .modal-visual-column {
          border-right: 1px solid rgba(255, 255, 255, 0.05);
          background-color: #07080A;
          display: flex;
          flex-direction: column;
          position: relative;
          padding: 3rem 2rem 2rem 2rem;
          justify-content: center;
        }

        .view-mode-toggle {
          display: flex;
          gap: 0.5rem;
          position: absolute;
          top: 20px;
          left: 20px;
          z-index: 5;
        }

        .toggle-btn {
          background: rgba(13, 14, 18, 0.8);
          border: 1px solid rgba(255,255,255,0.05);
          color: var(--text-secondary);
          padding: 0.5rem 1.2rem;
          border-radius: var(--border-radius-full);
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: var(--transition-fast);
        }

        .toggle-btn.active, .toggle-btn:hover {
          background: var(--accent-gold);
          color: #07080A;
          border-color: var(--accent-gold);
        }

        .visual-display {
          flex-grow: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--border-radius-md);
          overflow: hidden;
          position: relative;
          min-height: 400px;
          border: 1px solid rgba(255,255,255,0.05);
        }

        .gallery-viewer {
          width: 100%;
          height: 100%;
          position: relative;
        }

        .gallery-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .gallery-nav {
          position: absolute;
          top: 50%;
          left: 0;
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 0 1rem;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .nav-btn {
          pointer-events: auto;
          background: rgba(13, 14, 18, 0.8);
          border: 1px solid rgba(255,255,255,0.08);
          color: var(--text-primary);
          width: 40px;
          height: 40px;
          border-radius: var(--border-radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .nav-btn:hover {
          background: var(--accent-gold);
          color: #07080A;
        }

        /* 360 panoramic simulator */
        .panoramic-viewer {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-repeat: repeat-x;
          cursor: grab;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 2rem;
          position: relative;
        }

        .panoramic-viewer:active {
          cursor: grabbing;
        }

        .viewer-instruction {
          background: rgba(7, 8, 10, 0.85);
          border: 1px solid var(--accent-gold);
          padding: 0.6rem 1.2rem;
          border-radius: var(--border-radius-full);
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.75rem;
          pointer-events: none;
          color: var(--text-primary);
        }

        .compass-icon {
          color: var(--accent-gold-bright);
        }

        .compass-overlay {
          position: absolute;
          top: 70px;
          right: 20px;
          background: rgba(7,8,10,0.6);
          border: 1px solid rgba(255,255,255,0.1);
          width: 44px;
          height: 44px;
          border-radius: var(--border-radius-full);
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          justify-items: center;
          font-size: 0.6rem;
          font-weight: 700;
          color: var(--accent-gold);
        }

        .thumbnail-strip {
          display: flex;
          gap: 0.8rem;
          margin-top: 1rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .thumb-btn {
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          width: 80px;
          height: 55px;
          cursor: pointer;
          background: #07080A;
          flex-shrink: 0;
          transition: var(--transition-fast);
          padding: 0;
        }

        .thumb-btn.active, .thumb-btn:hover {
          border-color: var(--accent-gold);
          transform: translateY(-2px);
        }

        .thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Info Column */
        .modal-info-column {
          padding: 3rem 2rem 2rem 2rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .info-header {
          display: flex;
          flex-direction: column;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 1.5rem;
        }

        .info-location {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent-gold-bright);
          margin-bottom: 0.4rem;
        }

        .info-title {
          font-size: 1.8rem;
          line-height: 1.2;
          margin-bottom: 0.6rem;
          text-align: left;
        }

        .info-title::after {
          display: none;
        }

        .info-address {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .info-price {
          font-family: var(--font-serif);
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent-gold-bright);
        }

        .info-specs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .spec-tile {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--border-radius-sm);
          padding: 1rem 0.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .tile-icon {
          color: var(--accent-gold);
          margin-bottom: 0.4rem;
        }

        .tile-value {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .tile-label {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }

        .info-section h3 {
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-primary);
          margin-bottom: 0.8rem;
        }

        .description-text {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.8;
          font-weight: 300;
        }

        .amenities-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .amenity-tag {
          background: rgba(197, 168, 128, 0.05);
          border: 1px solid rgba(197, 168, 128, 0.15);
          border-radius: var(--border-radius-full);
          padding: 0.4rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        /* Broker panel */
        .contact-panel {
          padding: 1.5rem;
          margin-top: 1rem;
          border-radius: var(--border-radius-md);
        }

        .broker-header {
          display: flex;
          gap: 1rem;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 1rem;
          margin-bottom: 1rem;
        }

        .broker-avatar {
          width: 60px;
          height: 60px;
          border-radius: var(--border-radius-full);
          object-fit: cover;
          border: 1.5px solid var(--accent-gold);
        }

        .broker-meta h4 {
          font-size: 1rem;
          letter-spacing: 0.05em;
          margin-bottom: 0.2rem;
        }

        .broker-role {
          display: block;
          font-size: 0.7rem;
          color: var(--accent-gold-bright);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .broker-specialty {
          font-size: 0.65rem;
          color: var(--text-muted);
        }

        .booking-form h5 {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-primary);
          margin-bottom: 0.8rem;
        }

        .form-row {
          display: flex;
          gap: 0.8rem;
          margin-bottom: 0.8rem;
          align-items: center;
        }

        .flex-1 {
          flex: 1;
        }

        .text-xs {
          font-size: 0.8rem !important;
          padding: 0.6rem 0.8rem !important;
        }

        .booking-submit-btn {
          flex: 1;
          height: 38px;
          padding: 0 1rem;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          align-self: flex-start;
        }

        .booking-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1rem 0;
        }

        .success-icon {
          color: var(--accent-gold);
          margin-bottom: 0.8rem;
        }

        .booking-success h5 {
          color: var(--accent-gold-bright);
          font-size: 0.9rem;
          margin-bottom: 0.4rem;
        }

        .booking-success p {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .modal-container {
            height: 95vh;
          }
          .modal-grid {
            grid-template-columns: 1fr;
          }
          .modal-visual-column {
            padding-top: 5rem;
            border-right: none;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          }
          .modal-info-column {
            padding-top: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PropertyDetailsModal;
