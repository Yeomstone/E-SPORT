import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const HeroIdentity = () => {
  const containerRef = useRef(null);

  const mouseX = useMotionValue(-1000); 
  const mouseY = useMotionValue(-1000);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const { left, top } = containerRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section 
      ref={containerRef}
      id="hero" 
      className="snap-section w-full min-h-screen relative z-10 overflow-hidden cursor-crosshair bg-bg-offwhite"
    >
      
      {/* 
        [BASE LAYER] 
        - 텍스트에 'text-display-tight' 클래스를 적용하여 세련된 대형 웹폰트(Gmarket Sans) 적용
        - 촌스러운 자간 뭉개짐(tracking-tighter) 제거
      */}
      <div className="absolute inset-0 w-full h-full p-8 md:p-16 flex flex-col justify-end pb-32">
        <div className="max-w-6xl">
          <span className="text-brand-light font-bold tracking-[0.3em] uppercase text-sm mb-6 block font-sans">
            National Para E-Sports 2026
          </span>
          <h1 className="text-[11vw] md:text-[7rem] font-bold text-brand-dark leading-[1.1] text-display-tight mix-blend-multiply opacity-95">
            한계를 허무는
          </h1>
          <h1 className="text-[11vw] md:text-[7rem] font-bold text-brand-dark leading-[1.1] text-display-tight mix-blend-multiply opacity-95">
            무한의 무대
          </h1>
          
          <p className="mt-10 text-lg md:text-xl text-brand-dark/70 font-medium max-w-2xl leading-relaxed break-keep font-sans">
            어떤 장식이나 껍데기도 필요 없습니다. 오직 순수한 실력과 열정만으로 부딪히는 디지털 아레나. 
          </p>

          <div className="mt-14 flex gap-12 font-sans">
            <a href="#" className="group relative text-xl font-bold text-brand-dark pb-2 overflow-hidden">
              대회 참가 신청
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-light transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
            </a>
            <a href="#" className="group relative text-xl font-bold text-brand-dark/50 pb-2 overflow-hidden hover:text-brand-dark transition-colors">
              대회 요강 보기
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-dark transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
            </a>
          </div>
        </div>
      </div>

      {/* [SPOTLIGHT MASK LAYER] */}
      <motion.div 
        className="absolute inset-0 w-full h-full pointer-events-none z-20 flex flex-col justify-end pb-32 p-8 md:p-16 bg-brand-dark"
        style={{
          maskImage: useTransform(
            [smoothX, smoothY], 
            ([x, y]) => `radial-gradient(circle 350px at ${x}px ${y}px, black 100%, transparent 100%)`
          ),
          WebkitMaskImage: useTransform(
            [smoothX, smoothY], 
            ([x, y]) => `radial-gradient(circle 350px at ${x}px ${y}px, black 100%, transparent 100%)`
          ),
        }}
      >
        <div className="absolute inset-0 w-full h-full opacity-30 mix-blend-screen">
           <img src="/assets/esport-01.png" className="w-full h-full object-cover grayscale" alt="배경" />
        </div>

        <div className="max-w-6xl relative z-10">
          <span className="text-white font-bold tracking-[0.3em] uppercase text-sm mb-6 block font-sans">
            National Para E-Sports 2026
          </span>
          
          <h1 className="text-[11vw] md:text-[7rem] font-bold text-white leading-[1.1] text-display-tight drop-shadow-lg">
            한계를 허무는
          </h1>
          <h1 className="text-[11vw] md:text-[7rem] font-bold text-brand-light leading-[1.1] text-display-tight drop-shadow-lg">
            무한의 무대
          </h1>
          
          <p className="mt-10 text-lg md:text-xl text-white/90 font-medium max-w-2xl leading-relaxed break-keep drop-shadow-md font-sans">
            어떤 장식이나 껍데기도 필요 없습니다. 오직 순수한 실력과 열정만으로 부딪히는 디지털 아레나. 
          </p>

          <div className="mt-14 flex gap-12 font-sans">
            <a href="#" className="group relative text-xl font-bold text-brand-light pb-2 overflow-hidden drop-shadow-md">
              대회 참가 신청
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white" />
            </a>
            <a href="#" className="group relative text-xl font-bold text-white pb-2 overflow-hidden drop-shadow-md">
              대회 요강 보기
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-light" />
            </a>
          </div>
        </div>
      </motion.div>

    </section>
  );
};

export default HeroIdentity;
