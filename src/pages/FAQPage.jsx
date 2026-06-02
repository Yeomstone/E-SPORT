import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingHeader from '../components/layout/FloatingHeader';

// 목업 데이터
const FAQ_DATA = [
  {
    category: '대회 참가',
    question: 'E-스포츠 대회 참가 신청은 어떻게 하나요?',
    answer: '대회 참가 신청은 메인 화면의 [대회 안내] 페이지에서 해당 종목을 선택하신 후, [참가 신청] 버튼을 클릭하여 양식을 작성해 주시면 됩니다. 신청 기간 내에만 접수가 가능합니다.'
  },
  {
    category: '계정 및 로그인',
    question: '아이디나 비밀번호를 잃어버렸습니다.',
    answer: '로그인 화면 하단의 [아이디/비밀번호 찾기] 메뉴를 이용해주세요. 가입 시 입력하신 이메일 혹은 휴대폰 번호 인증을 통해 임시 비밀번호를 발급받으실 수 있습니다.'
  },
  {
    category: '대회 규정',
    question: '아마추어 팀도 프로 대회에 참가할 수 있나요?',
    answer: '대회별로 참가 자격이 다릅니다. 일반적인 전국 아마추어 리그의 경우 누구나 참여 가능하지만, 프로 예선전의 경우 각 게임사의 공식 규정에 따른 랭크 및 나이 제한이 있을 수 있습니다. 상세 모집 요강을 확인해 주세요.'
  },
  {
    category: '커뮤니티',
    question: '자유게시판에 글을 쓰려면 어떻게 해야 하나요?',
    answer: '글쓰기는 회원가입 후 로그인한 상태에서만 가능합니다. 로그인 후 자유게시판 상단의 [새 글 쓰기] 버튼을 눌러 자유롭게 이야기를 남겨주세요.'
  },
  {
    category: '기타 문의',
    question: '대회장 오프라인 관람은 유료인가요?',
    answer: '대부분의 아마추어 결승전 및 지역 본선은 무료 관람이 가능합니다. 단, 지정 좌석제가 운영되는 특별전의 경우 별도의 티켓 예매가 필요할 수 있으며, 관련 안내는 공지사항을 통해 미리 알려드립니다.'
  }
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaqs = FAQ_DATA.filter(faq => 
    faq.question.includes(searchTerm) || faq.answer.includes(searchTerm)
  );

  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col font-sans relative">
      
      {/* 헤더 */}
      <FloatingHeader />

      {/* 상단 브랜딩 & 검색 배너 영역 */}
      <section className="relative w-full bg-brand-dark pt-40 pb-20 px-6 flex flex-col items-center justify-center overflow-hidden">
        {/* 배경 이미지 */}
        <motion.img 
          initial={{ scale: 1.0 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          src="/assets/esports_registration.png"
          alt="FAQ 배경" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/90 to-brand-dark/60" />
        
        {/* 콘텐츠 */}
        <div className="relative z-10 w-full max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="text-brand-light font-bold tracking-widest text-sm mb-4 block text-display-tight">
            고객 지원 센터
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter mb-6 text-display-tight break-keep">
            무엇을 도와드릴까요?
          </h1>
          <p className="text-gray-300 text-lg md:text-xl font-medium mb-12 text-display-tight break-keep">
            자주 묻는 질문을 통해 빠르고 정확한 답변을 확인하세요.
          </p>

          {/* 검색 바 */}
          <div className="w-full max-w-2xl relative shadow-2xl">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="궁금한 내용을 검색해 보세요"
              className="w-full py-5 pl-8 pr-16 text-xl font-bold text-gray-900 bg-white rounded-full outline-none focus:ring-4 focus:ring-brand-light/30 transition-all text-display-tight"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-brand-dark rounded-full text-white hover:bg-brand-light transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* 하단 FAQ 리스트 영역 */}
      <section className="flex-1 w-full max-w-4xl mx-auto px-6 py-20">
        
        <div className="mb-8 flex items-center justify-between border-b-2 border-brand-dark pb-4">
          <h2 className="text-3xl font-extrabold text-gray-900 text-display-tight">
            자주 묻는 질문 <span className="text-brand-light ml-2">{filteredFaqs.length}</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div 
                key={index} 
                className={`bg-white border transition-all duration-300 rounded-2xl overflow-hidden ${
                  openIndex === index ? 'border-brand-dark shadow-md' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {/* 질문 (Header) */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-6 flex items-center justify-between bg-white focus:outline-none text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-brand-light font-bold text-lg text-display-tight">Q.</span>
                    <span className="text-xl font-bold text-gray-900 text-display-tight break-keep pr-8">
                      {faq.question}
                    </span>
                  </div>
                  
                  {/* 펼침 화살표 아이콘 */}
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-400 flex-shrink-0"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </motion.div>
                </button>

                {/* 답변 (Body - Accordion) */}
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 pt-2 flex gap-4">
                        <span className="text-brand-dark font-extrabold text-lg text-display-tight">A.</span>
                        <p className="text-lg text-gray-700 leading-relaxed font-medium break-keep text-display-tight">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          ) : (
            <div className="py-20 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2 text-display-tight">검색 결과가 없습니다</h3>
              <p className="text-gray-400 text-lg font-medium text-display-tight">다른 키워드로 다시 검색해 보세요.</p>
            </div>
          )}
        </div>

      </section>
    </div>
  );
};

export default FAQPage;
