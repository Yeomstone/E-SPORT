import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SvgIntroPreloader = ({ onComplete }) => {
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    // SVG 드로잉 및 로고 융합 애니메이션 전체 길이 설정 (약 3.5초)
    const timer = setTimeout(() => {
      setIsFinished(true);
      setTimeout(() => {
        document.body.style.overflow = '';
        onComplete();
      }, 1000);
    }, 3500);

    return () => {
      document.body.style.overflow = '';
      clearTimeout(timer);
    };
  }, [onComplete]);

  // 바람/번개 모양을 추상화한 커스텀 SVG Path
  const svgPath1 = "M 10 90 Q 30 10 50 50 T 90 10";
  const svgPath2 = "M 0 50 Q 20 80 50 50 T 100 50";
  const svgPath3 = "M 10 10 Q 40 90 60 40 T 90 90";

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 2, ease: "easeInOut" }
    }
  };

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div 
          className="fixed inset-0 z-[9999] bg-bg-offwhite flex items-center justify-center pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 1, ease: [0.25, 1, 0.5, 1] } }}
        >
          
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* SVG 모션 아트웍 */}
            <motion.svg 
              viewBox="0 0 100 100" 
              className="absolute inset-0 w-full h-full text-brand-light"
              initial="hidden"
              animate="visible"
            >
              <motion.path d={svgPath1} fill="transparent" stroke="currentColor" strokeWidth="1" strokeLinecap="round" variants={pathVariants} />
              <motion.path d={svgPath2} fill="transparent" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" variants={pathVariants} transition={{ delay: 0.2, duration: 2 }} />
              <motion.path d={svgPath3} fill="transparent" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" variants={pathVariants} transition={{ delay: 0.4, duration: 2 }} />
            </motion.svg>

            {/* 실제 로고로 융합 (Fade in + Scale down) */}
            <motion.img 
              src="/assets/logo-national-esports-para-games.png" 
              alt="대회 로고"
              className="relative z-10 w-48 object-contain drop-shadow-2xl"
              initial={{ opacity: 0, scale: 2, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ delay: 1.8, duration: 1.2, ease: "easeOut" }}
            />
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SvgIntroPreloader;
