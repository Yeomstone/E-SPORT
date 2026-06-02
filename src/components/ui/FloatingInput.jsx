import React from 'react';

const FloatingInput = ({ type = 'text', id, label, required = false, ...props }) => {
  return (
    <div className="relative w-full mb-8">
      <input
        type={type}
        id={id}
        required={required}
        placeholder=" "
        className="peer w-full bg-transparent border-b border-white/20 px-2 py-3 text-offwhite focus:outline-none transition-colors duration-300 z-10 relative"
        {...props}
      />
      <label
        htmlFor={id}
        className="absolute left-2 top-3 text-white/50 cursor-text transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-electricBlue peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/50 z-0"
      >
        {label} {required && <span className="text-electricBlue">*</span>}
      </label>
      
      {/* Animated Bottom Line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-electricBlue scale-x-0 peer-focus:scale-x-100 transition-transform duration-500 origin-left z-20" />
    </div>
  );
};

export default FloatingInput;
