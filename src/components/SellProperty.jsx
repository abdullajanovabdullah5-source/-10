import React, { useState, useEffect } from 'react';
import { Sparkles, FileText, Image as ImageIcon, Send, ShieldCheck, Hammer, HelpCircle, Loader2 } from 'lucide-react';

const SellProperty = ({ setActiveSection }) => {
  const [address, setAddress] = useState('');
  const [location, setLocation] = useState('Beverly Hills');
  const [beds, setBeds] = useState(4);
  const [baths, setBaths] = useState(4);
  const [area, setArea] = useState(5000);
  const [materialQuality, setMaterialQuality] = useState('elite'); // elite, royal, bespoke
  const [fileName, setFileName] = useState('');

  // Workflow states
  const [appraisalState, setAppraisalState] = useState('idle'); // idle, analyzing, result
  const [currentStep, setCurrentStep] = useState(0);
  const [valuationResult, setValuationResult] = useState(null);

  const locations = ['Monaco', 'Beverly Hills', 'Dubai Marina', 'Aspen', 'Lake Como', 'St. Tropez'];
  
  const appraisalSteps = [
    "Connecting to AURA Micro-Market Valuation Nodes...",
    "Correlating transaction index metrics in " + location + "...",
    "Analyzing floor plan efficiency & architectural aesthetics...",
    "Compiling finish grading coefficients (quality: " + materialQuality.toUpperCase() + ")...",
    "Finalizing luxury asset appraisal certificate..."
  ];

  useEffect(() => {
    let interval;
    if (appraisalState === 'analyzing') {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev === appraisalSteps.length - 1) {
            clearInterval(interval);
            // Calculate mock luxury valuation
            let basePricePerSqFt = 800; // default premium
            if (materialQuality === 'royal') basePricePerSqFt = 1200;
            if (materialQuality === 'bespoke') basePricePerSqFt = 1800;

            const multiplier = {
              'Monaco': 3.5,
              'Beverly Hills': 2.8,
              'Dubai Marina': 2.2,
              'Aspen': 2.0,
              'Lake Como': 2.5,
              'St. Tropez': 3.0
            }[location] || 1.5;

            const calculatedBase = (area * basePricePerSqFt) + (beds * 350000) + (baths * 200000);
            const finalValuation = calculatedBase * multiplier;
            const deviation = finalValuation * 0.05; // 5% range

            setValuationResult({
              low: Math.round((finalValuation - deviation) / 50000) * 50000,
              high: Math.round((finalValuation + deviation) / 50000) * 50000,
              certificateId: `AURA-${Math.floor(100000 + Math.random() * 900000)}`
            });
            setAppraisalState('result');
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [appraisalState, location, beds, baths, area, materialQuality]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleAppraiseSubmit = (e) => {
    e.preventDefault();
    if (!address || !area) return;
    setAppraisalState('analyzing');
    setCurrentStep(0);
  };

  return (
    <section className="sell-section section-padding">
      <div className="container">
        <span className="section-subtitle">LIST YOUR ASSETS</span>
        <h2>Appraise & Sell With Aura</h2>
        <p className="sell-intro">
          Leverage our global syndicate of elite collectors and state-of-the-art appraisal algorithms to liquidate high-value property.
        </p>

        {appraisalState === 'idle' && (
          <div className="sell-workspace-grid">
            {/* Form */}
            <form onSubmit={handleAppraiseSubmit} className="sell-form-panel glass-panel animate-fade-in-up">
              <h3 className="panel-title">Asset Appraisal Directory</h3>

              {/* Address */}
              <div className="form-group">
                <label className="form-label">Estate Address</label>
                <input 
                  type="text" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 15 Promenade des Anglais, Nice" 
                  className="form-input" 
                  required 
                />
              </div>

              <div className="form-grid-2">
                {/* Location */}
                <div className="form-group">
                  <label className="form-label">Asset Hub</label>
                  <select 
                    value={location} 
                    onChange={(e) => setLocation(e.target.value)}
                    className="form-input"
                  >
                    {locations.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                {/* Material Quality */}
                <div className="form-group">
                  <label className="form-label">Material & Finish Quality</label>
                  <select 
                    value={materialQuality} 
                    onChange={(e) => setMaterialQuality(e.target.value)}
                    className="form-input"
                  >
                    <option value="elite">Elite (Standard Luxury)</option>
                    <option value="royal">Royal (Custom Marble & Handcrafted Wood)</option>
                    <option value="bespoke">Bespoke (Rare Stones, High Security, Art Enclave)</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-3">
                {/* Beds */}
                <div className="form-group">
                  <label className="form-label">Bedrooms</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="20"
                    value={beds} 
                    onChange={(e) => setBeds(parseInt(e.target.value) || 1)}
                    className="form-input"
                  />
                </div>

                {/* Baths */}
                <div className="form-group">
                  <label className="form-label">Bathrooms</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="20"
                    value={baths} 
                    onChange={(e) => setBaths(parseInt(e.target.value) || 1)}
                    className="form-input"
                  />
                </div>

                {/* Size */}
                <div className="form-group">
                  <label className="form-label">Gross Area (Sq Ft)</label>
                  <input 
                    type="number" 
                    min="500" 
                    max="100000"
                    value={area} 
                    onChange={(e) => setArea(parseInt(e.target.value) || 500)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              {/* Upload architectural plans */}
              <div className="form-group">
                <label className="form-label">Architectural Plans / Photos (Optional)</label>
                <div className="upload-dropzone">
                  <ImageIcon size={28} className="upload-icon" />
                  <span className="upload-text">
                    {fileName ? `Loaded: ${fileName}` : "Drag & Drop plans or Click to browse"}
                  </span>
                  <input 
                    type="file" 
                    accept="image/*,.pdf" 
                    onChange={handleFileChange}
                    className="file-hidden-input"
                  />
                </div>
              </div>

              <button type="submit" className="btn-gold sell-submit-btn gold-glow-hover">
                <Sparkles size={16} />
                <span>Begin Algorithmic Valuation</span>
              </button>
            </form>

            {/* Sidebar Guide */}
            <div className="sell-guide-panel glass-panel animate-fade-in-up">
              <h3 className="panel-title">Liquidating with Aura</h3>
              <div className="guide-steps">
                <div className="guide-step">
                  <div className="step-num">01</div>
                  <div className="step-content">
                    <h5>Algorithmic Appraisal</h5>
                    <p>Enter key structural specifications and material layouts to generate a certified valuation estimate.</p>
                  </div>
                </div>
                <div className="guide-step">
                  <div className="step-num">02</div>
                  <div className="step-content">
                    <h5>Syndicate Allocation</h5>
                    <p>Our brokers cross-reference listings against active VIP requirements in Monaco, Beverly Hills, and Dubai.</p>
                  </div>
                </div>
                <div className="guide-step">
                  <div className="step-num">03</div>
                  <div className="step-content">
                    <h5>Cinematic Showcasing</h5>
                    <p>We deploy high-end 8K production crews and 3D architectural mapping for virtual immersive walkthroughs.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loader/Progress screen */}
        {appraisalState === 'analyzing' && (
          <div className="appraisal-loader-container glass-panel animate-fade-in">
            <Loader2 size={48} className="spinner-icon animate-spin" />
            <h4 className="loader-title">VALUING ESTATE</h4>
            <div className="loader-steps">
              {appraisalSteps.map((step, idx) => (
                <div key={idx} className={`loader-step-item ${idx < currentStep ? 'completed' : idx === currentStep ? 'active' : ''}`}>
                  <div className="step-bullet"></div>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Valuation Result / Certificate */}
        {appraisalState === 'result' && valuationResult && (
          <div className="appraisal-certificate glass-panel animate-fade-in-up">
            {/* Gold Ribbon SVG */}
            <div className="certificate-seal">
              <svg viewBox="0 0 100 100" width="80" height="80">
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--accent-gold)" strokeWidth="2" />
                <path d="M 50 10 L 62 38 L 92 38 L 68 56 L 78 86 L 50 68 L 22 86 L 32 56 L 8 38 L 38 38 Z" fill="var(--accent-gold)" />
              </svg>
            </div>

            <h3 className="cert-title">VALUATION ESTIMATE CERTIFICATE</h3>
            <span className="cert-id">Serial Reference: {valuationResult.certificateId}</span>

            <div className="cert-divider"></div>

            <div className="cert-details">
              <div className="cert-detail-row">
                <span>Asset Hub:</span>
                <strong>{location}</strong>
              </div>
              <div className="cert-detail-row">
                <span>Specifications:</span>
                <strong>{beds} Beds / {baths} Baths / {area.toLocaleString()} sq ft</strong>
              </div>
              <div className="cert-detail-row">
                <span>Finish Grading:</span>
                <strong style={{textTransform: 'capitalize'}}>{materialQuality} Grade</strong>
              </div>
            </div>

            <div className="cert-valuation-range">
              <span className="range-label">ESTIMATED VALUATION INDEX</span>
              <span className="range-values">
                ${valuationResult.low.toLocaleString()} - ${valuationResult.high.toLocaleString()}
              </span>
              <p className="range-subtext">Estimated pricing based on live comparable estate index yields in the {location} micro-market.</p>
            </div>

            <div className="cert-actions">
              <button 
                className="btn-outline" 
                onClick={() => setAppraisalState('idle')}
              >
                Appraise Another Asset
              </button>
              <button 
                className="btn-gold gold-glow-hover"
                onClick={() => setActiveSection('agents')}
              >
                <Send size={14} />
                <span>Contact Broker to List</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .sell-section {
          background-color: var(--bg-secondary);
        }

        .sell-intro {
          max-width: 600px;
          margin: 0 auto 4rem auto;
          color: var(--text-secondary);
          text-align: center;
          font-weight: 300;
        }

        .sell-workspace-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 3rem;
        }

        .sell-form-panel, .sell-guide-panel {
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(197, 168, 128, 0.15);
          padding: 2.5rem;
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 1.5rem;
        }

        .form-grid-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr;
          gap: 1.5rem;
        }

        .upload-dropzone {
          border: 1px dashed rgba(197, 168, 128, 0.3);
          background: rgba(255, 255, 255, 0.01);
          border-radius: var(--border-radius-sm);
          padding: 2rem;
          text-align: center;
          cursor: pointer;
          position: relative;
          transition: var(--transition-fast);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }

        .upload-dropzone:hover {
          border-color: var(--accent-gold);
          background: rgba(197, 168, 128, 0.03);
        }

        .upload-icon {
          color: var(--accent-gold);
        }

        .upload-text {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .file-hidden-input {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }

        .sell-submit-btn {
          width: 100%;
          margin-top: 1.5rem;
          height: 50px;
        }

        /* Sidebar Guide */
        .guide-steps {
          display: flex;
          flex-direction: column;
          gap: 2.2rem;
        }

        .guide-step {
          display: flex;
          gap: 1.2rem;
          align-items: flex-start;
        }

        .step-num {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--accent-gold);
          line-height: 1;
        }

        .step-content h5 {
          font-size: 0.95rem;
          letter-spacing: 0.05em;
          margin-bottom: 0.4rem;
        }

        .step-content p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* Appraisal Loader */
        .appraisal-loader-container {
          max-width: 600px;
          margin: 0 auto;
          padding: 3rem;
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(197, 168, 128, 0.15);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .spinner-icon {
          color: var(--accent-gold-bright);
          margin-bottom: 1.5rem;
        }

        .loader-title {
          font-size: 1.2rem;
          letter-spacing: 0.25em;
          margin-bottom: 2rem;
        }

        .loader-steps {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: left;
          width: 100%;
          max-width: 450px;
        }

        .loader-step-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          transition: var(--transition-fast);
        }

        .step-bullet {
          width: 8px;
          height: 8px;
          border-radius: var(--border-radius-full);
          background: rgba(255,255,255,0.1);
        }

        .loader-step-item.active {
          color: var(--text-primary);
        }

        .loader-step-item.active .step-bullet {
          background: var(--accent-gold);
          box-shadow: 0 0 10px var(--accent-gold-glow);
        }

        .loader-step-item.completed {
          color: var(--accent-gold-bright);
        }

        .loader-step-item.completed .step-bullet {
          background: var(--accent-gold-bright);
        }

        /* Certificate */
        .appraisal-certificate {
          max-width: 700px;
          margin: 0 auto;
          border-radius: var(--border-radius-lg);
          border: 2px solid var(--accent-gold-light);
          padding: 4rem 3rem;
          text-align: center;
          background: rgba(13, 14, 18, 0.95);
          box-shadow: 0 20px 50px rgba(0,0,0,0.7);
          position: relative;
        }

        .certificate-seal {
          margin-bottom: 1.5rem;
        }

        .cert-title {
          font-size: 1.6rem;
          letter-spacing: 0.15em;
          margin-bottom: 0.4rem;
        }

        .cert-id {
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }

        .cert-divider {
          height: 1px;
          background: linear-gradient(to right, transparent, var(--accent-gold), transparent);
          margin: 2rem 0;
        }

        .cert-details {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          max-width: 450px;
          margin: 0 auto 2.5rem auto;
          background: rgba(255,255,255,0.01);
          border: 1px solid rgba(255,255,255,0.03);
          padding: 1.5rem;
          border-radius: var(--border-radius-sm);
        }

        .cert-detail-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .cert-detail-row strong {
          color: var(--text-primary);
        }

        .cert-valuation-range {
          background: rgba(197, 168, 128, 0.05);
          border: 1px solid rgba(197, 168, 128, 0.2);
          border-radius: var(--border-radius-md);
          padding: 2.5rem;
          margin-bottom: 2.5rem;
        }

        .range-label {
          display: block;
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          color: var(--accent-gold);
          margin-bottom: 0.6rem;
        }

        .range-values {
          display: block;
          font-family: var(--font-serif);
          font-size: 2.6rem;
          font-weight: 700;
          color: var(--accent-gold-bright);
          line-height: 1.1;
          margin-bottom: 0.8rem;
        }

        .range-subtext {
          font-size: 0.75rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.5;
        }

        .cert-actions {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
        }

        @media (max-width: 1024px) {
          .sell-workspace-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 768px) {
          .sell-form-panel {
            padding: 1.5rem;
          }
          .form-grid-2, .form-grid-3 {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .range-values {
            font-size: 1.8rem;
          }
          .cert-actions {
            flex-direction: column;
            gap: 1rem;
          }
          .cert-actions button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default SellProperty;
