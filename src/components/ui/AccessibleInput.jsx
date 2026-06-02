import React, { useId } from 'react';

const AccessibleInput = ({ label, type = 'text', required = false, id, placeholder, ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="flex flex-col mb-8">
      <label 
        htmlFor={inputId} 
        className="mb-3 text-xl font-bold text-offwhite"
      >
        {label} {required && <span className="text-crimson" aria-label="필수 입력 항목">*</span>}
      </label>
      <input
        id={inputId}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-darkGray border-2 border-white/20 text-offwhite text-lg px-6 py-5 rounded-lg focus:outline-none focus:ring-4 focus:ring-crimson focus:border-crimson transition-all duration-200 placeholder:text-white/40"
        aria-required={required}
        {...props}
      />
    </div>
  );
};

export default AccessibleInput;
