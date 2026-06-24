import React, { useState, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, MapPin, Eye, Compass } from 'lucide-react';
import { propertiesData } from '../data/properties';

const NeighborhoodMap = ({ onSelectProperty }) => {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [activePlot, setActivePlot] = useState(null);
  const isDragging = useRef(false);
  const startDragOffset = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startDragOffset.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    setPan({
      x: e.clientX - startDragOffset.current.x,
      y: e.clientY - startDragOffset.current.y
    });
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const zoomIn = () => setScale(prev => Math.min(prev + 0.25, 2.5));
  const zoomOut = () => setScale(prev => Math.max(prev - 0.25, 0.5));
  const resetMap = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    setActivePlot(null);
  };

  // Neighborhood Plot Data (Map coordinates to mock plots)
  const plots = [
    {
      id: 1,
      propertyId: 1, // Villa L'Oasis
      label: "Plot 01 - Oasis d'Azur",
      d: "M 150 180 L 250 150 L 280 230 L 180 260 Z",
      center: { x: 215, y: 205 },
      color: "rgba(197, 168, 128, 0.25)",
      hoverColor: "rgba(197, 168, 128, 0.65)"
    },
    {
      id: 2,
      propertyId: 3, // Bel Air Serenity
      label: "Plot 02 - Bel-Air Serenity",
      d: "M 320 120 L 450 100 L 480 200 L 350 220 Z",
      center: { x: 400, y: 160 },
      color: "rgba(197, 168, 128, 0.25)",
      hoverColor: "rgba(197, 168, 128, 0.65)"
    },
    {
      id: 3,
      propertyId: 4, // Chalet Sommet (Aspen Mock Plot in Hills)
      label: "Plot 03 - Sommet Peak",
      d: "M 520 150 L 640 180 L 600 280 L 480 250 Z",
      center: { x: 560, y: 215 },
      color: "rgba(197, 168, 128, 0.25)",
      hoverColor: "rgba(197, 168, 128, 0.65)"
    },
    {
      id: 4,
      propertyId: 5, // Palazzo del Lago (Lake Como Plot near Shore)
      label: "Plot 04 - Palazzo del Lago",
      d: "M 200 350 L 320 320 L 350 420 L 230 450 Z",
      center: { x: 275, y: 385 },
      color: "rgba(197, 168, 128, 0.25)",
      hoverColor: "rgba(197, 168, 128, 0.65)"
    },
    {
      id: 5,
      propertyId: 6, // Pampelonne Beach (St Tropez Plot)
      label: "Plot 05 - Pampelonne Sky",
      d: "M 420 320 L 550 350 L 520 460 L 390 430 Z",
      center: { x: 470, y: 390 },
      color: "rgba(197, 168, 128, 0.25)",
      hoverColor: "rgba(197, 168, 128, 0.65)"
    }
  ];

  return (
    <section className="neighborhood-map-section section-padding">
      <div className="container">
        <span className="section-subtitle">THE AURA PRIVATE ARCHIPELAGO</span>
        <h2>Interactive Estate Map</h2>
        <p className="map-intro">
          Hover over each master-planned estate plot to preview active listings, check dimensions, and initiate visual walkthroughs.
        </p>

        {/* Map Workspace */}
        <div className="map-wrapper glass-panel">
          {/* Zoom controls */}
          <div className="map-controls">
            <button className="control-btn" onClick={zoomIn} title="Zoom In"><ZoomIn size={16} /></button>
            <button className="control-btn" onClick={zoomOut} title="Zoom Out"><ZoomOut size={16} /></button>
            <button className="control-btn" onClick={resetMap} title="Reset Map"><RotateCcw size={16} /></button>
          </div>

          {/* Interactive SVG Frame */}
          <div 
            className="map-canvas-container"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{
              cursor: isDragging.current ? 'grabbing' : 'grab'
            }}
          >
            <div 
              className="map-transform-layer"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                transition: isDragging.current ? 'none' : 'transform 0.3s cubic-bezier(0.1, 0.8, 0.2, 1)'
              }}
            >
              <svg 
                viewBox="0 0 1000 600" 
                width="1000" 
                height="600" 
                className="map-svg"
              >
                {/* Background Water Grid */}
                <rect width="1000" height="600" fill="#0A0B0E" />
                <defs>
                  <pattern id="water-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(197, 168, 128, 0.03)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="1000" height="600" fill="url(#water-grid)" />

                {/* Peninsula Shoreline */}
                <path 
                  d="M -50 300 Q 150 100 450 150 T 850 120 Q 950 250 1050 350 L 1050 650 L -50 650 Z" 
                  fill="#0D0E12" 
                  stroke="rgba(197, 168, 128, 0.15)"
                  strokeWidth="3"
                />

                {/* Luxury Yacht Marina Base */}
                <path 
                  d="M 50 480 L 180 430 L 220 530 L 90 580 Z" 
                  fill="rgba(255,255,255,0.02)" 
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                {/* Yachts */}
                <line x1="120" y1="450" x2="160" y2="435" stroke="rgba(197, 168, 128, 0.3)" strokeWidth="4" strokeLinecap="round" />
                <line x1="140" y1="500" x2="180" y2="485" stroke="rgba(197, 168, 128, 0.3)" strokeWidth="4" strokeLinecap="round" />

                {/* Landscaped Roads */}
                <path 
                  d="M -50 350 Q 200 240 500 280 T 1050 220" 
                  fill="none" 
                  stroke="#161922" 
                  strokeWidth="20" 
                />
                <path 
                  d="M -50 350 Q 200 240 500 280 T 1050 220" 
                  fill="none" 
                  stroke="rgba(197, 168, 128, 0.2)" 
                  strokeWidth="2" 
                  strokeDasharray="8 6"
                />

                {/* Secondary Driveways */}
                <path d="M 215 285 L 215 240" fill="none" stroke="#161922" strokeWidth="8" />
                <path d="M 400 268 L 400 200" fill="none" stroke="#161922" strokeWidth="8" />
                <path d="M 560 270 L 560 225" fill="none" stroke="#161922" strokeWidth="8" />

                {/* Plot Polygons */}
                {plots.map((plot) => {
                  const isActive = activePlot && activePlot.id === plot.id;
                  return (
                    <g key={plot.id} className="map-plot-group">
                      <polygon
                        points={plot.d.replace(/[MLZ]/g, '').trim()}
                        fill={isActive ? plot.hoverColor : plot.color}
                        stroke={isActive ? 'var(--accent-gold-bright)' : 'rgba(197, 168, 128, 0.3)'}
                        strokeWidth={isActive ? 2 : 1}
                        style={{ transition: 'all 0.3s ease', cursor: 'pointer' }}
                        onClick={() => setActivePlot(plot)}
                      />
                      
                      {/* pulsing hotspot dot */}
                      <circle
                        cx={plot.center.x}
                        cy={plot.center.y}
                        r="6"
                        fill="var(--accent-gold-bright)"
                        className="pulse-dot"
                      />
                      <circle
                        cx={plot.center.x}
                        cy={plot.center.y}
                        r="12"
                        fill="none"
                        stroke="var(--accent-gold)"
                        strokeWidth="1.5"
                        className="pulse-ring"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Floating Plot Preview Modal */}
          {activePlot && (() => {
            const property = propertiesData.find(p => p.id === activePlot.propertyId);
            if (!property) return null;
            return (
              <div className="plot-preview-overlay glass-panel animate-fade-in-up">
                <button className="preview-close-btn" onClick={() => setActivePlot(null)}>&times;</button>
                <div className="preview-layout">
                  <img src={property.images[0]} alt={property.title} className="preview-img" />
                  <div className="preview-meta">
                    <span className="preview-location">{property.location}</span>
                    <h5>{property.title}</h5>
                    <div className="preview-specs">
                      <span>{property.beds}b / {property.baths}ba</span>
                      <span>•</span>
                      <span>{property.area.toLocaleString()} sq ft</span>
                    </div>
                    <div className="preview-bottom">
                      <span className="preview-price">
                        {property.purpose === 'rent' ? `$${property.price.toLocaleString()}/mo` : `$${(property.price / 1000000).toFixed(1)}M`}
                      </span>
                      <button 
                        className="btn-gold preview-action"
                        onClick={() => onSelectProperty(property)}
                      >
                        <Eye size={12} />
                        <span>Explore</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      <style>{`
        .neighborhood-map-section {
          background-color: var(--bg-secondary);
          text-align: center;
        }

        .section-subtitle {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          margin-bottom: 0.8rem;
        }

        .map-intro {
          max-width: 600px;
          margin: 0 auto 3rem auto;
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 300;
        }

        .map-wrapper {
          position: relative;
          width: 100%;
          height: 600px;
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(197, 168, 128, 0.15);
          overflow: hidden;
          background: #07080A;
          box-shadow: 0 15px 50px rgba(0,0,0,0.6);
        }

        .map-controls {
          position: absolute;
          top: 20px;
          right: 20px;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          z-index: 10;
        }

        .control-btn {
          background: rgba(13, 14, 18, 0.8);
          border: 1px solid rgba(255,255,255,0.05);
          color: var(--text-primary);
          width: 36px;
          height: 36px;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .control-btn:hover {
          background: var(--accent-gold);
          color: #07080A;
          border-color: var(--accent-gold);
        }

        .map-canvas-container {
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
        }

        .map-transform-layer {
          width: 1000px;
          height: 600px;
          transform-origin: 0 0;
        }

        .map-svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .map-plot-group polygon:hover {
          fill: rgba(197, 168, 128, 0.5) !important;
          stroke: var(--accent-gold-bright) !important;
          filter: drop-shadow(0 0 8px rgba(197,168,128,0.5));
        }

        /* Pulsing hot spots on plots */
        @keyframes pulse {
          0% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.3);
            opacity: 1;
          }
          100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
        }

        .pulse-ring {
          transform-origin: center;
          animation: pulse 2s infinite ease-in-out;
        }

        .pulse-dot {
          pointer-events: none;
        }

        /* Plot Preview Overlay */
        .plot-preview-overlay {
          position: absolute;
          bottom: 20px;
          left: 20px;
          width: 380px;
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(197, 168, 128, 0.25);
          padding: 1.2rem;
          z-index: 10;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          background: rgba(13, 14, 18, 0.9);
        }

        .preview-close-btn {
          position: absolute;
          top: 8px;
          right: 12px;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 1.2rem;
          cursor: pointer;
        }

        .preview-close-btn:hover {
          color: var(--text-primary);
        }

        .preview-layout {
          display: flex;
          gap: 1rem;
        }

        .preview-img {
          width: 100px;
          height: 100px;
          object-fit: cover;
          border-radius: var(--border-radius-sm);
          border: 1px solid rgba(255,255,255,0.05);
        }

        .preview-meta {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-align: left;
        }

        .preview-location {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-gold-bright);
        }

        .preview-meta h5 {
          font-size: 0.95rem;
          letter-spacing: 0.02em;
          margin: 0.2rem 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 200px;
        }

        .preview-specs {
          font-size: 0.75rem;
          color: var(--text-secondary);
          display: flex;
          gap: 0.4rem;
        }

        .preview-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 0.5rem;
        }

        .preview-price {
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .preview-action {
          padding: 0.4rem 1rem;
          font-size: 0.65rem;
          height: 28px;
        }

        @media (max-width: 768px) {
          .plot-preview-overlay {
            width: calc(100% - 40px);
            left: 20px;
            bottom: 20px;
          }
          .map-wrapper {
            height: 450px;
          }
        }
      `}</style>
    </section>
  );
};

export default NeighborhoodMap;
