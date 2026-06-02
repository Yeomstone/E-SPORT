import React from 'react';
import WaveButton from '../ui/WaveButton';

const InlineInput = ({ placeholder, type = 'text', width = 'w-48', ...props }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`inline-block border-b-4 border-gray-300 bg-brand-highlight/20 text-brand-dark px-2 py-1 mx-2 focus:outline-none focus:border-brand-light focus:bg-brand-highlight/60 transition-colors duration-300 placeholder:text-gray-400 font-bold ${width}`}
      {...props}
    />
  );
};

const InlineSelect = ({ children, width = 'w-64', ...props }) => {
  return (
    <select
      className={`inline-block border-b-4 border-gray-300 bg-brand-highlight/20 text-brand-dark px-2 py-1 mx-2 focus:outline-none focus:border-brand-light focus:bg-brand-highlight/60 transition-colors duration-300 font-bold cursor-pointer appearance-none ${width}`}
      {...props}
    >
      {children}
    </select>
  );
};

const ApplicationSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('혁신적인 폼을 통한 참가 신청이 완료되었습니다!');
  };

  return (
    <section id="apply" className="snap-start relative w-full min-h-screen pt-32 flex flex-col justify-between bg-bg-offwhite">
      
      {/* 폼 영역 (중앙 배치) */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 pb-20">
        <div className="max-w-5xl w-full bg-white p-12 md:p-20 rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden">
          
          {/* 장식용 코너 그래픽 */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-light/10 rounded-full blur-2xl" />

          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tight mb-4">대회 참가 신청서</h2>
            <p className="text-xl text-text-sub font-medium">아래의 빈칸을 글을 읽듯 자연스럽게 채워주세요.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* 문장형 폼 (Natural Language Form) */}
            <div className="text-2xl md:text-4xl font-light text-text-main leading-[2.5] tracking-tight">
              안녕하세요. 저는 
              <InlineInput placeholder="이름 (실명)" required /> 
              입니다. <br className="hidden md:block" />
              이번 제1회 전국 장애인 e스포츠 대회 
              <InlineSelect required>
                <option value="" disabled selected hidden>종목 선택</option>
                <option value="lol">리그 오브 레전드</option>
                <option value="fc">FC 온라인</option>
                <option value="kart">카트라이더: 드리프트</option>
              </InlineSelect>
              에 참가하고 싶습니다. <br className="hidden md:block" />
              저의 연락처는 
              <InlineInput type="tel" placeholder="010-0000-0000" width="w-64" required />
              이며, <br className="hidden md:block" />
              경기 진행 시 필요한 보조 기기나 접근성 지원 사항으로 
              <InlineInput placeholder="필요 사항 (선택)" width="w-80" />
              을(를) 요청합니다.
            </div>

            {/* 대형 인터랙티브 제출 버튼 */}
            <div className="mt-20 max-w-sm mx-auto">
              <WaveButton type="submit" ariaLabel="참가 신청서 제출하기">
                위 내용으로 신청 완료하기
              </WaveButton>
            </div>
          </form>
        </div>
      </div>

      {/* 
        푸터 (Footer) 영역 
        - 풀페이지 스크롤 100vh 제약을 피하기 위해 이 섹션 최하단에 자연스럽게 붙임
        - 별도의 snap-start 요소가 아니므로 스냅 시 텅 비어보이는 현상 제거 
      */}
      <footer className="w-full bg-brand-dark py-12 text-center text-white/60 shrink-0">
        <p className="text-lg md:text-xl font-light mb-2">제1회 전국 장애인 e스포츠 대회</p>
        <p className="text-sm">© 2026 조직위원회. All rights reserved. (문의: 02-1234-5678)</p>
      </footer>
    </section>
  );
};

export default ApplicationSection;
