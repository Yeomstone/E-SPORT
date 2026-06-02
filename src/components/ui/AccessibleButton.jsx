import React from 'react';
import { motion } from 'framer-motion';

const AccessibleButton = ({ children, onClick, type = 'button', className = '', ariaLabel }) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", mass: 0.5, damping: 12, stiffness: 100 }}
      className={`relative overflow-hidden w-full px-8 py-5 rounded-xl bg-crimson text-white text-xl font-bold tracking-wide focus:outline-none focus:ring-4 focus:ring-white/50 transition-shadow duration-200 ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
};

export default AccessibleButton;
