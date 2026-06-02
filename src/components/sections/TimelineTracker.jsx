import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SCHEDULES = [
  {
    id: 'recruit',
    label: '참가자 접수',
    date: '2026.08.01 - 08.31',
    title: '전국 장애인 e스포츠 선수 모집',
    desc: '경기도 내 거주 등록 장애인을 대상으로 온라인 참가 접수를 진행합니다. 각 종별 세부 자격은 요강을 확인해 주세요.',
    color: 'bg-brand-light'
  },
  {
    id: 'preliminary',
    label: '온라인 예선',
    date: '2026.09.05 - 09.06',
    title: '비대면 온라인 예선전',
    desc: '접근성 보조 기기를 활용한 각 가정 및 지정 PC방에서의 비대면 온라인 예선 토너먼트가 시작됩니다.',
    color: 'bg-indigo-500'
  },
  {
    id: 'final',
    label: '결선 및 시상',
    date: '2026.09.15',
    title: '판교 e스포츠 경기장 그랜드 파이널',
    desc: '최종 본선 진출자들의 오프라인 무대. 경기도 판교 경기장에서 최고의 플레이어들이 모여 챔피언을 가립니다.',
    color: 'bg-brand-dark'
  }
];

const TimelineTracker = () => {
  const [activeId, setActiveId] = useState(SCHEDULES[0].id);

  const activeIndex = SCHEDULES.findIndex(s => s.id === activeId);
  const activeSchedule = SCHEDULES[activeIndex];

  return (
    <section className="w-full bg-bg-offwhite py-20 relative overflow-hidden">
      {/* 배경 장식 원형 글로우 */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-light/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-12 items-center">
        
        {/* 좌측: 인터랙티브 타임라인 네비게이터 */}
        <div className="w-full md:w-1/3 flex flex-col relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-10 tracking-tight">
            대회 주요 일정
          </h2>
          
          <div className="flex flex-col gap-6 relative">
            {/* 타임라인 연결 선 */}
            <div className="absolute left-[15px] top-[20px] bottom-[20px] w-0.5 bg-gray-200 z-0" />
            
            {SCHEDULES.map((schedule, idx) => {
              const isActive = schedule.id === activeId;
              return (
                <button
                  key={schedule.id}
                  onClick={() => setActiveId(schedule.id)}
                  className="relative z-10 flex items-center gap-6 group focus:outline-none text-left"
                >
                  {/* 동그라미 인디케이터 */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isActive ? schedule.color : 'bg-gray-200 group-hover:bg-gray-300'}`}>
                    {isActive && (
                      <motion.div
                        layoutId="timelineActiveRing"
                        className="w-3 h-3 bg-white rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      />
                    )}
                  </div>
                  
                  {/* 라벨 */}
                  <div className="flex flex-col">
                    <span className={`text-xl font-bold transition-colors ${isActive ? 'text-brand-dark' : 'text-gray-500'}`}>
                      {schedule.label}
                    </span>
                    <span className="text-sm text-gray-400 font-medium">{schedule.date}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 우측: 상세 정보 표시 영역 (애니메이션 페이드 인/아웃) */}
        <div className="w-full md:w-2/3 h-full min-h-[350px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSchedule.id}
              initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(5px)' }}
              transition={{ duration: 0.3 }}
              className="w-full h-full bg-white p-10 md:p-14 rounded-3xl soft-shadow border border-gray-100 flex flex-col justify-center relative overflow-hidden"
            >
              {/* 장식용 사이드 바 */}
              <div className={`absolute left-0 top-0 bottom-0 w-2 ${activeSchedule.color}`} />
              
              <div className="inline-block px-4 py-2 bg-gray-100 text-gray-600 font-bold rounded-xl w-fit text-sm mb-4">
                {activeSchedule.date}
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                {activeSchedule.title}
              </h3>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
                {activeSchedule.desc}
              </p>

              <button className="mt-10 px-8 py-4 bg-brand-dark text-white rounded-xl font-bold w-fit hover:bg-brand-light transition-colors soft-shadow focus:outline-none focus:ring-4 focus:ring-brand-light/30">
                대회 요강 상세 보기
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default TimelineTracker;
