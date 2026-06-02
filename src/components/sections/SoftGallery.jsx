import React from 'react';

const SoftGallery = () => {
  const IMAGES = [
    '/assets/esport-01.png',
    '/assets/adaptive_controllers.png',
    '/assets/esport-04.png',
    '/assets/esport-02.png',
    '/assets/esport-03.png',
    '/assets/esports_registration.png',
  ];
  
  // 끊김 없는 무한 루프를 위해 여러 번 복제
  const loopImages = [...IMAGES, ...IMAGES, ...IMAGES, ...IMAGES];

  return (
    <section className="w-full bg-white py-24 overflow-hidden relative border-y border-gray-100">
      
      {/* 섹션 타이틀 */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-3xl font-extrabold text-brand-dark tracking-tight">
          끝없는 도전의 순간들
        </h2>
      </div>

      {/* 가로 마키 애니메이션 컨테이너 (정지 없이 빠른 속도) */}
      <div className="w-full flex">
        <div className="flex gap-6 animate-fast-marquee w-max pl-6">
          {loopImages.map((src, index) => (
            <div 
              key={index} 
              className="w-80 h-52 md:w-96 md:h-64 flex-shrink-0 rounded-2xl overflow-hidden soft-shadow bg-gray-50 border border-gray-100 relative group"
            >
              <img 
                src={src} 
                alt={`대회 갤러리 이미지 ${index}`} 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105"
              />
              {/* 부드러운 이너 글로우(이너 섀도우 대체) */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
};

export default SoftGallery;
