import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const SignupPage = () => {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1); 

  const nextStep = () => {
    setDirection(1);
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      position: 'absolute'
    }),
    center: {
      x: 0,
      opacity: 1,
      position: 'relative'
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      position: 'absolute'
    })
  };

  return (
    <div className="min-h-screen w-full flex bg-bg-offwhite overflow-hidden font-sans relative">
      
      {/* 
        뒤로 가기 버튼 
        - 왼쪽 상단 고정. 좌측이 이제 어두운 사진 영역이 되므로 버튼 색상을 흰색으로 반전.
      */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 md:top-12 md:left-12 z-50 flex items-center justify-center w-12 h-12 rounded-full border-2 border-white text-white hover:bg-white hover:text-brand-dark transition-all duration-300 pure-shadow group"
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
        좌측: 시각적 영역 (대회 아트웍/비주얼) 
        - 위치를 왼쪽으로 스왑. 
        - 가로 너비를 50%에서 40%(w-2/5)로 10% 줄임.
      */}
      <div className="hidden lg:flex w-2/5 relative bg-brand-dark flex-col items-start justify-between p-16 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0 opacity-40 mix-blend-screen">
          <img src="/assets/esport-02.png" className="w-full h-full object-cover grayscale" alt="대회 열기" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent z-0 opacity-80" />
        
        <div className="relative z-10 mt-20">
          <h2 className="text-white text-5xl font-extrabold leading-tight tracking-tight text-display-tight break-keep drop-shadow-lg">
            새로운 한계를 향한<br/>첫 걸음
          </h2>
        </div>

        <div className="relative z-10 w-full">
          <div className="flex gap-4 items-center">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex-1 h-1.5 rounded-full overflow-hidden bg-white/20">
                <motion.div 
                  className="h-full bg-brand-light" 
                  initial={{ width: 0 }}
                  animate={{ width: step >= i ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            ))}
          </div>
          <p className="text-brand-light mt-4 font-bold text-sm tracking-widest">
            STEP {step} / 4
          </p>
        </div>
      </div>

      {/* 
        우측: 폼 입력 영역 
        - 위치를 오른쪽으로 스왑. 
        - 가로 너비를 50%에서 60%(w-3/5)로 늘려줌. 
      */}
      <div className="w-full lg:w-3/5 flex flex-col justify-center px-8 md:px-20 lg:px-32 relative min-h-screen py-24 overflow-y-auto">
        <div className="w-full max-w-md mx-auto relative flex flex-col">
          <AnimatePresence initial={false} custom={direction}>
            {/* STEP 1: 약관 동의 */}
            {step === 1 && (
              <motion.div
                key="step1"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full"
              >
                <h1 className="text-4xl font-extrabold text-brand-dark mb-2 text-display-tight">환영합니다.</h1>
                <p className="text-gray-500 font-medium mb-12">원활한 대회 참가 및 포털 이용을 위해<br/>서비스 이용약관에 동의해 주세요.</p>
                
                <div className="space-y-4">
                  <label className="flex items-start gap-4 p-5 rounded-2xl border-2 border-brand-dark bg-brand-dark/5 cursor-pointer hover:bg-brand-dark/10 transition-colors group">
                    <input type="checkbox" className="mt-1 w-5 h-5 accent-[#1E3A8A] cursor-pointer" />
                    <div className="flex-1">
                      <span className="block font-bold text-brand-dark mb-1">[필수] 포털 통합 이용약관 동의</span>
                      <span className="text-xs text-gray-500 leading-relaxed">대회 규정 및 홈페이지 기본 이용 수칙에 동의합니다.</span>
                    </div>
                  </label>

                  <label className="flex items-start gap-4 p-5 rounded-2xl border border-gray-200 hover:border-brand-dark/30 cursor-pointer transition-colors group">
                    <input type="checkbox" className="mt-1 w-5 h-5 accent-[#1E3A8A] cursor-pointer" />
                    <div className="flex-1">
                      <span className="block font-bold text-brand-dark mb-1">[필수] 개인정보 수집 및 이용 동의</span>
                      <span className="text-xs text-gray-500 leading-relaxed">선수 등록 및 대회 운영을 위한 최소한의 개인정보를 수집합니다.</span>
                    </div>
                  </label>
                </div>

                <button onClick={nextStep} className="mt-12 w-full py-4 rounded-xl bg-brand-dark text-white font-bold text-lg hover:bg-brand-dark/90 transition-colors pure-shadow">
                  모두 동의하고 다음으로
                </button>
              </motion.div>
            )}

            {/* STEP 2: 본인 인증 */}
            {step === 2 && (
              <motion.div
                key="step2"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full"
              >
                <button onClick={prevStep} className="text-sm font-bold text-gray-400 hover:text-brand-dark mb-8 flex items-center gap-2 transition-colors">
                  ← 이전 단계
                </button>
                <h1 className="text-4xl font-extrabold text-brand-dark mb-2 text-display-tight">본인 인증</h1>
                <p className="text-gray-500 font-medium mb-12">안전한 서비스 이용을 위해<br/>본인 명의의 수단으로 인증해 주세요.</p>
                
                <div className="space-y-4">
                  <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border-2 border-[#FEE500] bg-[#FEE500] text-gray-900 font-bold hover:bg-[#FEE500]/80 transition-colors pure-shadow">
                    카카오 간편 인증
                  </button>
                  <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border-2 border-[#03C75A] bg-[#03C75A] text-white font-bold hover:bg-[#03C75A]/90 transition-colors pure-shadow">
                    네이버 간편 인증
                  </button>
                  <button className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border border-gray-300 bg-white text-gray-700 font-bold hover:bg-gray-50 transition-colors">
                    휴대폰 문자 인증
                  </button>
                </div>

                <button onClick={nextStep} className="mt-12 w-full py-4 rounded-xl bg-gray-200 text-gray-500 font-bold text-lg hover:bg-brand-dark hover:text-white transition-colors pure-shadow">
                  인증 완료(테스트용 패스)
                </button>
              </motion.div>
            )}

            {/* STEP 3: 기본 정보 입력 */}
            {step === 3 && (
              <motion.div
                key="step3"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full"
              >
                <button onClick={prevStep} className="text-sm font-bold text-gray-400 hover:text-brand-dark mb-8 flex items-center gap-2 transition-colors">
                  ← 이전 단계
                </button>
                <h1 className="text-4xl font-extrabold text-brand-dark mb-2 text-display-tight">기본 정보</h1>
                <p className="text-gray-500 font-medium mb-10">포털에서 사용할 아이디와<br/>참가자 정보를 입력해 주세요.</p>
                
                <div className="space-y-6">
                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">아이디</label>
                    <input type="text" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors" placeholder="영문, 숫자 조합 6~12자" />
                  </div>
                  
                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">비밀번호</label>
                    <input type="password" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors" placeholder="특수문자 포함 8자 이상" />
                  </div>

                  <div className="flex flex-col relative group">
                    <label className="text-xs font-bold text-gray-500 mb-1 tracking-widest uppercase">장애 유형 (선택)</label>
                    <select className="w-full bg-transparent border-b-2 border-gray-300 focus:border-brand-dark py-2 outline-none text-brand-dark font-bold text-lg transition-colors appearance-none cursor-pointer">
                      <option>선택하지 않음</option>
                      <option>지체장애</option>
                      <option>시각장애</option>
                      <option>청각장애</option>
                      <option>기타</option>
                    </select>
                  </div>
                </div>

                <button onClick={nextStep} className="mt-12 w-full py-4 rounded-xl bg-brand-dark text-white font-bold text-lg hover:bg-brand-dark/90 transition-colors pure-shadow">
                  정보 저장
                </button>
              </motion.div>
            )}

            {/* STEP 4: 가입 완료 */}
            {step === 4 && (
              <motion.div
                key="step4"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full flex flex-col items-center justify-center text-center mt-10"
              >
                <div className="w-24 h-24 rounded-full bg-brand-light flex items-center justify-center mb-8 pure-shadow text-white">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h1 className="text-4xl font-extrabold text-brand-dark mb-4 text-display-tight">가입 완료!</h1>
                <p className="text-gray-500 font-medium mb-12">이제 장애인 e스포츠 대회의<br/>모든 서비스를 이용하실 수 있습니다.</p>
                
                <Link to="/" className="w-full py-4 rounded-xl bg-brand-dark text-white font-bold text-lg hover:bg-brand-dark/90 transition-colors pure-shadow flex items-center justify-center">
                  메인 홈으로 이동
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
};

export default SignupPage;
