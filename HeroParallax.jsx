import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './HeroParallax.css';

function HeroParallax() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div ref={containerRef} className="hero-parallax">
      {/* Floating Elements */}
      <motion.div 
        className="floating-element element-1"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#667eea" d="M47.5,-73.2C62.1,-65.8,75.1,-52.8,81.2,-37.1C87.3,-21.4,86.5,-2.9,80.9,13.7C75.3,30.3,64.9,45,51.4,55.8C37.9,66.6,21.3,73.5,3.4,75.1C-14.4,76.7,-33.6,73,-48.7,63.2C-63.8,53.4,-74.7,37.4,-80.1,19.3C-85.5,1.2,-85.4,-19,-77.2,-35.5C-69,-51.9,-52.8,-64.5,-36.1,-71.4C-19.4,-78.3,-2.2,-79.5,13.1,-75.4C28.4,-71.3,42.8,-61.9,47.5,-73.2Z" transform="translate(100 100)" />
        </svg>
      </motion.div>

      <motion.div 
        className="floating-element element-2"
        animate={{
          y: [0, 40, 0],
          rotate: [0, -15, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#764ba2" d="M45.2,-72.8C58.7,-65.4,70.2,-53.2,77.3,-38.5C84.4,-23.8,87.1,-6.6,83.7,9.3C80.3,25.2,70.8,39.8,58.4,51.1C46,62.4,30.8,70.4,14.1,74.3C-2.5,78.2,-20.5,78,-35.7,71.2C-50.9,64.4,-63.4,51,-71.3,35.2C-79.2,19.4,-82.5,1.3,-78.5,-15.2C-74.5,-31.7,-63.2,-46.5,-49.3,-56.3C-35.4,-66.1,-19,-70.9,-1.8,-70C15.4,-69.1,31.7,-62.5,45.2,-72.8Z" transform="translate(100 100)" />
        </svg>
      </motion.div>

      <motion.div 
        className="floating-element element-3"
        animate={{
          y: [0, -20, 0],
          x: [0, 20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#f9a8d4" d="M43.1,-73.2C55.6,-66.1,65.6,-54.2,72.7,-40.4C79.8,-26.6,84,-10.9,82.2,4.2C80.4,19.3,72.6,33.8,62.1,46.2C51.6,58.6,38.4,68.9,23.1,74.4C7.8,79.9,-9.6,80.6,-25.9,75.7C-42.2,70.8,-57.3,60.2,-67.5,46.3C-77.7,32.4,-83,15.2,-82.2,-1.8C-81.4,-18.8,-74.5,-35.6,-63.5,-48.9C-52.5,-62.2,-37.4,-72,-21.2,-77.3C-5,-82.6,12.3,-83.4,30.6,-80.2C48.9,-77,68.2,-69.8,43.1,-73.2Z" transform="translate(100 100)" />
        </svg>
      </motion.div>

      <motion.div 
        className="hero-content"
        style={{ y, opacity, scale }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="gradient-text">Discover</span>
          <br />
          <span className="luxury-text">The World's Hidden Gems</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Experience luxury travel like never before with our exclusive packages
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <button className="btn-luxury">Start Your Journey</button>
          <button className="btn-gold">Explore Packages</button>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default HeroParallax;