import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FloatingHeader from '../components/layout/FloatingHeader';

// 종목 데이터
const gamesData = [
  { id: 1, urlId: 'lol', name: 'LEAGUE OF LEGENDS', category: 'PC 온라인', desc: '5 vs 5 팀전 풀리그', image: '/assets/esport-01.png' },
  { id: 2, urlId: 'fc', name: 'FC ONLINE', category: 'PC 온라인', desc: '개인전 토너먼트', image: '/assets/esport-02.png' },
  { id: 3, urlId: 'kart', name: 'KARTRIDER RUSH+', category: '모바일', desc: '개인 스피드전', image: '/assets/esports_registration.png' },
  { id: 4, urlId: 'tekken', name: 'TEKKEN 8', category: '콘솔 (PS5)', desc: '개인전 토너먼트', image: '/assets/adaptive_controllers.png' },
];

// 일정 데이터
const scheduleData = [
  { id: 1, date: '2026. 10. 15', time: '10:00', title: '개막식 및 예선 조추첨', location: '메인 스테이지' },
  { id: 2, date: '2026. 10. 15 - 16', time: '13:00', title: '종목별 그룹 예선전', location: '제 1~3 경기장' },
  { id: 3, date: '2026. 10. 17', time: '14:00', title: '종목별 4강 본선', location: '메인 스테이지' },
  { id: 4, date: '2026. 10. 18', time: '17:00', title: '그랜드 파이널 및 폐막식', location: '메인 스테이지' },
];

const InfoPage = () => {
  const [hoveredGame, setHoveredGame] = useState(gamesData[0].image);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-bg-offwhite flex flex-col font-sans relative overflow-x-hidden pt-24 pb-32">
      <FloatingHeader />

      {/* 1. Hero 및 개요 섹션 */}
      <section className="w-full max-w-7xl mx-auto px-6 mt-16 mb-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <span className="text-brand-light font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            The 2026 Tournament
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-brand-dark tracking-tighter text-display-tight uppercase leading-none">
            About<br />Tournament
          </h1>
          <p className="mt-8 text-gray-500 font-medium text-lg md:text-xl max-w-2xl leading-relaxed break-keep">
            우리는 한계라는 단어를 지우고, 가능성이라는 새로운 스크립트를 써 내려갑니다. 
            가장 공정하고 뜨거운 무대, 2026 전국 장애인 e스포츠 대회의 모든 것을 확인하세요.
          </p>
        </motion.div>
      </section>

      {/* 2. 종목 소개 섹션 (Hover Reveal UI) */}
      <section className="w-full relative py-32 bg-brand-dark text-white overflow-hidden">
        {/* 호버된 배경 이미지 (Framer Motion AnimatePresence로 페이드 전환) */}
        <div className="absolute inset-0 z-0 opacity-30 mix-blend-screen pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.img
              key={hoveredGame}
              src={hoveredGame}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full h-full object-cover grayscale"
              alt="게임 배경"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-brand-dark/70" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-display-tight">
              Official Games
            </h2>
            <p className="text-brand-light mt-2 font-bold tracking-widest uppercase">공식 경기 종목</p>
          </div>

          <div className="flex flex-col border-t border-white/20">
            {gamesData.map((game, index) => (
              <motion.div
                key={game.id}
                onMouseEnter={() => setHoveredGame(game.image)}
                onClick={() => navigate(`/board/${game.urlId}`)}
                className="group flex flex-col md:flex-row md:items-center justify-between py-10 md:py-16 border-b border-white/20 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex flex-col">
                  <span className="text-white/50 text-sm font-bold tracking-[0.2em] mb-2 transition-colors group-hover:text-brand-light">
                    0{index + 1} — {game.category}
                  </span>
                  <h3 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-display-tight py-2 leading-tight transition-transform duration-500 group-hover:translate-x-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-light">
                    {game.name}
                  </h3>
                </div>
                <div className="mt-4 md:mt-0 flex items-center gap-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <span className="text-lg font-bold text-white/90">{game.desc}</span>
                  <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white transform -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 일정 및 장소 (Timeline UI) */}
      <section className="w-full max-w-5xl mx-auto px-6 pt-32">
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight text-display-tight">
            Schedule & Venue
          </h2>
          <p className="text-gray-500 mt-2 font-bold tracking-widest uppercase">대회 일정 및 장소</p>
        </div>

        <div className="relative border-l-4 border-gray-200 ml-4 md:ml-1/2 md:translate-x-[-2px]">
          {scheduleData.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className={`mb-16 relative flex items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* 타임라인 노드 (동그라미) */}
              <div className="absolute left-[-11px] md:left-1/2 md:-ml-[11px] w-5 h-5 rounded-full bg-brand-light border-4 border-white pure-shadow z-10" />
              
              {/* 콘텐츠 */}
              <div className="ml-8 md:ml-0 w-full md:w-1/2 flex flex-col justify-center">
                <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end md:text-right md:pr-12' : 'md:items-start md:pl-12'}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-brand-dark text-white text-xs font-bold rounded-full tracking-wider">{item.date}</span>
                    <span className="text-brand-light font-bold text-sm">{item.time}</span>
                  </div>
                  <h4 className="text-2xl font-extrabold text-brand-dark text-display-tight mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 font-bold flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {item.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* 장소 요약 카드 */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-8 md:p-12 bg-white rounded-3xl pure-shadow flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h4 className="text-2xl font-extrabold text-brand-dark mb-2">국립 e스포츠 경기장 (오프라인)</h4>
            <p className="text-gray-500 font-medium mb-4">대회 기간 동안 모든 경기는 오프라인 메인 스타디움에서 진행되며, 온라인 중계가 동시 송출됩니다.</p>
            <button className="px-6 py-3 bg-brand-dark text-white font-bold rounded-xl hover:bg-brand-dark/90 transition-colors">
              지도에서 보기
            </button>
          </div>
          <div className="w-full md:w-1/3 aspect-video bg-gray-200 rounded-xl overflow-hidden">
            <img src="/assets/esports_registration.png" alt="경기장 전경" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default InfoPage;
