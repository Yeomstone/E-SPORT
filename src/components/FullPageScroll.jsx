import React, { useState, useEffect, useRef } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const FullPageScroll = ({ children }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const totalSections = React.Children.count(children);
  const containerRef = useRef(null);

  const moveToSection = (index) => {
    if (index < 0 || index >= totalSections || isScrolling) return;
    setIsScrolling(true);
    setCurrentIndex(index);
    setTimeout(() => {
      setIsScrolling(false);
    }, 1000); // transition 지속 시간과 유사하게 대기
  };

  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      if (isScrolling) return;

      if (e.deltaY > 0) {
        moveToSection(currentIndex + 1);
      } else {
        moveToSection(currentIndex - 1);
      }
    };

    const handleKeyDown = (e) => {
      if (isScrolling) return;
      
      // 인풋창 포커스 중일 때는 키보드 네비게이션 방지
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        moveToSection(currentIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        moveToSection(currentIndex - 1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, isScrolling, totalSections]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-darkBase">
      {/* Scrollable Container */}
      <div
        ref={containerRef}
        className="w-full h-full will-change-transform"
        style={{
          transform: `translateY(-${currentIndex * 100}vh)`,
          transition: 'transform 1s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        {React.Children.map(children, (child, index) => (
          <section className="w-full h-screen overflow-hidden" aria-hidden={currentIndex !== index}>
            {/* 자식 컴포넌트에 현재 섹션 활성화 여부를 prop으로 전달 가능 (원한다면 React.cloneElement 활용) */}
            {React.isValidElement(child) ? React.cloneElement(child, { isActive: currentIndex === index }) : child}
          </section>
        ))}
      </div>

      {/* Quick Navigation Panel */}
      <nav 
        className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-50 bg-darkGray/80 backdrop-blur-md p-4 rounded-3xl border border-white/10"
        aria-label="빠른 페이지 이동"
      >
        <button
          onClick={() => moveToSection(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="p-3 text-offwhite hover:text-crimson disabled:opacity-30 transition-colors focus:outline-none focus:ring-4 focus:ring-crimson rounded-full"
          aria-label="이전 섹션으로 이동"
        >
          <ChevronUp size={36} />
        </button>

        <div className="flex flex-col gap-4" role="tablist" aria-label="섹션 목록">
          {Array.from({ length: totalSections }).map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={currentIndex === i}
              aria-label={`${i + 1}번째 섹션으로 이동`}
              onClick={() => moveToSection(i)}
              className={`w-5 h-5 rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-white/50 ${
                currentIndex === i ? 'bg-crimson scale-125' : 'bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => moveToSection(currentIndex + 1)}
          disabled={currentIndex === totalSections - 1}
          className="p-3 text-offwhite hover:text-crimson disabled:opacity-30 transition-colors focus:outline-none focus:ring-4 focus:ring-crimson rounded-full"
          aria-label="다음 섹션으로 이동"
        >
          <ChevronDown size={36} />
        </button>
      </nav>
    </div>
  );
};

export default FullPageScroll;
