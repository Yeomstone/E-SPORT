import React from 'react';

const HeroInfoTable = () => {
  return (
    <section id="hero" className="snap-section w-full min-h-screen bg-bg-offwhite flex items-center justify-center py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* 타이포그래피 타이틀 영역 - 굵기 완화 및 한글화 */}
        <div className="w-full lg:w-5/12 flex flex-col justify-center">
          <span className="text-brand-light font-bold text-lg mb-4 tracking-widest">
            2026 Gyeonggi-do
          </span>
          <h1 className="text-5xl md:text-6xl text-brand-dark font-bold leading-[1.2] break-keep">
            한계를 넘어선<br/>
            새로운 도약
          </h1>
          <p className="mt-8 text-lg text-text-sub leading-relaxed font-medium break-keep">
            장애의 장벽을 허물고 누구나 주인공이 될 수 있는 무대, 경기도 장애인 e스포츠 대회 요강을 안내해 드립니다.
          </p>
        </div>

        {/* 
          AI 뱃지 냄새를 완전히 걷어낸 미니멀 텍스트 그리드 
          - 둥근 테두리, 뱃지 박스를 전부 버리고 선과 면, 여백으로만 승부 
        */}
        <div className="w-full lg:w-7/12">
          <div className="flex flex-col border-t-2 border-brand-dark">
            
            <div className="flex flex-col md:flex-row py-8 border-b border-gray-200">
              <div className="w-full md:w-1/3 text-brand-dark font-bold text-lg mb-2 md:mb-0">
                일시 및 장소
              </div>
              <div className="w-full md:w-2/3 flex flex-col gap-1">
                <span className="text-xl font-bold text-gray-900">2026. 09. 15. (화) 09:00</span>
                <span className="text-gray-600">판교 e스포츠 경기장 (제1경기장)</span>
                <span className="text-sm text-gray-500 mt-2">* 온라인 예선: 각 자택 및 지정 PC방 비대면 접속</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row py-8 border-b border-gray-200">
              <div className="w-full md:w-1/3 text-brand-dark font-bold text-lg mb-2 md:mb-0">
                접수 기간
              </div>
              <div className="w-full md:w-2/3 flex flex-col gap-1">
                <span className="text-xl font-bold text-gray-900">2026. 08. 01. ~ 08. 31.</span>
                <span className="text-gray-600">공식 포털 내 온라인 접수 (선착순 마감 가능)</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row py-8 border-b border-gray-200">
              <div className="w-full md:w-1/3 text-brand-dark font-bold text-lg mb-2 md:mb-0">
                참가 대상
              </div>
              <div className="w-full md:w-2/3 flex flex-col gap-1">
                <span className="text-xl font-bold text-gray-900">경기도 내 거주 등록 장애인</span>
                <span className="text-gray-600">지체, 시각, 청각 등 세부 종목별 자격 요강 참조</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row py-8 border-b border-gray-200">
              <div className="w-full md:w-1/3 text-brand-dark font-bold text-lg mb-2 md:mb-0">
                경기 종목
              </div>
              <div className="w-full md:w-2/3 flex flex-wrap gap-x-6 gap-y-2">
                {/* 뱃지가 아닌 미니멀한 텍스트 나열형 구분 */}
                <span className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-light rounded-full"></span> 리그 오브 레전드
                </span>
                <span className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-light rounded-full"></span> FC 온라인
                </span>
                <span className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-light rounded-full"></span> 카트라이더
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroInfoTable;
