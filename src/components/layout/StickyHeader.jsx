import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TABS = [
  { id: 'hero', label: '대회 소개' },
  { id: 'gallery', label: '홍보 갤러리' },
  { id: 'apply', label: '참가 신청' }
];

const StickyHeader = ({ scrollContainerRef }) => {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container) return;

    const handleScroll = () => {
      // 50px 이상 스크롤 시 헤더 디자인 변경 (블러 및 그림자)
      setIsScrolled(container.scrollTop > 50);

      // 섹션 추적 로직: 컨테이너 기준
      const sections = TABS.map(tab => document.getElementById(tab.id));
      
      let currentId = activeTab;
      for (const section of sections) {
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        // 화면 중앙을 기준으로 섹션 감지 (Snap 기능과 완벽 연동)
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          currentId = section.id;
        }
      }
      
      if (currentId !== activeTab) {
        setActiveTab(currentId);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeTab, scrollContainerRef]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target && scrollContainerRef?.current) {
      // Scroll Snap이 켜져있어도 scrollIntoView 작동
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="font-extrabold text-3xl tracking-tighter text-brand-dark cursor-pointer">
          PARA <span className="text-brand-light">E-SPORTS</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(e) => handleNavClick(e, tab.id)}
              className={`relative px-6 py-3 text-lg font-bold transition-colors ${
                activeTab === tab.id ? 'text-brand-dark' : 'text-text-sub hover:text-brand-dark'
              }`}
            >
              {tab.label}
              
              {/* 스마트 내비게이션 트랙킹 바 */}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-brand-light rounded-t-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default StickyHeader;
