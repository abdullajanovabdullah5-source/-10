import React, { useState, useEffect } from 'react';
import { DollarSign, Percent, Calendar, Sparkles } from 'lucide-react';

const MortgageCalculator = () => {
  const [homePrice, setHomePrice] = useState(15000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(5.5);
  const [loanTerm, setLoanTerm] = useState(30);

  // Calculated States
  const [downPaymentAmount, setDownPaymentAmount] = useState(0);
  const [loanAmount, setLoanAmount] = useState(0);
  const [monthlyPrincipalInterest, setMonthlyPrincipalInterest] = useState(0);
  const [monthlyTax, setMonthlyTax] = useState(0);
  const [monthlyInsurance, setMonthlyInsurance] = useState(0);
  const [monthlyHOA, setMonthlyHOA] = useState(1800); // flat luxury rate
  const [totalMonthlyPayment, setTotalMonthlyPayment] = useState(0);

  useEffect(() => {
    const downPayment = (homePrice * downPaymentPercent) / 100;
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    let pAndI = 0;
    if (monthlyRate === 0) {
      pAndI = principal / numberOfPayments;
    } else {
      pAndI = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
              (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    const tax = (homePrice * 0.008) / 12; // 0.8% annual tax
    const insurance = (homePrice * 0.0015) / 12; // 0.15% annual premium

    setDownPaymentAmount(downPayment);
    setLoanAmount(principal);
    setMonthlyPrincipalInterest(pAndI);
    setMonthlyTax(tax);
    setMonthlyInsurance(insurance);
    setTotalMonthlyPayment(pAndI + tax + insurance + monthlyHOA);
  }, [homePrice, downPaymentPercent, interestRate, loanTerm]);

  // Generate SVG Pie Chart Segment details
  const getPieData = () => {
    const data = [
      { label: 'Principal & Interest', value: monthlyPrincipalInterest, color: '#C5A880' },
      { label: 'Property Tax', value: monthlyTax, color: '#4E5A73' },
      { label: 'Home Insurance', value: monthlyInsurance, color: '#8893A8' },
      { label: 'Luxury HOA dues', value: monthlyHOA, color: '#1E2530' }
    ];

    const total = data.reduce((acc, curr) => acc + curr.value, 0);
    let accumulatedAngle = 0;

    return data.map(item => {
      const percentage = (item.value / total) * 100;
      const angle = (item.value / total) * 360;
      const dashArray = `${(percentage * 251.2) / 100} 251.2`;
      const dashOffset = `${251.2 - (accumulatedAngle * 251.2) / 360}`;
      accumulatedAngle += angle;
      return { ...item, percentage, dashArray, dashOffset };
    });
  };

  const pieSegments = getPieData();

  return (
    <section className="calculator-section section-padding">
      <div className="container">
        <span className="section-subtitle">FINANCIAL MODELING</span>
        <h2>Mortgage & Investment Calculator</h2>
        <p className="calculator-intro">
          Analyze purchase structures, customize leverage options, and generate amortization metrics for your prospective estate.
        </p>

        <div className="calculator-grid">
          {/* Left Column: Sliders */}
          <div className="calculator-sliders-panel glass-panel">
            <h3 className="panel-title">Purchase Configuration</h3>

            {/* Slider 1: Home Price */}
            <div className="slider-container">
              <div className="slider-header-meta">
                <span className="slider-label">Home Price</span>
                <span className="slider-value-display">${homePrice.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="1000000" 
                max="50000000" 
                step="250000"
                value={homePrice} 
                onChange={(e) => setHomePrice(parseInt(e.target.value))}
                className="calc-range"
              />
              <div className="slider-limits">
                <span>$1.0M</span>
                <span>$50.0M</span>
              </div>
            </div>

            {/* Slider 2: Down Payment */}
            <div className="slider-container">
              <div className="slider-header-meta">
                <span className="slider-label">Down Payment ({downPaymentPercent}%)</span>
                <span className="slider-value-display">${downPaymentAmount.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="80" 
                step="5"
                value={downPaymentPercent} 
                onChange={(e) => setDownPaymentPercent(parseInt(e.target.value))}
                className="calc-range"
              />
              <div className="slider-limits">
                <span>5%</span>
                <span>80%</span>
              </div>
            </div>

            {/* Slider 3: Interest Rate */}
            <div className="slider-container">
              <div className="slider-header-meta">
                <span className="slider-label">Annual Interest Rate</span>
                <span className="slider-value-display">{interestRate}%</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="12" 
                step="0.1"
                value={interestRate} 
                onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                className="calc-range"
              />
              <div className="slider-limits">
                <span>1.0%</span>
                <span>12.0%</span>
              </div>
            </div>

            {/* Slider 4: Loan Term */}
            <div className="slider-container">
              <span className="slider-label mb-2 block">Amortization Period</span>
              <div className="term-selector-grid">
                {[10, 15, 20, 30].map(term => (
                  <button
                    key={term}
                    className={`term-btn ${loanTerm === term ? 'active' : ''}`}
                    onClick={() => setLoanTerm(term)}
                  >
                    {term} Years
                  </button>
                ))}
              </div>
            </div>

            {/* Leverage Stats */}
            <div className="calculator-stats">
              <div className="stat-row">
                <span>Financed Amount</span>
                <span className="stat-val">${loanAmount.toLocaleString()}</span>
              </div>
              <div className="stat-row">
                <span>Equity Input</span>
                <span className="stat-val">${downPaymentAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Breakdown & Output */}
          <div className="calculator-results-panel glass-panel">
            <h3 className="panel-title text-center">Monthly Commitment</h3>
            
            <div className="monthly-payment-callout">
              <span className="callout-label">Estimated Monthly Payment</span>
              <span className="callout-value">${Math.round(totalMonthlyPayment).toLocaleString()}</span>
              <span className="callout-subtext">Principal, Interest, Taxes, Insurance & HOA</span>
            </div>

            {/* Donut Chart Container */}
            <div className="donut-chart-container">
              <svg viewBox="0 0 100 100" width="160" height="160" className="donut-svg">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="10" />
                {pieSegments.map((segment, index) => (
                  <circle
                    key={index}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="10"
                    strokeDasharray={segment.dashArray}
                    strokeDashoffset={segment.dashOffset}
                    transform="rotate(-90 50 50)"
                    style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
                  />
                ))}
                {/* Center Hole Text */}
                <circle cx="50" cy="50" r="30" fill="var(--bg-secondary)" />
              </svg>

              {/* Legends */}
              <div className="chart-legend-grid">
                {pieSegments.map((segment, index) => (
                  <div key={index} className="legend-item">
                    <span className="legend-dot" style={{ backgroundColor: segment.color }}></span>
                    <div className="legend-meta">
                      <span className="legend-label">{segment.label}</span>
                      <span className="legend-value">
                        ${Math.round(segment.value).toLocaleString()}/mo ({segment.percentage.toFixed(0)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="luxury-assurance">
              <Sparkles size={16} className="assurance-icon" />
              <span>Includes specialized estate HOA fees, standard private beach grooming, and 24/7 security.</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .calculator-section {
          background-color: var(--bg-primary);
        }

        .calculator-intro {
          max-width: 600px;
          margin: 0 auto 4rem auto;
          color: var(--text-secondary);
          text-align: center;
          font-weight: 300;
        }

        .calculator-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 3rem;
        }

        .calculator-sliders-panel, .calculator-results-panel {
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(197, 168, 128, 0.15);
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
        }

        .panel-title {
          font-size: 1.2rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }

        .slider-container {
          margin-bottom: 2.2rem;
        }

        .slider-header-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.6rem;
        }

        .slider-label {
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }

        .slider-value-display {
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--accent-gold-bright);
        }

        .calc-range {
          margin: 0.5rem 0;
        }

        .slider-limits {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .term-selector-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.6rem;
        }

        .term-btn {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-secondary);
          padding: 0.8rem 0;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 500;
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .term-btn:hover {
          border-color: rgba(197, 168, 128, 0.4);
          color: var(--text-primary);
        }

        .term-btn.active {
          background: var(--accent-gold-light);
          border-color: var(--accent-gold);
          color: var(--accent-gold-bright);
          box-shadow: 0 4px 12px rgba(197, 168, 128, 0.1);
        }

        .calculator-stats {
          margin-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .stat-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .stat-val {
          font-weight: 600;
          color: var(--text-primary);
        }

        /* Results Panel */
        .monthly-payment-callout {
          background: rgba(197, 168, 128, 0.04);
          border: 1px solid rgba(197, 168, 128, 0.15);
          border-radius: var(--border-radius-md);
          padding: 2rem;
          text-align: center;
          margin-bottom: 2rem;
        }

        .callout-label {
          display: block;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--text-secondary);
          margin-bottom: 0.4rem;
        }

        .callout-value {
          display: block;
          font-family: var(--font-serif);
          font-size: 2.8rem;
          font-weight: 700;
          color: var(--accent-gold-bright);
          line-height: 1.1;
          margin-bottom: 0.4rem;
        }

        .callout-subtext {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .donut-chart-container {
          display: flex;
          align-items: center;
          gap: 2rem;
          margin-bottom: 2rem;
          justify-content: center;
        }

        .donut-svg {
          flex-shrink: 0;
        }

        .chart-legend-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          flex-grow: 1;
        }

        .legend-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--border-radius-full);
          margin-top: 0.3rem;
          flex-shrink: 0;
        }

        .legend-meta {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .legend-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .legend-value {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .luxury-assurance {
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 1.5rem;
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .assurance-icon {
          color: var(--accent-gold);
          flex-shrink: 0;
          margin-top: 0.1rem;
        }

        @media (max-width: 1024px) {
          .calculator-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 768px) {
          .donut-chart-container {
            flex-direction: column;
            gap: 1.5rem;
          }
          .calculator-sliders-panel, .calculator-results-panel {
            padding: 1.5rem;
          }
          .callout-value {
            font-size: 2.2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default MortgageCalculator;
