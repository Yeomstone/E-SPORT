import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingHeader from '../components/layout/FloatingHeader';

// 갤러리 '앨범' 더미 데이터 (이제 각각의 항목은 여러 장의 사진을 가진 앨범입니다)
const galleryAlbums = [
  { 
    id: 1, 
    coverSrc: '/assets/esport-01.png', 
    title: '2026 그랜드 파이널', 
    category: '대회 하이라이트', 
    aspect: 'aspect-[4/3]',
    images: ['/assets/esport-01.png', '/assets/esport-02.png', '/assets/esports_registration.png']
  },
  { 
    id: 2, 
    coverSrc: '/assets/esports_registration.png', 
    title: '장비 세팅 비하인드', 
    category: '비하인드', 
    aspect: 'aspect-[3/4]',
    images: ['/assets/esports_registration.png', '/assets/adaptive_controllers.png']
  },
  { 
    id: 3, 
    coverSrc: '/assets/adaptive_controllers.png', 
    title: '특수 컨트롤러 열전', 
    category: '기어', 
    aspect: 'aspect-square',
    images: ['/assets/adaptive_controllers.png', '/assets/esport-02.png', '/assets/esport-01.png', '/assets/esports_registration.png']
  },
  { 
    id: 4, 
    coverSrc: '/assets/esport-02.png', 
    title: '팀워크와 우승의 순간', 
    category: '대회 하이라이트', 
    aspect: 'aspect-[16/9]',
    images: ['/assets/esport-02.png', '/assets/esport-01.png']
  },
  { 
    id: 5, 
    coverSrc: '/assets/esports_registration.png', 
    title: '관중석의 뜨거운 열기', 
    category: '현장 스케치', 
    aspect: 'aspect-[4/3]',
    images: ['/assets/esports_registration.png', '/assets/esport-01.png', '/assets/adaptive_controllers.png']
  },
  { 
    id: 6, 
    coverSrc: '/assets/adaptive_controllers.png', 
    title: '정밀한 컨트롤 분석', 
    category: '기어', 
    aspect: 'aspect-[3/4]',
    images: ['/assets/adaptive_controllers.png', '/assets/esport-02.png']
  },
  { 
    id: 7, 
    coverSrc: '/assets/esport-01.png', 
    title: '트로피 세레머니 모음', 
    category: '대회 하이라이트', 
    aspect: 'aspect-square',
    images: ['/assets/esport-01.png', '/assets/esport-02.png', '/assets/esports_registration.png', '/assets/adaptive_controllers.png']
  },
];

const GalleryPage = () => {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1: next, -1: prev

  // 컨테이너가 마운트될 때 자식 요소들을 순차적으로 보여주기 위한 Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  // 캐러셀 이미지 애니메이션 Variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 500 : -500,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 500 : -500,
      opacity: 0
    })
  };

  const openAlbum = (album) => {
    setSelectedAlbum(album);
    setCurrentIndex(0);
    setDirection(0);
  };

  const closeAlbum = () => {
    setSelectedAlbum(null);
  };

  const paginate = useCallback((newDirection) => {
    if (!selectedAlbum) return;
    setDirection(newDirection);
    
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      // 앨범의 마지막 사진이면 첫 번째로, 첫 번째면 마지막으로 루프(Loop)
      if (nextIndex >= selectedAlbum.images.length) nextIndex = 0;
      if (nextIndex < 0) nextIndex = selectedAlbum.images.length - 1;
      return nextIndex;
    });
  }, [selectedAlbum]);

  // 키보드 방향키 조작 (좌/우/ESC)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedAlbum) return;
      if (e.key === 'ArrowRight') paginate(1);
      else if (e.key === 'ArrowLeft') paginate(-1);
      else if (e.key === 'Escape') closeAlbum();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAlbum, paginate]);

  return (
    <div className="min-h-screen w-full bg-bg-offwhite flex flex-col font-sans relative overflow-x-hidden pt-24 pb-20">
      
      {/* 헤더 */}
      <FloatingHeader />

      {/* Hero 타이틀 섹션 */}
      <div className="w-full max-w-7xl mx-auto px-6 mt-16 mb-20 text-center flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-brand-dark tracking-tight text-display-tight uppercase"
        >
          Moments of Glory
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-gray-500 font-bold tracking-widest uppercase text-sm md:text-base"
        >
          빛나는 영광의 앨범들 — 갤러리
        </motion.p>
      </div>

      {/* Masonry 앨범 커버 그리드 영역 */}
      <div className="w-full max-w-7xl mx-auto px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {galleryAlbums.map((album) => (
            <motion.div
              key={album.id}
              variants={itemVariants}
              className="break-inside-avoid"
            >
              <div 
                onClick={() => openAlbum(album)}
                className={`relative w-full ${album.aspect} rounded-2xl overflow-hidden group cursor-pointer pure-shadow bg-gray-200`}
              >
                <img 
                  src={album.coverSrc} 
                  alt={album.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* 사진 장수 표시 뱃지 */}
                <div className="absolute top-4 right-4 bg-brand-dark/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 flex items-center gap-1.5 shadow-sm">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  {album.images.length}
                </div>

                {/* 호버 오버레이 */}
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/70 transition-colors duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 p-4">
                  <span className="text-brand-light font-bold text-xs tracking-widest uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {album.category}
                  </span>
                  <h3 className="text-white text-2xl font-bold tracking-tight text-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75 text-display-tight">
                    {album.title}
                  </h3>
                  
                  {/* 앨범 열기 (Arrow Up Right) 아이콘 */}
                  <div className="mt-6 w-12 h-12 rounded-full border border-white/50 flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150 hover:bg-white hover:text-brand-dark text-white cursor-pointer backdrop-blur-sm">
                    <svg className="w-5 h-5 transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox 모달 & 캐러셀 */}
      <AnimatePresence>
        {selectedAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/95 backdrop-blur-md p-4 md:p-8"
            onClick={closeAlbum}
          >
            {/* 상단 닫기 버튼 */}
            <button 
              onClick={closeAlbum}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-50 w-12 h-12 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* 좌측 화살표 (이전) */}
            <button
              onClick={(e) => { e.stopPropagation(); paginate(-1); }}
              className="absolute left-4 md:left-10 text-white/50 hover:text-white transition-colors z-50 w-12 h-12 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* 메인 슬라이드 컨테이너 */}
            <div 
              className="relative w-full max-w-6xl h-[80vh] flex flex-col items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.img
                  key={currentIndex}
                  src={selectedAlbum.images[currentIndex]}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  className="absolute max-w-full max-h-[70vh] object-contain drop-shadow-2xl"
                  alt={`${selectedAlbum.title} - ${currentIndex + 1}`}
                />
              </AnimatePresence>
            </div>

            {/* 우측 화살표 (다음) */}
            <button
              onClick={(e) => { e.stopPropagation(); paginate(1); }}
              className="absolute right-4 md:right-10 text-white/50 hover:text-white transition-colors z-50 w-12 h-12 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* 하단 인포메이션 (제목 및 인디케이터) */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center z-50" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-white text-2xl md:text-3xl font-extrabold tracking-tight text-display-tight drop-shadow-lg mb-2">
                {selectedAlbum.title}
              </h3>
              <div className="bg-black/50 backdrop-blur-sm px-4 py-1.5 rounded-full inline-block text-white font-bold tracking-widest text-sm border border-white/10">
                {currentIndex + 1} / {selectedAlbum.images.length}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default GalleryPage;
