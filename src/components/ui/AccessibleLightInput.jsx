import React, { useId } from 'react';

const AccessibleLightInput = ({ label, type = 'text', required = false, id, placeholder, ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="flex flex-col mb-6">
      <label 
        htmlFor={inputId} 
        className="mb-3 text-xl font-bold text-brand-dark"
      >
        {label} {required && <span className="text-brand-light ml-1" aria-label="필수 입력 항목">*</span>}
      </label>
      <input
        id={inputId}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-white border border-gray-300 text-text-main text-lg px-6 py-5 rounded-xl shadow-sm focus:outline-none focus:ring-4 focus:ring-brand-light/30 focus:border-brand-light hover:border-gray-400 transition-all duration-300 placeholder:text-gray-400 focus:scale-[1.01]"
        aria-required={required}
        {...props}
      />
    </div>
  );
};

export default AccessibleLightInput;
