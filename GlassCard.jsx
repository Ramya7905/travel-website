import React from 'react';
import './GlassCard.css';

function GlassCard({ children, className = '' }) {
  return (
    <div className={`glass-card ${className}`}>
      <div className="glass-content">
        {children}
      </div>
    </div>
  );
}

export default GlassCard;