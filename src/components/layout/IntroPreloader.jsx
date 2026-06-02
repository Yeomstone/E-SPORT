import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroPreloader = ({ onComplete }) => {
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // 스크롤 락
    document.body.style.overflow = 'hidden';

    // 1.5초 뒤 바람 쓸림 (Wind Sweep) 모션 트리거
    const timer = setTimeout(() => {
      setIsFinished(true);
      // 바람이 다 지나간 후 (약 1.2초 후) 언마운트 및 콜백
      setTimeout(() => {
        document.body.style.overflow = '';
        onComplete();
      }, 1200);
    }, 1500);

    return () => {
      document.body.style.overflow = '';
      clearTimeout(timer);
    };
  }, [onComplete]);

  // 바람 줄기 (Wind Sweep Line) 애니메이션 설정 (우측 상단 -> 좌측 하단 대각선 엑시트)
  // skewX를 주어 날카로운 바람의 형태를 만듭니다.
  const windSweepVariants = {
    initial: { x: "0%", skewX: "-20deg", scaleX: 1.5 },
    exit: (custom) => ({
      x: "-200%",
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1], // 끝부분에서 미끄러지듯 감속
        delay: custom * 0.1 // 시차를 둔 다중 레이어 엑시트
      }
    })
  };

  return (
    <AnimatePresence>
      {!isFinished && (
        <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden bg-bg-offwhite flex items-center justify-center">
          
          {/* 뒤편의 잔잔한 오로라 스팀 효과 (블러) */}
          <motion.div 
            className="absolute inset-0 aurora-bg opacity-20 blur-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          />

          {/* 중앙 스포츠 오프닝 스타일 슬로건 */}
          <motion.div 
            className="relative z-20 flex flex-col items-center justify-center text-center"
            initial={{ scale: 0.5, opacity: 0, rotateZ: -5 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              rotateZ: 0,
              // 미세하게 좌우로 흔들리는 텐션
              x: [0, -5, 5, -2, 2, 0],
            }}
            transition={{ 
              type: "spring", 
              damping: 20, 
              stiffness: 120, // 묵직하면서도 날렵한 탄성
              x: { duration: 1.5, ease: "easeInOut" }
            }}
            exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.4 } }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-brand-dark tracking-tighter leading-tight drop-shadow-2xl">
              2026 경기도 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark to-brand-light">장애인 e스포츠 대회</span>
            </h1>
          </motion.div>

          {/* 
            바람 쓸림 (Wind Sweep Lines) 
            - 화면을 가득 채우는 거대한 대각선 레이어들 
            - 종료 시 차례대로 좌측 하단으로 빠져나감
          */}
          <motion.div 
            className="absolute inset-[-50%] bg-brand-dark z-30 transform origin-left"
            variants={windSweepVariants}
            initial="initial"
            exit="exit"
            custom={0}
          />
          <motion.div 
            className="absolute inset-[-50%] bg-brand-light z-40 transform origin-left"
            variants={windSweepVariants}
            initial="initial"
            exit="exit"
            custom={1}
          />
          <motion.div 
            className="absolute inset-[-50%] bg-white z-50 transform origin-left"
            variants={windSweepVariants}
            initial="initial"
            exit="exit"
            custom={2}
          />
        </div>
      )}
    </AnimatePresence>
  );
};

export default IntroPreloader;
