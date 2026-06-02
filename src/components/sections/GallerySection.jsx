import React, { useState } from 'react';

const GallerySection = () => {
  const [isHovered, setIsHovered] = useState(false);

  // 무한 루프를 위해 동일한 이미지 배열을 두 번 연속 사용
  const IMAGES = [
    '/assets/esport-01.png',
    '/assets/adaptive_controllers.png',
    '/assets/esport-04.png',
    '/assets/esport-02.png',
    '/assets/esport-03.png',
    '/assets/esports_registration.png',
  ];
  
  const duplicatedImages = [...IMAGES, ...IMAGES];

  return (
    <section id="gallery" className="snap-start relative w-full h-screen flex flex-col md:flex-row items-center justify-between bg-white overflow-hidden py-32 px-6 md:px-24">
      
      {/* 텍스트 영역 */}
      <div className="w-full md:w-1/3 flex flex-col gap-8 z-10">
        <h2 className="text-5xl md:text-6xl font-extrabold text-brand-dark leading-tight tracking-tight">
          끝없는 <br />
          <span className="text-brand-light">도전의 순간</span>
        </h2>
        <p className="text-2xl text-text-sub font-medium leading-relaxed">
          열정적인 선수들의 멈추지 않는 활약상. <br />
          (이미지 위에 마우스를 올려 확인해 보세요)
        </p>
      </div>

      {/* 무한 세로 스크롤 마키 갤러리 */}
      <div 
        className="w-full md:w-1/2 h-[70vh] relative overflow-hidden flex justify-center py-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute top-0 w-full h-20 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

        <div 
          className={`flex flex-col gap-6 w-[80%] max-w-md ${isHovered ? '[animation-play-state:paused]' : 'animate-marquee-vertical'}`}
        >
          {duplicatedImages.map((src, index) => (
            <div 
              key={index}
              className="w-full h-80 flex-shrink-0 rounded-[2rem] overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-100 group transition-transform duration-500 hover:scale-[1.03]"
            >
              <img 
                src={src} 
                alt={`갤러리 사진 ${index}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
