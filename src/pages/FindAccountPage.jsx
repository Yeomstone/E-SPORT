import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FindAccountPage = () => {
  // 'id' (아이디 찾기) or 'password' (비밀번호 재설정)
  const [activeTab, setActiveTab] = useState('id');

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
      
      {/* 뒤로 가기 버튼 (왼쪽 최상단) */}
      <Link 
        to="/login" 
        className="absolute top-8 left-8 md:top-12 md:left-12 z-50 flex items-center justify-center w-12 h-12 rounded-full border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 pure-shadow group"
        aria-label="로그인으로 돌아가기"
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

      {/* 좌측: 폼 입력 영역 (60%) */}
      <div className="w-full lg:w-3/5 flex flex-col justify-center px-8 md:px-20 lg:px-32 relative min-h-screen py-24 overflow-y-auto">
        <div className="w-full max-w-md mx-auto relative flex flex-col">
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-2 text-display-tight tracking-tight">계정 찾기</h1>
          <p className="text-gray-500 font-medium mb-10">잃어버린 계정 정보를 안전하게 복구하세요.</p>
          
          {/* 탭 메뉴 */}
          <div className="flex border-b-2 border-gray-200 mb-8 relative">
            <button 
              onClick={() => setActiveTab('id')}
              className={`flex-1 pb-4 text-lg font-bold transition-colors ${activeTab === 'id' ? 'text-brand-dark' : 'text-gray-400 hover:text-brand-dark/70'}`}
            >
              아이디 찾기
            </button>
            <button 
              onClick={() => setActiveTab('password')}
              className={`flex-1 pb-4 text-lg font-bold transition-colors ${activeTab === 'password' ? 'text-brand-dark' : 'text-gray-400 hover:text-brand-dark/70'}`}
            >
              비밀번호 재설정
            </button>
            <motion.div 
              className="absolute bottom-[-2px] h-1 bg-brand-dark rounded-full"
              initial={false}
              animate={{ 
                width: '50%', 
                left: activeTab === 'id' ? '0%' : '50%' 
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>

          <div className="relative w-full">
            <AnimatePresence initial={false} custom={activeTab === 'id' ? 'left' : 'right'}>
              
              {/* 아이디 찾기 폼 */}
              {activeTab === 'id' && (
                <motion.div
                  key="id"
                  custom="left"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="w-full flex flex-col gap-6"
                >
                  <p className="text-sm font-bold text-gray-500 mb-2">가입 시 등록한 본인 명의로 인증해 주세요.</p>
                  
                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">이름</label>
                    <input type="text" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors" placeholder="실명을 입력하세요" />
                  </div>
                  
                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">휴대폰 번호</label>
                    <div className="flex gap-2">
                      <input type="tel" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors" placeholder="- 없이 숫자만 입력" />
                      <button className="whitespace-nowrap px-4 py-2 bg-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-300 transition-colors">
                        인증번호 발송
                      </button>
                    </div>
                  </div>

                  <button className="mt-8 w-full py-4 rounded-xl bg-brand-dark text-white font-bold text-lg hover:bg-brand-dark/90 transition-colors pure-shadow">
                    아이디 확인
                  </button>
                </motion.div>
              )}

              {/* 비밀번호 재설정 폼 */}
              {activeTab === 'password' && (
                <motion.div
                  key="password"
                  custom="right"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="w-full flex flex-col gap-6"
                >
                  <p className="text-sm font-bold text-gray-500 mb-2">비밀번호를 재설정할 아이디를 먼저 확인합니다.</p>
                  
                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">아이디</label>
                    <input type="text" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors" placeholder="가입된 아이디를 입력하세요" />
                  </div>

                  <div className="flex flex-col relative group mt-4">
                    <span className="text-xs font-bold text-gray-500 mb-2 tracking-widest uppercase">본인 인증 방식</span>
                    <div className="grid grid-cols-2 gap-4">
                      <button className="py-3 border-2 border-brand-dark text-brand-dark font-bold rounded-xl hover:bg-brand-dark hover:text-white transition-colors">
                        휴대폰 인증
                      </button>
                      <button className="py-3 border border-gray-300 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors">
                        이메일 인증
                      </button>
                    </div>
                  </div>

                  <button className="mt-8 w-full py-4 rounded-xl bg-brand-dark text-white font-bold text-lg hover:bg-brand-dark/90 transition-colors pure-shadow">
                    인증하고 재설정하기
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 우측: 시각적 영역 (40%) */}
      <div className="hidden lg:flex w-2/5 relative bg-brand-dark flex-col items-end justify-center p-16 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0 opacity-40 mix-blend-screen">
          <img src="/assets/esports_registration.png" className="w-full h-full object-cover grayscale" alt="계정 복구" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-brand-dark z-0 opacity-80" />
        
        <div className="relative z-10 w-full text-right pr-4">
          <h2 className="text-white text-4xl xl:text-5xl font-extrabold leading-tight tracking-tight text-display-tight break-keep drop-shadow-lg">
            다시 한 번,<br/>경기의 중심으로.
          </h2>
          <p className="text-brand-light mt-6 font-bold tracking-widest text-sm uppercase">
            Account Recovery
          </p>
        </div>
      </div>

    </div>
  );
};

export default FindAccountPage;
