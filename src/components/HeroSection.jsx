import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  // 텍스트를 글자 단위로 분리하는 헬퍼 함수
  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <motion.span
        key={index}
        variants={letterVariants}
        className="inline-block"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    ));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const letterVariants = {
    hidden: { y: 50, rotate: 10, opacity: 0 },
    visible: {
      y: 0,
      rotate: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        mass: 0.5,
        damping: 12,
        stiffness: 100
      }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        delay: 1.2,
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-dark">
      {/* 배경 블러 효과 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electricBlue/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center z-10"
      >
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
          <div className="overflow-hidden pb-4">
            {splitText("한계 없는 도전을")}
          </div>
          <div className="overflow-hidden text-electricBlue pb-4">
            {splitText("시작하라")}
          </div>
        </h1>
        
        <motion.p
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
          className="text-xl md:text-2xl text-white/60 font-light tracking-wide"
        >
          제1회 전국 장애인 e스포츠 대회
        </motion.p>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="text-xs uppercase tracking-[0.3em] mb-2">Scroll</span>
        <div className="w-[1px] h-[40px] bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
