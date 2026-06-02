import React from 'react';

const HeroNoticeArea = () => {
  return (
    <section className="w-full bg-white py-10 border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row gap-8">
        
        {/* 좌측: 대회 요약 고시 명세서 */}
        <div className="w-full md:w-3/5 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-brand-dark tracking-tight mb-2">
              2026년 제1회 경기도 장애인 e스포츠 대회 개최 안내
            </h1>
            <p className="text-base text-gray-600 mb-6">
              장애인 e스포츠의 활성화 및 우수 선수 발굴을 위하여 아래와 같이 대회를 개최하오니 많은 참여 바랍니다.
            </p>
          </div>
          
          <div className="w-full">
            <table className="w-full text-sm border-t-2 border-brand-dark">
              <colgroup>
                <col className="w-1/4" />
                <col className="w-3/4" />
              </colgroup>
              <tbody>
                <tr>
                  <th scope="row">대회 일시</th>
                  <td className="font-bold text-brand-dark">2026. 09. 15.(화) 09:00 ~ 18:00</td>
                </tr>
                <tr>
                  <th scope="row">대회 장소</th>
                  <td>경기도 성남시 판교 e스포츠 경기장 (제1경기장)</td>
                </tr>
                <tr>
                  <th scope="row">접수 기간</th>
                  <td className="text-brand-light font-bold">2026. 08. 01.(토) ~ 2026. 08. 31.(월) 18:00 마감</td>
                </tr>
                <tr>
                  <th scope="row">참가 자격</th>
                  <td>경기도 내 거주 등록 장애인 (세부 요강 참조)</td>
                </tr>
                <tr>
                  <th scope="row">대회 종목</th>
                  <td>리그 오브 레전드, FC 온라인, 카트라이더: 드리프트</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex gap-2">
            <button className="flex-1 bg-brand-dark text-white py-3 font-bold border border-brand-dark hover:bg-white hover:text-brand-dark transition-colors flex items-center justify-center gap-2">
              <span>참가 신청 바로가기</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
            <button className="flex-1 bg-white text-gray-800 py-3 font-bold border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <span>대회 요강 다운로드 (PDF)</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            </button>
          </div>
        </div>

        {/* 우측: 메인 포스터 배너 영역 (직각 프레임 규격) */}
        <div className="w-full md:w-2/5 h-[400px] border border-gray-200 bg-gray-50 relative p-2 shadow-sm">
          <div className="w-full h-full border border-gray-300 bg-white relative overflow-hidden">
            {/* 대회 공식 포스터 이미지 삽입 */}
            <img 
              src="/assets/hero-temp.png" 
              alt="2026년 제1회 경기도 장애인 e스포츠 대회 포스터" 
              className="w-full h-full object-cover"
            />
            {/* 고대비 텍스트 라벨 (접근성) */}
            <div className="absolute top-0 left-0 bg-brand-light text-white px-3 py-1 font-bold text-sm">
              공식 포스터
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroNoticeArea;
