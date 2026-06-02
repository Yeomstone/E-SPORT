import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const GlowButton = ({ children, onClick, type = 'button', className = '' }) => {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Set CSS variables for the mouse position
    buttonRef.current.style.setProperty('--x', `${x}px`);
    buttonRef.current.style.setProperty('--y', `${y}px`);
  };

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", mass: 0.5, damping: 12, stiffness: 100 }}
      className={`relative overflow-hidden px-8 py-4 rounded-xl bg-darkGray text-offwhite font-bold tracking-wider transition-colors duration-300 border border-white/10 group ${className}`}
    >
      {/* Moving Glow Background */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle 80px at var(--x, 50%) var(--y, 50%), rgba(0, 229, 255, 0.4), transparent 100%)'
        }}
      />
      {/* Inner Border Glow */}
      <div 
        className="pointer-events-none absolute inset-[1px] rounded-xl bg-darkGray/90"
      />
      
      {/* Content */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default GlowButton;
