import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BarrierFreeToolbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAPlus, setIsAPlus] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isAPlus) root.classList.add('a-plus');
    else root.classList.remove('a-plus');

    if (isHighContrast) root.classList.add('high-contrast');
    else root.classList.remove('high-contrast');
  }, [isAPlus, isHighContrast]);

  return (
    <div className="fixed right-6 bottom-6 z-[100] flex flex-col items-end gap-3">
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="flex flex-col gap-2 bg-white p-3 rounded-2xl soft-shadow border border-gray-100"
          >
            <button
              onClick={() => setIsAPlus(!isAPlus)}
              className={`px-4 py-2 rounded-xl font-bold transition-colors ${isAPlus ? 'bg-brand-light text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              가A+ 확대
            </button>
            <button
              onClick={() => setIsHighContrast(!isHighContrast)}
              className={`px-4 py-2 rounded-xl font-bold transition-colors ${isHighContrast ? 'bg-brand-dark text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              고대비 반전
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-brand-dark text-white rounded-full soft-shadow flex items-center justify-center focus:outline-none"
        aria-label="접근성 도구 메뉴 열기"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
        </svg>
      </motion.button>
    </div>
  );
};

export default BarrierFreeToolbar;
