import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const HeroSection = () => {
  // 마우스 좌표 추적 값
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 부드러운 반응을 위한 스프링 텐션 적용
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // 좌측 텍스트 패럴랙스 (마우스 반대 방향)
  const textX = useTransform(smoothMouseX, [-1, 1], [30, -30]);
  const textY = useTransform(smoothMouseY, [-1, 1], [30, -30]);

  // 우측 Blob 오브제 패럴랙스 (마우스 같은 방향)
  const blobX = useTransform(smoothMouseX, [-1, 1], [-40, 40]);
  const blobY = useTransform(smoothMouseY, [-1, 1], [-40, 40]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // 화면 중앙을 0으로 기준을 잡고 정규화 (-1 ~ 1)
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1;
      const y = (e.clientY / innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section id="hero" className="snap-start relative w-full h-screen flex items-center justify-center bg-bg-offwhite overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* 1. 좌측 초거대 타이포그래피 (패럴랙스 적용) */}
        <motion.div 
          style={{ x: textX, y: textY }}
          className="flex-1 flex flex-col gap-6"
        >
          <div className="inline-block px-4 py-2 bg-brand-light/10 text-brand-dark font-bold rounded-full w-fit text-base tracking-wide border border-brand-light/20">
            제1회 전국 장애인 e스포츠 대회
          </div>
          <h1 className="text-6xl md:text-[5.5rem] font-extrabold text-brand-dark leading-[1.1] tracking-tighter">
            한계를 <br />
            <span className="text-brand-light">초월하는</span><br />
            무대
          </h1>
          <p className="text-xl md:text-2xl text-text-sub leading-relaxed font-medium mt-4 max-w-lg">
            모든 편견을 깨고 오직 실력과 전략으로 증명하십시오. 
            공공의 신뢰 위에 펼쳐지는 거대한 전설.
          </p>
        </motion.div>

        {/* 2. 우측 Blob 오브제 (패럴랙스 & 유기체 애니메이션) */}
        <motion.div 
          style={{ x: blobX, y: blobY }}
          className="flex-1 flex items-center justify-center relative w-full aspect-square max-w-[600px] pointer-events-none"
        >
          {/* 살아 움직이는 Blob 배경 */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark via-brand-light to-blue-300 opacity-20 blob-shape" />
          <div className="absolute inset-4 bg-gradient-to-bl from-sky-400 to-indigo-900 opacity-30 blob-shape" style={{ animationDirection: 'reverse', animationDuration: '10s' }} />
          
          {/* 중앙 로고 이미지 */}
          <img 
            src="/assets/logo-national-esports-para-games.png" 
            alt="대회 공식 심볼"
            className="relative z-10 w-[60%] object-contain drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
