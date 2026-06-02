import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NoticeAndFAQ = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const notices = [
    { title: '2026년 경기도 장애인 e스포츠 대회 참가 신청 접수', date: '2026.08.01', dept: '대외협력처' },
    { title: '예선전 대진표 및 온라인 경기 채널 안내', date: '2026.07.28', dept: '경기운영본부' },
    { title: '참가 선수 개인 맞춤형 특수 컨트롤러 승인 기준', date: '2026.07.20', dept: '심판위원회' },
    { title: '판교 경기장 휠체어 전용 이동 동선 및 주차 공간 안내', date: '2026.07.15', dept: '시설관리팀' },
  ];

  const faqs = [
    {
      q: "지체장애인 참가자의 경우, 개인 맞춤형 특수 컨트롤러를 사용할 수 있나요?",
      a: "네, 공정한 경기 운영을 위해 사전에 [1:1 문의] 게시판을 통해 기종과 사양을 제출하여 심판진의 승인을 받아야 합니다."
    },
    {
      q: "시각장애인 참가자를 위한 화면 읽기 프로그램이 지원되나요?",
      a: "기본 접근성 도구가 설치되어 있으며, 경기 전 본인에게 맞는 세팅 시간을 별도로 30분 제공합니다."
    }
  ];

  return (
    <section className="w-full bg-white py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* 공지사항 보드 (순수 형태 분할) */}
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-4xl text-display-tight font-extrabold text-brand-dark uppercase">
              Notice Board
            </h2>
            <a href="#" className="text-sm font-bold text-gray-400 hover:text-brand-light transition-colors">
              VIEW ALL
            </a>
          </div>
          
          <div className="flex flex-col">
            {notices.map((notice, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-bg-offwhite mb-3 rounded-2xl hover:bg-brand-dark hover:pure-shadow transition-all duration-300 focus:outline-none"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <span className="text-xs font-bold text-gray-400 group-hover:text-brand-light/70 uppercase tracking-widest w-24">
                    {notice.dept}
                  </span>
                  <span className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors line-clamp-1">
                    {notice.title}
                  </span>
                </div>
                <span className="text-sm text-gray-400 group-hover:text-brand-light font-medium mt-2 md:mt-0 flex-shrink-0">
                  {notice.date}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 아코디언 FAQ 및 민원 연동 (순수 형태 분할) */}
        <div className="flex flex-col h-full">
          <h2 className="text-4xl text-display-tight font-extrabold text-brand-dark uppercase mb-8">
            FAQ & Support
          </h2>
          
          <div className="flex flex-col gap-4 mb-8">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-bg-offwhite rounded-2xl overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-6 text-left flex justify-between items-center focus:outline-none"
                >
                  <span className="font-bold text-gray-800 text-lg pr-4">{faq.q}</span>
                  <div className={`w-8 h-8 flex items-center justify-center rounded-full bg-white pure-shadow text-brand-dark transform transition-transform ${openFaq === idx ? 'rotate-45 bg-brand-dark text-white' : ''}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 text-gray-600 font-medium leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-auto bg-brand-dark text-white rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between pure-shadow relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-brand-light/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="flex flex-col relative z-10">
              <span className="font-bold text-brand-light mb-1">도움이 더 필요하신가요?</span>
              <span className="text-2xl font-extrabold">온라인 1:1 민원 접수</span>
            </div>
            <button className="mt-4 md:mt-0 relative z-10 w-12 h-12 bg-white text-brand-dark rounded-full flex items-center justify-center hover:bg-brand-light hover:text-white transition-colors focus:outline-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path></svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default NoticeAndFAQ;
