import React from 'react';
import { motion } from 'framer-motion';

const WaveButton = ({ children, onClick, type = 'button', className = '', ariaLabel }) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", mass: 0.5, damping: 15, stiffness: 100 }}
      className={`relative overflow-hidden w-full px-8 py-5 rounded-2xl bg-wave-gradient text-white text-2xl font-bold tracking-wide shadow-lg shadow-brand-light/20 focus:outline-none focus:ring-4 focus:ring-brand-dark transition-shadow duration-200 ${className}`}
      aria-label={ariaLabel}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Light Inner Glow */}
      <div className="absolute inset-0 rounded-2xl border border-white/20 pointer-events-none" />
    </motion.button>
  );
};

export default WaveButton;
