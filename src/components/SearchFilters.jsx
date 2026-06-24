import React from 'react';
import { Search, MapPin, DollarSign, Home, SlidersHorizontal, Trash2 } from 'lucide-react';

const SearchFilters = ({ filters, setFilters, resetFilters }) => {
  const locations = ['Monaco', 'Beverly Hills', 'Dubai Marina', 'Aspen', 'Lake Como', 'St. Tropez'];
  const propertyTypes = ['Villa', 'Penthouse', 'Mansion', 'Chalet'];

  const handlePriceChange = (e) => {
    setFilters({ ...filters, maxPrice: parseInt(e.target.value) });
  };

  const handleAreaChange = (e) => {
    setFilters({ ...filters, minArea: parseInt(e.target.value) });
  };

  return (
    <div className="search-filters-panel glass-panel animate-fade-in-up">
      <div className="filters-header">
        <div className="filters-title-container">
          <SlidersHorizontal size={18} className="gold-text" />
          <h3>Refine Portfolio</h3>
        </div>
        <button className="btn-reset" onClick={resetFilters} title="Reset all filters">
          <Trash2 size={16} />
          <span>Clear All</span>
        </button>
      </div>

      <div className="filters-grid">
        {/* Destination */}
        <div className="filter-group">
          <label className="form-label">
            <MapPin size={12} className="label-icon" /> Destination
          </label>
          <select
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="filter-select"
          >
            <option value="">Global Destinations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Style */}
        <div className="filter-group">
          <label className="form-label">
            <Home size={12} className="label-icon" /> Property Style
          </label>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="filter-select"
          >
            <option value="">All Architectures</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Beds */}
        <div className="filter-group">
          <label className="form-label">Min Bedrooms</label>
          <div className="bedroom-selector">
            {[1, 2, 4, 6, 8].map((num) => (
              <button
                key={num}
                type="button"
                className={`bed-btn ${filters.beds === num ? 'active' : ''}`}
                onClick={() => setFilters({ ...filters, beds: filters.beds === num ? '' : num })}
              >
                {num}+
              </button>
            ))}
          </div>
        </div>

        {/* Purpose */}
        <div className="filter-group">
          <label className="form-label">Acquisition Type</label>
          <div className="purpose-selector">
            <button
              type="button"
              className={`purpose-btn ${filters.purpose === 'buy' ? 'active' : ''}`}
              onClick={() => setFilters({ ...filters, purpose: 'buy' })}
            >
              Acquire (Buy)
            </button>
            <button
              type="button"
              className={`purpose-btn ${filters.purpose === 'rent' ? 'active' : ''}`}
              onClick={() => setFilters({ ...filters, purpose: 'rent' })}
            >
              Lease (Rent)
            </button>
          </div>
        </div>

        {/* Price Slider */}
        <div className="filter-group slider-group">
          <div className="slider-labels">
            <label className="form-label">Max Investment</label>
            <span className="slider-value">
              ${filters.maxPrice >= 50000000 ? 'Any' : (filters.maxPrice / 1000000).toFixed(1) + 'M'}
            </span>
          </div>
          <input
            type="range"
            min="10000"
            max="50000000"
            step="50000"
            value={filters.maxPrice}
            onChange={handlePriceChange}
            className="filter-range"
          />
          <div className="slider-min-max">
            <span>$10k</span>
            <span>$50M+</span>
          </div>
        </div>

        {/* Area Slider */}
        <div className="filter-group slider-group">
          <div className="slider-labels">
            <label className="form-label">Min Size (Sq Ft)</label>
            <span className="slider-value">{filters.minArea.toLocaleString()} sq ft</span>
          </div>
          <input
            type="range"
            min="1000"
            max="25000"
            step="500"
            value={filters.minArea}
            onChange={handleAreaChange}
            className="filter-range"
          />
          <div className="slider-min-max">
            <span>1k sq ft</span>
            <span>25k sq ft</span>
          </div>
        </div>
      </div>

      <style>{`
        .search-filters-panel {
          border-radius: var(--border-radius-md);
          padding: 2rem;
          border: 1px solid rgba(197, 168, 128, 0.15);
          margin-bottom: 3.5rem;
        }

        .filters-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 1.2rem;
          margin-bottom: 1.8rem;
        }

        .filters-title-container {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .filters-title-container h3 {
          font-size: 1.2rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .btn-reset {
          background: none;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .btn-reset:hover {
          color: #ff5252;
        }

        .filters-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .filter-select {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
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
        }

        .filter-select:focus {
          border-color: var(--accent-gold);
          background: rgba(255, 255, 255, 0.05);
        }

        .bedroom-selector {
          display: flex;
          gap: 0.5rem;
        }

        .bed-btn {
          flex: 1;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-secondary);
          padding: 0.7rem 0;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          transition: var(--transition-medium);
        }

        .bed-btn:hover {
          border-color: rgba(197, 168, 128, 0.4);
          color: var(--text-primary);
        }

        .bed-btn.active {
          background: var(--accent-gold-light);
          border-color: var(--accent-gold);
          color: var(--accent-gold-bright);
        }

        .purpose-selector {
          display: flex;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--border-radius-sm);
          overflow: hidden;
        }

        .purpose-btn {
          flex: 1;
          background: rgba(255, 255, 255, 0.03);
          border: none;
          color: var(--text-secondary);
          padding: 0.8rem 0;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          transition: var(--transition-medium);
        }

        .purpose-btn:first-child {
          border-right: 1px solid rgba(255, 255, 255, 0.08);
        }

        .purpose-btn:hover {
          color: var(--text-primary);
        }

        .purpose-btn.active {
          background: var(--accent-gold-light);
          color: var(--accent-gold-bright);
        }

        .slider-group {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .slider-labels {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .slider-value {
          font-family: var(--font-serif);
          font-size: 0.85rem;
          color: var(--accent-gold-bright);
          font-weight: 700;
        }

        .slider-min-max {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          color: var(--text-muted);
          margin-top: 0.4rem;
        }

        .label-icon {
          margin-right: 0.2rem;
          color: var(--accent-gold);
        }

        @media (max-width: 1024px) {
          .filters-grid {
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .filters-grid {
            grid-template-columns: 1fr;
            gap: 1.2rem;
          }
          .search-filters-panel {
            padding: 1.2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchFilters;
