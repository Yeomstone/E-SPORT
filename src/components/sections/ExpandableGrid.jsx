import React from 'react';

const ExpandableGrid = () => {
  const notices = [
    {
      title: '2026년 대회 참가 접수',
      dept: '조직위',
      date: '08.01',
      desc: '모든 종목의 접수가 시작됩니다. 전용 시스템을 통해 본인 인증 후 신청을 완료해 주세요.',
      img: '/assets/esports_registration.png'
    },
    {
      title: '본선 대진표 확정 안내',
      dept: '운영본부',
      date: '09.10',
      desc: '판교 경기장에서 진행될 그랜드 파이널 대진표가 확정되었습니다. 선수들은 입장 시간을 엄수해 주세요.',
      img: '/assets/esport-01.png'
    },
    {
      title: '맞춤형 장비 승인 안내',
      dept: '심판위',
      date: '08.15',
      desc: '지체 장애인 참가자들의 특수 컨트롤러 사용 신청이 승인되었습니다. 목록을 확인해 주세요.',
      img: '/assets/adaptive_controllers.png'
    }
  ];

  return (
    // 이 컴포넌트는 오직 '섹션 3' 만을 담당하며 화면 높이(100vh)를 완전히 꽉 채움.
    // pt-32로 상단 헤더와의 겹침을 방지하고 상하 중앙 정렬로 안정감 부여.
    <section className="w-full h-full bg-white flex flex-col justify-center px-6 pt-32 pb-16">
      <div className="max-w-7xl mx-auto w-full flex flex-col h-full justify-center">
        
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between border-b-4 border-brand-dark pb-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tight break-keep text-display-tight pb-1">
            주요 소식 및 공지사항
          </h2>
          <span className="text-gray-500 font-bold tracking-widest mt-4 md:mt-0 font-sans">
            대회 최신 업데이트
          </span>
        </div>

        {/* 푸터와 분리되어 100vh를 독점하므로 카드 높이를 다시 시원하게 키움 (md:h-44) */}
        <div className="flex flex-col gap-4 md:gap-6">
          {notices.map((notice, idx) => {
            return (
              <div 
                key={idx}
                className="group relative overflow-hidden bg-brand-dark rounded-3xl transition-transform duration-300 hover:scale-[1.01] cursor-pointer flex flex-col md:flex-row pure-shadow md:h-44"
              >
                <div className="w-full md:w-5/12 p-6 flex items-center text-white border-b md:border-b-0 md:border-r border-white/10">
                  <div className="flex items-center gap-6 w-full">
                    <span className="text-lg font-bold tracking-widest w-16 text-brand-light font-sans shrink-0">
                      {notice.date}
                    </span>
                    <span className="text-2xl font-bold tracking-tight font-sans line-clamp-2">
                      {notice.title}
                    </span>
                  </div>
                </div>

                <div className="w-full md:w-7/12 h-full flex items-center relative overflow-hidden">
                  <div className="p-6 w-full md:w-2/3 flex flex-col justify-center h-full z-10 text-white/90 font-medium leading-relaxed break-keep relative font-sans">
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-transparent z-[-1]" />
                    <span className="text-brand-light font-bold text-xs mb-2">{notice.dept}</span>
                    <p className="text-sm line-clamp-2">{notice.desc}</p>
                    <button className="mt-4 px-4 py-1.5 bg-white/10 hover:bg-white text-white hover:text-brand-dark rounded-full text-xs font-bold w-fit transition-colors">
                      자세히 보기
                    </button>
                  </div>

                  <div className="absolute top-0 right-0 w-1/2 h-full z-0 overflow-hidden">
                    <img 
                      src={notice.img} 
                      alt={notice.title} 
                      className="w-full h-full object-cover opacity-50 transform transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ExpandableGrid;
