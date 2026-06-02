import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FloatingHeader from '../components/layout/FloatingHeader';

// 커뮤니티 자유게시판 더미 데이터 (한 페이지 10개 기준)
const communityPosts = [
  { id: 10, title: '결승전 티켓 양도 구합니다 제발요 ㅠㅠ', author: '티켓팅실패자', date: '5분 전', views: 42, likes: 0 },
  { id: 9, title: '🔥 이번 예선전 스크림 파티 구합니다 (티어 다이아 이상)', author: '에임마스터', date: '10분 전', views: 128, likes: 12 },
  { id: 8, title: '카트라이더 러쉬플러스 팀전 나갈 분 2명 구해요!', author: '드리프트장인', date: '1시간 전', views: 85, likes: 4 },
  { id: 7, title: '대회장 근처에 휠체어 접근 편한 식당 아시는 분?', author: '미식가', date: '2시간 전', views: 145, likes: 21 },
  { id: 6, title: 'FC 온라인 패드 유저들 키 세팅 어떻게 하시나요', author: '패드초보', date: '3시간 전', views: 230, likes: 8 },
  { id: 5, title: '특수 컨트롤러 지참 기준 관련해서 문의 남겼는데 답변 왔네요', author: '하드웨어전문가', date: '어제', views: 312, likes: 35 },
  { id: 4, title: '우리 팀 로스터 평가 좀 해주세요 ㅋㅋㅋ', author: '강철멘탈', date: '어제', views: 405, likes: 22 },
  { id: 3, title: '작년 우승팀 결승전 플레이 다시 보는데 진짜 소름돋네요', author: '이츠포트', date: '2일 전', views: 512, likes: 44 },
  { id: 2, title: '다들 키보드 축 어떤 거 쓰시나요? 적축 vs 갈축 추천좀', author: '장비충', date: '2일 전', views: 288, likes: 5 },
  { id: 1, title: '드디어 2026 대회 예선 접수 시작했네요 다들 파이팅!', author: '고인물', date: '3일 전', views: 980, likes: 112 },
];

const CommunityPage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen w-full bg-bg-offwhite flex flex-col font-sans relative overflow-x-hidden pt-20">
      
      <FloatingHeader />

      {/* 1. Hero / Header Area */}
      <section className="relative w-full h-[40vh] md:h-[50vh] flex items-end justify-start overflow-hidden">
        {/* 배경 이미지 */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="/assets/adaptive_controllers.png" // 커뮤니티 대표 이미지
            alt="커뮤니티" 
            className="w-full h-full object-cover grayscale"
          />
          {/* 어두운 그라데이션 오버레이 */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/30" />
        </div>

        {/* 텍스트 영역 */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16 flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-brand-light font-bold tracking-[0.2em] uppercase text-sm mb-4 block">National E-Sports</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tighter text-display-tight drop-shadow-lg leading-none">
              Community
            </h1>
            <p className="mt-6 text-gray-300 font-bold tracking-widest text-lg md:text-xl uppercase">자유게시판</p>
          </motion.div>
        </div>
      </section>

      {/* 2. Board Content Area */}
      <section className="w-full max-w-7xl mx-auto px-6 py-16 flex flex-col">
        
        {/* 상단 툴바 (검색, 글쓰기) */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
          <div className="w-full md:w-96 relative group">
            <input 
              type="text" 
              placeholder="게시글 검색..." 
              className="w-full bg-white px-6 py-4 rounded-full border border-gray-200 outline-none focus:border-brand-dark font-medium text-gray-700 transition-colors"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-dark transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </div>
          
          <button 
            onClick={() => navigate('/community/write')}
            className="w-full md:w-auto px-8 py-4 bg-brand-dark text-white font-bold rounded-full hover:bg-brand-dark/90 transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
            새 글 쓰기
          </button>
        </div>

        {/* 게시글 리스트 (Ultra Clean & Practical) */}
        <div className="flex flex-col mt-2">
          {/* 테이블 헤더 (Table Header) */}
          <div className="hidden md:flex flex-row items-center py-3 px-2 bg-brand-dark text-white text-sm font-bold rounded-t-lg">
            <div className="w-16 text-center">번호</div>
            <div className="flex-1 text-center">제목</div>
            <div className="w-28 text-center">작성자</div>
            <div className="w-24 text-center">작성일</div>
            <div className="w-20 text-center">조회수</div>
          </div>
          
          {/* 본문 (Table Body) */}
          {communityPosts.map((post, index) => (
            <div 
              key={post.id}
              className="flex flex-col md:flex-row md:items-center py-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
            >
              {/* 좌측: 번호 & 제목 */}
              <div className="w-16 text-center text-gray-400 font-medium text-sm hidden md:block">
                {post.id}
              </div>
              
              <div className="flex-1 px-4 md:px-6">
                {/* 모바일에서만 보이는 번호 */}
                <span className="md:hidden text-gray-400 font-medium text-xs mr-2">No.{post.id}</span>
                <h3 className="text-base md:text-lg text-gray-900 font-medium truncate inline-block max-w-full">
                  {post.title}
                </h3>
              </div>
              
              {/* 우측: 메타데이터 */}
              <div className="mt-2 md:mt-0 flex items-center text-sm text-gray-500 w-full md:w-auto md:justify-end px-4 md:px-0">
                <span className="w-28 text-center truncate">{post.author}</span>
                <span className="w-24 text-center">{post.date}</span>
                <span className="w-20 text-center">조회 {post.views}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* 페이지네이션 */}
        <div className="mt-12 flex justify-center gap-2">
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-brand-dark transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg></button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center bg-brand-dark text-white font-bold pure-shadow">1</button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 font-bold hover:bg-gray-200 transition-colors">2</button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 font-bold hover:bg-gray-200 transition-colors">3</button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-brand-dark transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg></button>
        </div>

      </section>
    </div>
  );
};

export default CommunityPage;
