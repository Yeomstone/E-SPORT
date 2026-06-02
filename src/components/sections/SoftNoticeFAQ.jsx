import React, { useState } from 'react';

const SoftNoticeFAQ = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const notices = [
    { title: '2026년 경기도 장애인 e스포츠 대회 참가 신청 접수', date: '2026.08.01', isNew: true },
    { title: '예선전 대진표 및 온라인 경기 채널 안내', date: '2026.07.28', isNew: true },
    { title: '참가 선수 개인 맞춤형 특수 컨트롤러 승인 기준', date: '2026.07.20', isNew: false },
    { title: '판교 경기장 휠체어 전용 이동 동선 및 주차 공간 안내', date: '2026.07.15', isNew: false },
  ];

  const faqs = [
    {
      q: "지체장애인 참가자의 경우, 개인 맞춤형 컨트롤러 사용이 되나요?",
      a: "네, 공정한 심사를 거친 후 사용이 가능합니다. 사전에 모델명과 규격을 사무국으로 제출해 주세요."
    },
    {
      q: "본선 현장 관람을 위한 사전 예약은 어떻게 하나요?",
      a: "홈페이지 우측 [현장 관람 사전 예약] 배너를 통해 원하시는 날짜와 인원을 접수하실 수 있습니다."
    }
  ];

  return (
    <section className="w-full bg-bg-offwhite py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 좌측: 공지사항 (소프트 라운드 카드) */}
        <div className="bg-white p-8 md:p-10 rounded-3xl soft-shadow border border-gray-100 flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-extrabold text-brand-dark">최신 공지사항</h2>
            <button className="text-sm font-bold text-gray-400 hover:text-brand-light transition-colors">
              전체보기
            </button>
          </div>
          
          <div className="flex flex-col gap-2">
            {notices.map((notice, idx) => (
              <a key={idx} href="#" className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-colors group focus:outline-none focus:ring-2 focus:ring-brand-light/50">
                <div className="flex items-center gap-3">
                  {notice.isNew && <span className="px-2 py-0.5 rounded-lg bg-brand-light/10 text-brand-light text-xs font-extrabold">NEW</span>}
                  <span className="text-gray-800 font-bold group-hover:text-brand-dark transition-colors line-clamp-1">{notice.title}</span>
                </div>
                <span className="text-sm text-gray-400 mt-2 md:mt-0 font-medium flex-shrink-0">{notice.date}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 우측: FAQ 아코디언 및 배너 (소프트 라운드 카드) */}
        <div className="flex flex-col gap-8 h-full">
          
          {/* FAQ 아코디언 영역 */}
          <div className="bg-white p-8 md:p-10 rounded-3xl soft-shadow border border-gray-100 flex-1">
            <h2 className="text-2xl font-extrabold text-brand-dark mb-6">자주 묻는 질문</h2>
            <div className="flex flex-col gap-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50 transition-all">
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full p-5 text-left flex justify-between items-center focus:outline-none focus:bg-gray-100"
                  >
                    <span className="font-bold text-gray-800 pr-4">{faq.q}</span>
                    <svg className={`w-5 h-5 text-brand-light transform transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  {openFaq === idx && (
                    <div className="p-5 pt-0 text-gray-600 leading-relaxed font-medium">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 포인트 배너 */}
          <a href="#" className="w-full h-28 bg-gradient-to-r from-brand-dark to-indigo-800 rounded-3xl soft-shadow p-6 flex items-center justify-between group overflow-hidden relative">
            <div className="flex flex-col relative z-10">
              <span className="text-white/80 font-bold text-sm">해결되지 않은 궁금증이 있으신가요?</span>
              <span className="text-white font-extrabold text-xl group-hover:underline">1:1 온라인 민원 접수하기</span>
            </div>
            {/* 장식용 글로우 원 */}
            <div className="absolute right-[-20px] bottom-[-40px] w-32 h-32 bg-white/10 rounded-full blur-xl transition-transform group-hover:scale-150" />
            <svg className="w-8 h-8 text-white relative z-10 transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </a>

        </div>

      </div>
    </section>
  );
};

export default SoftNoticeFAQ;
