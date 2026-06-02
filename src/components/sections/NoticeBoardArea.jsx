import React from 'react';

const NoticeBoardArea = () => {
  const notices = [
    { id: 1, title: '2026년 경기도 장애인 e스포츠 대회 참가 신청 접수 안내', date: '2026-08-01', isNew: true },
    { id: 2, title: '대회 예선전 대진표 및 경기 일정 공고', date: '2026-07-28', isNew: true },
    { id: 3, title: '참가 선수 지참물 및 접근성 기기 승인 기준 안내', date: '2026-07-20', isNew: false },
    { id: 4, title: '경기장 내 주차장 이용 및 교통편 지원 안내', date: '2026-07-15', isNew: false },
    { id: 5, title: '자원봉사자 모집 공고 (활동 시간 부여)', date: '2026-07-10', isNew: false },
  ];

  return (
    <section className="w-full bg-white py-12 border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row gap-8">
        
        {/* 공지사항 리스트 (좌측) */}
        <div className="w-full md:w-2/3">
          <div className="flex justify-between items-end border-b-2 border-brand-dark pb-2 mb-4">
            <h2 className="text-2xl font-bold text-gray-800">공지사항</h2>
            <a href="#" className="text-sm text-gray-600 hover:text-brand-dark hover:underline flex items-center gap-1">
              더보기 
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            </a>
          </div>

          <ul className="flex flex-col">
            {notices.map((notice) => (
              <li key={notice.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <a href="#" className="flex justify-between items-center px-2 py-3 w-full outline-none focus:bg-gray-100">
                  <div className="flex items-center gap-2 truncate max-w-[80%]">
                    {notice.isNew && (
                      <span className="inline-block bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5" aria-label="새글">
                        N
                      </span>
                    )}
                    <span className="text-base text-gray-800 truncate hover:underline">
                      {notice.title}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500 flex-shrink-0">{notice.date}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* 팝업존 및 퀵배너 (우측 멀티 그리드) */}
        <div className="w-full md:w-1/3">
          <div className="border-b-2 border-gray-300 pb-2 mb-4">
            <h2 className="text-2xl font-bold text-gray-800">알림판 / 바로가기</h2>
          </div>
          
          <div className="flex flex-col gap-4">
            {/* 배너 1 */}
            <a href="#" className="block w-full h-28 border border-gray-300 bg-[#E0F2FE] hover:border-brand-dark transition-colors relative overflow-hidden group outline-none">
              <div className="p-4 flex flex-col justify-center h-full">
                <span className="text-sm font-bold text-brand-light mb-1">관람 안내</span>
                <span className="text-lg font-extrabold text-brand-dark group-hover:underline">현장 관람 사전 예약하기</span>
              </div>
              <div className="absolute right-0 bottom-0 w-20 h-20 bg-brand-light opacity-10 rounded-tl-full"></div>
            </a>
            
            {/* 배너 2 */}
            <a href="#" className="block w-full h-28 border border-gray-300 bg-[#F3F4F6] hover:border-gray-500 transition-colors relative overflow-hidden group outline-none">
              <div className="p-4 flex flex-col justify-center h-full">
                <span className="text-sm font-bold text-gray-500 mb-1">소통 창구</span>
                <span className="text-lg font-extrabold text-gray-800 group-hover:underline">선수 전용 커뮤니티 게시판</span>
              </div>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default NoticeBoardArea;
