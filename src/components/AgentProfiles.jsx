import React, { useState } from 'react';
import { Award, Mail, Phone, Calendar, Star, Clock, Globe, ShieldAlert, Check } from 'lucide-react';
import { agentsData } from '../data/properties';

const AgentProfiles = () => {
  const [selectedAgentId, setSelectedAgentId] = useState(null);
  const [bookingDay, setBookingDay] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = ['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingDay || !bookingTime || !bookingName || !bookingEmail) return;

    setBookingConfirmed(true);
    setTimeout(() => {
      setBookingConfirmed(false);
      setSelectedAgentId(null);
      setBookingDay('');
      setBookingTime('');
      setBookingName('');
      setBookingEmail('');
    }, 4000);
  };

  return (
    <section className="agents-section section-padding">
      <div className="container">
        <span className="section-subtitle">GLOBAL ADVOCATES</span>
        <h2>Meet Our Elite Brokers</h2>
        <p className="agents-intro">
          Our global syndicate of luxury brokers commands unparalleled access to off-market inventory and exclusive investment funds.
        </p>

        {/* Agents Grid */}
        <div className="grid-3">
          {agentsData.map((agent) => {
            const isBookingOpen = selectedAgentId === agent.id;

            return (
              <div key={agent.id} className="agent-card glass-card">
                {/* Agent Header Photo */}
                <div className="agent-photo-container">
                  <img src={agent.image} alt={agent.name} className="agent-photo" />
                  <div className="agent-grade-badge">
                    <Award size={12} />
                    <span>SYNDICATE ELITE</span>
                  </div>
                </div>

                {/* Agent Meta Details */}
                <div className="agent-details">
                  <span className="agent-role">{agent.role}</span>
                  <h4 className="agent-name">{agent.name}</h4>
                  
                  <div className="agent-rating">
                    <div className="stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} fill={i < Math.floor(agent.rating) ? 'var(--accent-gold)' : 'none'} stroke="var(--accent-gold)" />
                      ))}
                    </div>
                    <span className="rating-num">({agent.rating} score)</span>
                  </div>

                  <p className="agent-specialty-txt"><strong>Focus:</strong> {agent.specialty}</p>

                  {/* Career Metrics */}
                  <div className="agent-metrics">
                    <div className="metric-box">
                      <span className="metric-val">{agent.sales}</span>
                      <span className="metric-lbl">Sales Volume</span>
                    </div>
                    <div className="metric-box">
                      <span className="metric-val">{agent.experience}</span>
                      <span className="metric-lbl">Experience</span>
                    </div>
                    <div className="metric-box">
                      <span className="metric-val">{agent.activeListings}</span>
                      <span className="metric-lbl">Active Estates</span>
                    </div>
                  </div>

                  {/* Languages & Contact */}
                  <div className="agent-footer-meta">
                    <div className="agent-lang">
                      <Globe size={12} className="meta-icon" />
                      <span>{agent.languages.join(', ')}</span>
                    </div>
                    <div className="agent-contact-methods">
                      <a href={`mailto:${agent.email}`} title={agent.email} className="contact-icon"><Mail size={14} /></a>
                      <a href={`tel:${agent.phone}`} title={agent.phone} className="contact-icon"><Phone size={14} /></a>
                    </div>
                  </div>

                  {/* Booking Trigger CTA */}
                  {!isBookingOpen ? (
                    <button 
                      className="btn-gold agent-cta-btn gold-glow-hover"
                      onClick={() => setSelectedAgentId(agent.id)}
                    >
                      <Calendar size={14} />
                      <span>Request Consultation</span>
                    </button>
                  ) : (
                    // Booking Drawer
                    <div className="booking-panel animate-fade-in">
                      {bookingConfirmed ? (
                        <div className="booking-confirm-success">
                          <Check size={20} className="check-success" />
                          <span>Appointment Reserved!</span>
                        </div>
                      ) : (
                        <form onSubmit={handleBookingSubmit} className="agent-booking-form">
                          <h5>Schedule Private Viewing</h5>
                          
                          <div className="booking-form-grid">
                            <select 
                              value={bookingDay}
                              onChange={(e) => setBookingDay(e.target.value)}
                              className="booking-input"
                              required
                            >
                              <option value="">Select Day</option>
                              {days.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>

                            <select 
                              value={bookingTime}
                              onChange={(e) => setBookingTime(e.target.value)}
                              className="booking-input"
                              required
                            >
                              <option value="">Select Time</option>
                              {timeSlots.map(ts => <option key={ts} value={ts}>{ts}</option>)}
                            </select>
                          </div>

                          <input 
                            type="text"
                            placeholder="Your Name"
                            value={bookingName}
                            onChange={(e) => setBookingName(e.target.value)}
                            className="booking-text-input"
                            required
                          />

                          <input 
                            type="email"
                            placeholder="Email Address"
                            value={bookingEmail}
                            onChange={(e) => setBookingEmail(e.target.value)}
                            className="booking-text-input"
                            required
                          />

                          <div className="booking-action-row">
                            <button 
                              type="button" 
                              className="btn-cancel"
                              onClick={() => setSelectedAgentId(null)}
                            >
                              Cancel
                            </button>
                            <button type="submit" className="btn-gold btn-book-confirm">
                              Reserve
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .agents-section {
          background-color: var(--bg-primary);
        }

        .agents-intro {
          max-width: 600px;
          margin: 0 auto 4rem auto;
          color: var(--text-secondary);
          text-align: center;
          font-weight: 300;
        }

        .agent-card {
          border-radius: var(--border-radius-md);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .agent-photo-container {
          position: relative;
          height: 320px;
          overflow: hidden;
          background: #07080A;
        }

        .agent-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .agent-card:hover .agent-photo {
          transform: scale(1.05);
        }

        .agent-grade-badge {
          position: absolute;
          top: 15px;
          left: 15px;
          background: linear-gradient(135deg, var(--accent-gold) 0%, #8c6f49 100%);
          color: #07080A;
          font-family: var(--font-serif);
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          padding: 0.4rem 0.8rem;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .agent-details {
          padding: 1.8rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .agent-role {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--accent-gold-bright);
          text-transform: uppercase;
          margin-bottom: 0.2rem;
        }

        .agent-name {
          font-size: 1.4rem;
          letter-spacing: 0.02em;
          margin-bottom: 0.4rem;
        }

        .agent-name::after {
          display: none;
        }

        .agent-rating {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin-bottom: 1rem;
        }

        .stars {
          display: flex;
          gap: 2px;
        }

        .rating-num {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .agent-specialty-txt {
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.2rem;
          min-height: 36px;
        }

        .agent-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
          background: rgba(255,255,255,0.01);
          border: 1px solid rgba(255,255,255,0.03);
          border-radius: var(--border-radius-sm);
          padding: 0.8rem;
          margin-bottom: 1.2rem;
          text-align: center;
        }

        .metric-box {
          display: flex;
          flex-direction: column;
        }

        .metric-val {
          font-family: var(--font-serif);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .metric-lbl {
          font-size: 0.6rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }

        .agent-footer-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          border-top: 1px solid rgba(255,255,255,0.03);
          padding-top: 0.8rem;
        }

        .agent-lang {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .meta-icon {
          color: var(--accent-gold);
        }

        .agent-contact-methods {
          display: flex;
          gap: 0.8rem;
        }

        .contact-icon {
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .contact-icon:hover {
          color: var(--accent-gold);
        }

        .agent-cta-btn {
          width: 100%;
          height: 40px;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
        }

        /* Booking Drawer UI */
        .booking-panel {
          border: 1px solid rgba(197, 168, 128, 0.2);
          background: rgba(13,14,18,0.5);
          border-radius: var(--border-radius-sm);
          padding: 1rem;
        }

        .agent-booking-form h5 {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--accent-gold-bright);
          margin-bottom: 0.6rem;
        }

        .booking-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .booking-input {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: var(--border-radius-sm);
          color: var(--text-primary);
          padding: 0.4rem;
          font-size: 0.7rem;
          cursor: pointer;
        }

        .booking-text-input {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: var(--border-radius-sm);
          color: var(--text-primary);
          padding: 0.4rem;
          font-size: 0.7rem;
          margin-bottom: 0.5rem;
        }

        .booking-action-row {
          display: flex;
          justify-content: flex-end;
          gap: 0.5rem;
        }

        .btn-cancel {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.7rem;
          text-transform: uppercase;
          cursor: pointer;
          padding: 0 0.5rem;
        }

        .btn-cancel:hover {
          color: #ff5252;
        }

        .btn-book-confirm {
          padding: 0.4rem 1rem !important;
          font-size: 0.65rem !important;
        }

        .booking-confirm-success {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          color: var(--accent-gold-bright);
          font-size: 0.8rem;
          font-weight: 600;
          padding: 1rem 0;
        }

        .check-success {
          color: var(--accent-gold);
        }
      `}</style>
    </section>
  );
};

export default AgentProfiles;
