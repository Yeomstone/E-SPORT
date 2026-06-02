import React from 'react';

const PortalHeader = () => {
  return (
    <header className="w-full bg-white border-b-2 border-brand-dark sticky top-0 z-50">
      {/* Top Utility Bar (공공기관 상단 유틸리티 메뉴) */}
      <div className="w-full bg-gray-100 border-b border-gray-200 py-1">
        <div className="max-w-[1200px] mx-auto px-4 flex justify-end items-center gap-4 text-xs text-gray-600 font-bold">
          <a href="#" className="hover:text-brand-dark hover:underline">회원가입</a>
          <div className="w-px h-3 bg-gray-300"></div>
          <a href="#" className="hover:text-brand-dark hover:underline">사이트맵</a>
          <div className="w-px h-3 bg-gray-300"></div>
          {/* 로그인 버튼 직각 강조 */}
          <a href="#" className="bg-brand-dark text-white px-3 py-1 border border-brand-dark hover:bg-white hover:text-brand-dark transition-colors">
            로그인
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-[1200px] mx-auto px-4 h-20 flex justify-between items-center bg-white">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <img src="/assets/logo-national-esports-para-games.png" alt="대회 로고" className="h-12 object-contain" />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-brand-light">2026</span>
            <span className="text-xl font-extrabold text-brand-dark tracking-tight">경기도 장애인 e스포츠 대회</span>
          </div>
        </div>

        {/* Global Navigation Bar (직각, 고밀도 메뉴) */}
        <nav className="hidden lg:flex items-center h-full">
          {['대회안내', '공지사항', '자주 묻는 질문(FAQ)', '1:1 문의'].map((menu, idx) => (
            <a 
              key={idx} 
              href={`#${idx}`}
              className="px-6 h-full flex items-center text-lg font-bold text-gray-800 border-b-4 border-transparent hover:border-brand-light hover:text-brand-dark transition-colors"
            >
              {menu}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 border border-gray-300 text-gray-700 bg-gray-50 hover:bg-gray-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>
    </header>
  );
};

export default PortalHeader;
