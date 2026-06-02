import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  // 'general' (일반 로그인) or 'simple' (간편 로그인)
  const [activeTab, setActiveTab] = useState('general');

  const variants = {
    enter: (direction) => ({
      x: direction === 'right' ? 50 : -50,
      opacity: 0,
      position: 'absolute'
    }),
    center: {
      x: 0,
      opacity: 1,
      position: 'relative'
    },
    exit: (direction) => ({
      x: direction === 'left' ? -50 : 50,
      opacity: 0,
      position: 'absolute'
    })
  };

  return (
    <div className="min-h-screen w-full flex bg-bg-offwhite overflow-hidden font-sans relative">
      
      {/* 
        뒤로 가기 버튼 
        - 왼쪽 최상단에 절대 위치 고정. 좌측이 밝은 배경이므로 버튼 색상을 네이비(brand-dark)로 설정.
      */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 md:top-12 md:left-12 z-50 flex items-center justify-center w-12 h-12 rounded-full border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 pure-shadow group"
        aria-label="메인 홈으로 돌아가기"
      >
        <svg 
          className="w-5 h-5 transform transition-transform duration-300 group-hover:-translate-x-1" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
        </svg>
      </Link>

      {/* 
        좌측: 폼 입력 영역 (60%) 
      */}
      <div className="w-full lg:w-3/5 flex flex-col justify-center px-8 md:px-20 lg:px-32 relative min-h-screen py-24 overflow-y-auto">
        <div className="w-full max-w-sm mx-auto relative flex flex-col">
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-2 text-display-tight tracking-tight">로그인</h1>
          <p className="text-gray-500 font-medium mb-10">포털 서비스 이용을 위해 로그인해 주세요.</p>
          
          {/* 로그인 탭 메뉴 */}
          <div className="flex border-b-2 border-gray-200 mb-8 relative">
            <button 
              onClick={() => setActiveTab('general')}
              className={`flex-1 pb-4 text-lg font-bold transition-colors ${activeTab === 'general' ? 'text-brand-dark' : 'text-gray-400 hover:text-brand-dark/70'}`}
            >
              일반 로그인
            </button>
            <button 
              onClick={() => setActiveTab('simple')}
              className={`flex-1 pb-4 text-lg font-bold transition-colors ${activeTab === 'simple' ? 'text-brand-dark' : 'text-gray-400 hover:text-brand-dark/70'}`}
            >
              간편 로그인
            </button>
            {/* 탭 활성화 인디케이터 (밑줄) */}
            <motion.div 
              className="absolute bottom-[-2px] h-1 bg-brand-dark rounded-full"
              initial={false}
              animate={{ 
                width: '50%', 
                left: activeTab === 'general' ? '0%' : '50%' 
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>

          <div className="relative w-full">
            <AnimatePresence initial={false} custom={activeTab === 'general' ? 'left' : 'right'}>
              {/* 일반 로그인 폼 */}
              {activeTab === 'general' && (
                <motion.div
                  key="general"
                  custom="left"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="w-full flex flex-col gap-6"
                >
                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">아이디</label>
                    <input type="text" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors" placeholder="아이디를 입력하세요" />
                  </div>
                  
                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">비밀번호</label>
                    <input type="password" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors" placeholder="비밀번호를 입력하세요" />
                  </div>

                  <label className="flex items-center gap-3 mt-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 accent-[#1E3A8A] cursor-pointer" />
                    <span className="text-sm font-bold text-gray-500 group-hover:text-brand-dark transition-colors">아이디 저장</span>
                  </label>

                  <button className="mt-4 w-full py-4 rounded-xl bg-brand-dark text-white font-bold text-lg hover:bg-brand-dark/90 transition-colors pure-shadow">
                    로그인
                  </button>

                  <div className="flex items-center justify-center gap-6 mt-4 text-sm font-bold text-gray-400">
                    <Link to="/signup" className="hover:text-brand-dark transition-colors">회원가입</Link>
                    <div className="w-1 h-1 rounded-full bg-gray-300" />
                    <Link to="/find-account" className="hover:text-brand-dark transition-colors">아이디 찾기</Link>
                    <div className="w-1 h-1 rounded-full bg-gray-300" />
                    <Link to="/find-account" className="hover:text-brand-dark transition-colors">비밀번호 찾기</Link>
                  </div>
                </motion.div>
              )}

              {/* 간편 로그인 폼 */}
              {activeTab === 'simple' && (
                <motion.div
                  key="simple"
                  custom="right"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="w-full flex flex-col gap-4"
                >
                  <p className="text-sm text-gray-500 font-bold mb-2 text-center">자주 사용하는 계정으로 안전하게 로그인하세요.</p>
                  
                  <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border-2 border-[#FEE500] bg-[#FEE500] text-gray-900 font-bold hover:bg-[#FEE500]/80 transition-colors pure-shadow">
                    카카오 계정으로 로그인
                  </button>
                  <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border-2 border-[#03C75A] bg-[#03C75A] text-white font-bold hover:bg-[#03C75A]/90 transition-colors pure-shadow">
                    네이버 계정으로 로그인
                  </button>
                  <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border border-gray-300 bg-white text-gray-700 font-bold hover:bg-gray-50 transition-colors">
                    휴대폰 인증으로 로그인
                  </button>

                  <div className="flex items-center justify-center gap-6 mt-8 text-sm font-bold text-gray-400">
                    <span className="text-gray-400">계정이 없으신가요?</span>
                    <Link to="/signup" className="text-brand-dark hover:underline transition-colors">회원가입</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 
        우측: 시각적 영역 (대회 아트웍/비주얼) (40%) 
      */}
      <div className="hidden lg:flex w-2/5 relative bg-brand-dark flex-col items-end justify-between p-16 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0 opacity-50 mix-blend-screen">
          {/* 로그인 화면용 이미지로 변경 가능. 현재는 통일감을 위해 동일 이미지 사용 */}
          <img src="/assets/adaptive_controllers.png" className="w-full h-full object-cover grayscale" alt="대회 컨트롤러" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent z-0 opacity-90" />
        
        <div className="relative z-10 w-full mt-20 flex flex-col items-end text-right pr-4">
          <h2 className="text-white text-4xl xl:text-5xl font-extrabold leading-tight tracking-tight text-display-tight break-keep drop-shadow-lg">
            승리를 향한<br/>완벽한 커넥션
          </h2>
          <p className="text-brand-light mt-6 font-bold tracking-widest text-sm uppercase">
            National Para E-Sports
          </p>
        </div>

      </div>

    </div>
  );
};

export default LoginPage;
