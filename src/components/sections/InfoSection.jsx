import React from 'react';
import { motion } from 'framer-motion';

const InfoSection = ({ isActive }) => {
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.2 } 
    }
  };

  return (
    <div className="w-full h-full flex items-center bg-darkGray relative overflow-hidden">
      <div className="flex w-full max-w-7xl mx-auto px-10 md:px-24 flex-col md:flex-row items-center gap-16">
        
        {/* 이미지 영역 */}
        <div className="w-full md:w-1/2 h-[40vh] md:h-[60vh] rounded-3xl overflow-hidden relative border border-white/10 shadow-2xl">
          {isActive && (
            <motion.img
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              src="/assets/adaptive_controllers.png" 
              alt="특수 제작된 어댑티브 컨트롤러를 사용하는 장애인 e스포츠 선수의 손" 
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* 텍스트 영역 */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          {isActive && (
            <motion.div initial="hidden" animate="visible" className="flex flex-col gap-8">
              <motion.h2 variants={textVariants} className="text-4xl md:text-6xl font-bold text-offwhite leading-snug">
                접근성을 고려한 <br />
                <span className="text-crimson">최고의 경기 환경</span>
              </motion.h2>
              
              <motion.p variants={textVariants} className="text-2xl text-white/70 leading-relaxed font-light">
                선수들의 특성에 맞춘 다양한 어댑티브(Adaptive) 컨트롤러와 화면 읽기 도구, 색약 모드 등 완벽한 접근성 옵션을 지원합니다.
              </motion.p>
              
              <motion.p variants={textVariants} className="text-2xl text-white/70 leading-relaxed font-light">
                장애가 장벽이 되지 않도록, 오로지 경기와 전략에만 집중할 수 있는 완벽한 무대를 제공합니다.
              </motion.p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
