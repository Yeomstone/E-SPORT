import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingHeader from '../components/layout/FloatingHeader';
import HeroIdentity from '../components/sections/HeroIdentity';
import MultiLayerGallery from '../components/sections/MultiLayerGallery';
import ExpandableGrid from '../components/sections/ExpandableGrid';
import PortalFooter from '../components/layout/PortalFooter';
import BarrierFreeToolbar from '../components/layout/BarrierFreeToolbar';
import ExplosiveSvgIntro from '../components/layout/ExplosiveSvgIntro';

const HomePage = () => {
  // 웹브라우저 세션 스토리지에 기록이 없으면 인트로를 틀고, 있으면 건너뜁니다.
  const [isIntroActive, setIsIntroActive] = useState(() => {
    return !sessionStorage.getItem('introPlayed');
  });
  
  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef(null);

  const handleIntroComplete = () => {
    sessionStorage.setItem('introPlayed', 'true');
    setIsIntroActive(false);
  };

  useEffect(() => {
    if (isIntroActive || !containerRef.current) return;

    const sections = containerRef.current.querySelectorAll('.snap-section');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Array.from(sections).indexOf(entry.target);
          if (index < 3) setActiveSection(index);
        }
      });
    }, { threshold: 0.5 });

    sections.forEach(sec => observer.observe(sec));
    return () => observer.disconnect();
  }, [isIntroActive]);

  return (
    <div className="h-screen w-full bg-bg-offwhite flex flex-col font-sans relative overflow-hidden">
      {isIntroActive && <ExplosiveSvgIntro onComplete={handleIntroComplete} />}

      <AnimatePresence>
        {!isIntroActive && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full relative"
          >
            <FloatingHeader />
            <BarrierFreeToolbar />

            <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 hidden lg:flex">
              {[0, 1, 2].map((idx) => (
                <div 
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all duration-500 pure-shadow ${activeSection === idx ? 'bg-brand-dark scale-125' : 'bg-gray-300 scale-100 hover:bg-gray-400'}`}
                />
              ))}
            </div>

            <div ref={containerRef} className="snap-container w-full h-full">
              <HeroIdentity />
              <MultiLayerGallery />
              <div className="snap-section w-full h-screen">
                <ExpandableGrid />
              </div>
              <div className="snap-section w-full" style={{ scrollSnapAlign: 'end' }}>
                <PortalFooter />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HomePage;
