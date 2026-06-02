import React from 'react';

const HorizontalGallery = () => {
  const IMAGES = [
    '/assets/esport-01.png',
    '/assets/adaptive_controllers.png',
    '/assets/esport-04.png',
    '/assets/esport-02.png',
    '/assets/esport-03.png',
    '/assets/esports_registration.png',
  ];
  
  // 무한 루프를 위해 동일한 이미지 배열 복제
  const loopImages = [...IMAGES, ...IMAGES, ...IMAGES];

  return (
    <section className="w-full bg-gray-900 py-8 border-y-4 border-brand-dark overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 mb-4 flex justify-between items-end">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-2 h-6 bg-brand-light inline-block"></span>
          대회 실시간 갤러리
        </h2>
        <a href="#" className="text-sm text-gray-400 hover:text-white hover:underline flex items-center gap-1">
          더보기 
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </a>
      </div>

      {/* 가로 마키 애니메이션 컨테이너 (정지 없음) */}
      <div className="w-full overflow-hidden flex">
        <div className="flex gap-4 animate-marquee-horizontal w-max pl-4">
          {loopImages.map((src, index) => (
            <div 
              key={index} 
              className="w-64 h-40 flex-shrink-0 border-2 border-gray-700 bg-black relative"
            >
              <img 
                src={src} 
                alt={`갤러리 홍보 이미지 ${index}`} 
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HorizontalGallery;
