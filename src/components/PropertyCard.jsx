import React, { useState } from 'react';
import { BedDouble, Bath, Maximize, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

const PropertyCard = ({ property, onSelect }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const formatPrice = (price, purpose) => {
    if (purpose === 'rent') {
      return `$${price.toLocaleString()}/mo`;
    }
    return `$${(price / 1000000).toFixed(1)}M`;
  };

  return (
    <div 
      className="property-card glass-card gold-glow-hover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
      onClick={() => onSelect(property)}
    >
      {/* Property Image Carousel Container */}
      <div className="card-image-wrapper">
        <img 
          src={property.images[currentImageIndex]} 
          alt={property.title} 
          className="card-image"
        />
        
        {/* Cinematic dark overlay */}
        <div className="card-image-overlay"></div>

        {/* Carousel Navigation Arrows */}
        {isHovered && (
          <>
            <button className="carousel-arrow prev" onClick={prevImage}>
              <ChevronLeft size={16} />
            </button>
            <button className="carousel-arrow next" onClick={nextImage}>
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {/* Badges */}
        <div className="card-badges">
          <span className="badge-purpose">
            {property.purpose === 'rent' ? 'Lease' : 'Acquire'}
          </span>
          {property.price > 20000000 && (
            <span className="badge-exclusive">Exclusive</span>
          )}
        </div>

        {/* Dynamic Image Dots Indicator */}
        <div className="carousel-dots">
          {property.images.map((_, idx) => (
            <div 
              key={idx} 
              className={`carousel-dot ${idx === currentImageIndex ? 'active' : ''}`}
            />
          ))}
        </div>

        {/* Click to View Overlay */}
        <div className="card-view-details-overlay">
          <div className="view-details-btn btn-gold">
            <Eye size={16} />
            <span>Discover Estate</span>
          </div>
        </div>
      </div>

      {/* Property Info */}
      <div className="card-info">
        <span className="card-location">{property.location}</span>
        <h4 className="card-title">{property.title}</h4>
        
        {/* Core Specs */}
        <div className="card-specs">
          <div className="spec-item">
            <BedDouble size={14} />
            <span>{property.beds} Beds</span>
          </div>
          <div className="spec-item">
            <Bath size={14} />
            <span>{property.baths} Baths</span>
          </div>
          <div className="spec-item">
            <Maximize size={14} />
            <span>{property.area.toLocaleString()} sq ft</span>
          </div>
        </div>

        {/* Card Footer */}
        <div className="card-footer">
          <span className="card-price">{formatPrice(property.price, property.purpose)}</span>
          <span className="card-type">{property.type}</span>
        </div>
      </div>

      <style>{`
        .property-card {
          display: flex;
          flex-direction: column;
          border-radius: var(--border-radius-md);
          overflow: hidden;
          cursor: pointer;
        }

        .card-image-wrapper {
          position: relative;
          height: 250px;
          overflow: hidden;
          background-color: #07080A;
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .property-card:hover .card-image {
          transform: scale(1.1);
        }

        .card-image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0) 40%,
            rgba(7, 8, 10, 0.8) 100%
          );
          pointer-events: none;
        }

        .carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(13, 14, 18, 0.8);
          border: 1px solid rgba(255,255,255,0.08);
          color: var(--text-primary);
          width: 32px;
          height: 32px;
          border-radius: var(--border-radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 5;
          transition: var(--transition-fast);
        }

        .carousel-arrow:hover {
          background: var(--accent-gold);
          color: #07080A;
        }

        .carousel-arrow.prev {
          left: 10px;
        }

        .carousel-arrow.next {
          right: 10px;
        }

        .card-badges {
          position: absolute;
          top: 15px;
          left: 15px;
          display: flex;
          gap: 0.5rem;
          z-index: 4;
        }

        .badge-purpose, .badge-exclusive {
          font-family: var(--font-serif);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.4rem 0.8rem;
          border-radius: var(--border-radius-sm);
        }

        .badge-purpose {
          background: var(--glass-bg);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: var(--text-primary);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .badge-exclusive {
          background: linear-gradient(135deg, var(--accent-gold) 0%, #8c6f49 100%);
          color: #07080A;
          box-shadow: 0 4px 10px rgba(197, 168, 128, 0.2);
        }

        .carousel-dots {
          position: absolute;
          bottom: 12px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 4px;
          z-index: 4;
        }

        .carousel-dot {
          width: 6px;
          height: 6px;
          border-radius: var(--border-radius-full);
          background: rgba(255, 255, 255, 0.4);
          transition: var(--transition-fast);
        }

        .carousel-dot.active {
          background: var(--accent-gold);
          width: 14px;
        }

        .card-view-details-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(7, 8, 10, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition-medium);
          z-index: 3;
        }

        .property-card:hover .card-view-details-overlay {
          opacity: 1;
        }

        .view-details-btn {
          transform: translateY(15px);
          transition: var(--transition-medium);
          padding: 0.5rem 1.2rem;
          font-size: 0.7rem;
        }

        .property-card:hover .view-details-btn {
          transform: translateY(0);
        }

        .card-info {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .card-location {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent-gold-bright);
          margin-bottom: 0.4rem;
        }

        .card-title {
          font-size: 1.15rem;
          margin-bottom: 1rem;
          letter-spacing: 0.05em;
          line-height: 1.3;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .card-specs {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 1rem;
          margin-bottom: 1rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .spec-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .spec-item svg {
          color: var(--accent-gold);
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }

        .card-price {
          font-family: var(--font-serif);
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .card-type {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 0.2rem 0.5rem;
          border-radius: var(--border-radius-sm);
        }
      `}</style>
    </div>
  );
};

export default PropertyCard;
