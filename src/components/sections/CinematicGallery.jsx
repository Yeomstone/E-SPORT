import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CinematicGallery = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // 패럴랙스 속도 설정: 각각 다른 속도와 방향(상하)으로 중첩되어 밀려오는 시네마틱 뷰
  const y1 = useTransform(scrollYProgress, [0, 1], ["20%", "-30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-10%", "40%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["30%", "-10%"]);

  return (
    <section ref={containerRef} className="w-full bg-white py-32 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-5xl md:text-6xl text-display-tight font-extrabold text-brand-dark mb-4 uppercase">
          Moments of Glory
        </h2>
        <p className="text-xl text-text-sub">
          비정형 마스킹과 시네마틱 패럴랙스로 연출된 생생한 아트 갤러리
        </p>
      </div>

      <div className="w-full max-w-[1400px] mx-auto min-h-[800px] relative flex justify-center items-center">
        
        {/* Layer 1 (Back, Slow) */}
        <motion.div style={{ y: y1 }} className="absolute left-[5%] top-[10%] w-[35%] md:w-[25%] aspect-square shape-organic-1 overflow-hidden pure-shadow z-10 opacity-90">
          <img src="/assets/esport-01.png" alt="갤러리 1" className="w-full h-full object-cover transform scale-110" />
        </motion.div>

        {/* Layer 2 (Front, Fast, Right) */}
        <motion.div style={{ y: y2 }} className="absolute right-[5%] top-[20%] w-[40%] md:w-[30%] aspect-video shape-organic-2 overflow-hidden pure-shadow z-30">
          <img src="/assets/esport-02.png" alt="갤러리 2" className="w-full h-full object-cover transform scale-110" />
        </motion.div>

        {/* Layer 3 (Middle, Reverse) */}
        <motion.div style={{ y: y3 }} className="absolute left-[35%] bottom-[10%] w-[30%] md:w-[25%] aspect-[3/4] shape-organic-3 overflow-hidden pure-shadow z-20">
          <img src="/assets/esports_registration.png" alt="갤러리 3" className="w-full h-full object-cover transform scale-110" />
        </motion.div>

        {/* Background Accent Element */}
        <div className="absolute top-[30%] left-[20%] w-[40%] h-[40%] bg-brand-light/5 rounded-full blur-[100px] pointer-events-none z-0" />
      </div>
    </section>
  );
};

export default CinematicGallery;
