import React, { useState } from 'react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "지체장애인 참가자의 경우, 개인 맞춤형 특수 컨트롤러를 사용할 수 있나요?",
      a: "네, 가능합니다. 단, 공정한 경기 운영을 위해 대회 2주일 전까지 [1:1 문의] 게시판을 통해 컨트롤러의 기종과 사양을 제출하여 심판진의 승인을 받아야 합니다."
    },
    {
      q: "시각장애인 참가자를 위한 화면 읽기 프로그램이나 접근성 설정이 지원되나요?",
      a: "지원됩니다. 공식 경기 PC에는 윈도우 기본 접근성 도구 및 주요 화면 읽기 프로그램이 설치되어 있으며, 경기 전 본인에게 맞는 세팅 시간을 별도로 30분 제공합니다."
    },
    {
      q: "보호자 또는 활동지원사가 경기석 근처에 대기할 수 있나요?",
      a: "원활한 경기 진행과 부정행위 방지를 위해 경기 중에는 대기 구역(선수석 후방 5m 지점)에 착석하셔야 합니다. 단, 세팅 시간 및 휴식 시간에는 자유로운 접근이 가능합니다."
    }
  ];

  return (
    <section className="w-full bg-gray-50 py-12 border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center">
        
        <h2 className="text-2xl font-bold text-gray-800 mb-8 w-full border-b-2 border-gray-300 pb-2">
          자주 묻는 질문 (FAQ)
        </h2>

        {/* 아코디언 FAQ 리스트 */}
        <div className="w-full border-t border-gray-300 mb-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-300">
              <button
                className="w-full flex justify-between items-center py-4 px-2 text-left hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                aria-expanded={openIndex === index}
              >
                <div className="flex gap-4">
                  <span className="font-extrabold text-brand-light">Q</span>
                  <span className="font-bold text-gray-800 text-lg">{faq.q}</span>
                </div>
                <svg className={`w-5 h-5 text-gray-500 transform transition-transform ${openIndex === index ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              
              {openIndex === index && (
                <div className="bg-white p-6 pl-10 border-t border-gray-100 flex gap-4 text-base text-gray-700 leading-relaxed">
                  <span className="font-extrabold text-brand-dark">A</span>
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 민원 안내 박스 */}
        <div className="w-full bg-white border border-brand-dark p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-800">해결되지 않은 궁금증이 있으신가요?</span>
            <span className="text-gray-600">더 자세한 문의는 대외협력처<strong className="text-brand-dark ml-1">(031-123-4567)</strong>로 연락 주시기 바랍니다.</span>
          </div>
          <button className="whitespace-nowrap bg-brand-dark text-white px-8 py-3 font-bold border border-brand-dark hover:bg-white hover:text-brand-dark transition-colors flex items-center gap-2">
            1:1 문의하기 접수창
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
