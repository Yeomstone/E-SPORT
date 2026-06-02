import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ExplosiveSvgIntro = ({ onComplete }) => {
  const [stage, setStage] = useState('drawing');

  useEffect(() => {
    // 로고 폭발 단계를 삭제하고 선 드로잉이 끝나면(3초) 바로 메인으로 넘어감
    const finishTimer = setTimeout(() => {
      setStage('finished');
      onComplete();
    }, 3000);

    return () => clearTimeout(finishTimer);
  }, [onComplete]);

  // 화면을 꽉 채우는 거대하고 역동적인 바람 패스 (비율 없이 전체 영역 사용)
  const paths = [
    { d: "M -10 50 Q 25 -20 50 50 T 110 50", stroke: "#0EA5E9", width: "3" },
    { d: "M 0 100 Q 40 10 60 80 T 100 0", stroke: "#1E3A8A", width: "6" },
    { d: "M 10 -10 Q 50 110 80 -10 T 110 100", stroke: "#FFFFFF", width: "2" },
    { d: "M -20 -20 C 30 120 70 -20 120 120", stroke: "#0EA5E9", width: "8" },
    { d: "M -10 120 C 30 -20 70 120 120 -20", stroke: "#1E3A8A", width: "4" },
    { d: "M 0 40 Q 50 60 100 30", stroke: "#FFFFFF", width: "1" },
  ];

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i) => ({ 
      pathLength: 1, 
      opacity: [0, 1, 1],
      transition: { duration: 2.5, ease: "easeInOut", delay: i * 0.15 }
    })
  };

  return (
    <AnimatePresence>
      {stage !== 'finished' && (
        <motion.div 
          className="fixed inset-0 z-[9999] bg-bg-offwhite flex items-center justify-center pointer-events-none overflow-hidden"
          exit={{ opacity: 0, filter: "blur(20px)", transition: { duration: 0.8 } }}
        >
          {/* 중앙 제약을 풀고 화면 100%를 꽉 채우는 SVG 캔버스 */}
          <div className="absolute inset-0 w-full h-full">
            <motion.svg 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none" // 화면 비율 상관없이 꽉 차게 찢음
              className="w-full h-full drop-shadow-2xl opacity-80"
              initial="hidden"
              animate="visible"
            >
              {paths.map((p, i) => (
                <motion.path 
                  key={i}
                  custom={i}
                  d={p.d} 
                  fill="transparent" 
                  stroke={p.stroke} 
                  strokeWidth={p.width} 
                  strokeLinecap="round" 
                  variants={pathVariants} 
                />
              ))}
            </motion.svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ExplosiveSvgIntro;
