import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FloatingHeader = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
      <div 
        className={`w-full backdrop-blur-xl bg-white/70 border border-white/50 rounded-full pure-shadow flex items-center justify-between px-6 py-3 transition-all duration-500 ease-out ${isHovered ? 'scale-[1.02] bg-white/90' : 'scale-100'}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-brand-dark flex items-center justify-center pure-shadow transition-transform duration-500 group-hover:rotate-[360deg]">
            <span className="text-white font-extrabold text-sm tracking-tighter">경기</span>
          </div>
          <span className="text-xl font-bold text-brand-dark tracking-tight">장애인 e스포츠</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/info" className="text-sm font-bold text-gray-600 hover:text-brand-dark transition-colors px-4 py-2 rounded-full hover:bg-gray-100/50">
            대회안내
          </Link>
          <Link to="/gallery" className="text-sm font-bold text-gray-600 hover:text-brand-dark transition-colors px-4 py-2 rounded-full hover:bg-gray-100/50">
            갤러리
          </Link>
          <Link to="/community" className="text-sm font-bold text-gray-600 hover:text-brand-dark transition-colors px-4 py-2 rounded-full hover:bg-gray-100/50">
            자유게시판
          </Link>
          <Link to="/faq" className="text-sm font-bold text-gray-600 hover:text-brand-dark transition-colors px-4 py-2 rounded-full hover:bg-gray-100/50">
            자주묻는질문
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/login" className="hidden sm:flex px-5 py-2.5 rounded-full text-sm font-bold text-brand-dark hover:bg-gray-100 transition-colors">
            로그인
          </Link>
          <Link to="/signup" className="px-6 py-2.5 rounded-full bg-brand-dark text-white text-sm font-bold btn-liquid pure-shadow">
            <span className="relative z-10">회원가입</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FloatingHeader;
