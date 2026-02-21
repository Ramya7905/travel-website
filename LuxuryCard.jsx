import React from 'react';
import { motion } from 'framer-motion';
import './LuxuryCard.css';

function LuxuryCard({ image, title, price, rating, duration, features }) {
  return (
    <motion.div 
      className="luxury-card"
      whileHover={{ 
        y: -15,
        scale: 1.02,
        boxShadow: '0 30px 60px rgba(0,0,0,0.3)'
      }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="card-media">
        <img src={image} alt={title} />
        <div className="card-overlay">
          <div className="card-badge">
            <span className="badge-icon">⭐</span>
            <span>{rating}</span>
          </div>
          <div className="card-actions">
            <button className="action-btn">❤️</button>
            <button className="action-btn">🔍</button>
            <button className="action-btn">📋</button>
          </div>
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        
        <div className="card-features">
          {features.map((feature, index) => (
            <span key={index} className="feature">
              {feature.icon} {feature.text}
            </span>
          ))}
        </div>

        <div className="card-details">
          <div className="detail-item">
            <span className="detail-icon">⏱️</span>
            <span>{duration}</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">💰</span>
            <span className="price">₹{price}</span>
          </div>
        </div>

        <div className="card-footer">
          <button className="btn-luxury-small">Book Now</button>
          <button className="btn-outline">Details</button>
        </div>
      </div>

      {/* Shine Effect */}
      <div className="card-shine"></div>
    </motion.div>
  );
}

export default LuxuryCard;