import React from 'react';
import { motion } from 'framer-motion';
import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <motion.div 
        className="loader"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
      >
        Loading amazing destinations...
      </motion.p>
    </div>
  );
}

export default LoadingSpinner;