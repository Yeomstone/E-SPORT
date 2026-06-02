import React from 'react';

const PortalFooter = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-100 py-12 text-sm text-gray-500">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        
        {/* 상단 약관 및 방침 메뉴 */}
        <div className="flex flex-wrap items-center gap-6">
          <a href="#" className="font-bold text-gray-700 hover:text-brand-dark transition-colors">개인정보처리방침</a>
          <a href="#" className="hover:text-brand-dark transition-colors">저작권정책</a>
          <a href="#" className="hover:text-brand-dark transition-colors">이용약관</a>
          <a href="#" className="hover:text-brand-dark transition-colors">웹접근성정책</a>
          <a href="#" className="hover:text-brand-dark transition-colors">찾아오시는길</a>
        </div>

        {/* 하단 주소 및 카피라이트 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex flex-col gap-1.5 leading-relaxed">
            <p className="font-extrabold text-gray-800 text-base mb-2">경기도청 장애인 e스포츠 대회 조직위원회</p>
            <p>(16444) 경기도 수원시 팔달구 효원로 1 (매산로3가)</p>
            <p className="flex items-center flex-wrap gap-2">
              대표전화: <strong className="text-gray-800 font-bold">031-120</strong>
              <span className="text-gray-300">|</span> 
              팩스: 031-000-0000 
              <span className="text-gray-300">|</span> 
              이메일: esports@gg.go.kr
            </p>
            <p className="mt-4 text-gray-400 font-medium tracking-wide">
              Copyright © 2026 Gyeonggi Provincial Government. All Rights Reserved.
            </p>
          </div>

          <div className="flex items-center">
            {/* 인증 마크 등 플레이스홀더 (부드러운 라운딩) */}
            <div className="px-4 py-2 bg-gray-50 rounded-xl border border-gray-100 flex justify-center items-center text-xs font-bold text-gray-400">
              웹 접근성 (WA) 인증 마크
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default PortalFooter;
