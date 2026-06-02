import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FloatingHeader from '../components/layout/FloatingHeader';

// 종목별 맵핑 데이터
const BOARD_INFO = {
  lol: {
    title: 'LEAGUE OF LEGENDS',
    category: 'PC 온라인',
    bgImage: '/assets/esport-01.png'
  },
  fc: {
    title: 'FC ONLINE',
    category: 'PC 온라인',
    bgImage: '/assets/esport-02.png'
  },
  kart: {
    title: 'KARTRIDER RUSH+',
    category: '모바일',
    bgImage: '/assets/esports_registration.png'
  },
  tekken: {
    title: 'TEKKEN 8',
    category: '콘솔 (PS5)',
    bgImage: '/assets/adaptive_controllers.png'
  }
};

// 종목별 공식 일정 및 공지 더미 데이터 (한 페이지 10개 기준)
const dummyPosts = [
  { id: 10, title: '[공지] 경기 중 서버 지연 문제에 대한 보상 규정 안내', author: '대회운영위원회', date: '2026.10.16', views: 340, isNotice: true },
  { id: 9, title: '[공지] 2026 전국 장애인 e스포츠 대회 종목 공식 규정 안내', author: '대회운영위원회', date: '2026.10.01', views: 850, isNotice: true },
  { id: 8, title: '대망의 결승전 오프라인 관람 안내 및 유의사항', author: '대회운영위원회', date: '2026.10.18', views: 1205, isNotice: false },
  { id: 7, title: '4강 진출팀 확정 및 경기 시간 변경 안내', author: '운영자', date: '2026.10.17', views: 512, isNotice: false },
  { id: 6, title: '8강 B조 경기 다시보기(VOD) 업로드 안내', author: '운영자', date: '2026.10.17', views: 420, isNotice: false },
  { id: 5, title: '조별 예선 2일차 경기 결과 요약', author: '운영자', date: '2026.10.16', views: 290, isNotice: false },
  { id: 4, title: '선수단 휴게실 및 특수 장비 보관소 위치 안내', author: '운영자', date: '2026.10.16', views: 110, isNotice: false },
  { id: 3, title: '조별 예선 1일차 경기 결과 요약', author: '운영자', date: '2026.10.15', views: 310, isNotice: false },
  { id: 2, title: '16강 및 8강 그룹 스테이지 대진표 안내', author: '운영자', date: '2026.10.15', views: 420, isNotice: false },
  { id: 1, title: '개막식 일정 및 선수단 입장 순서 안내', author: '대회운영위원회', date: '2026.10.14', views: 760, isNotice: false },
];

const BoardPage = () => {
  const { gameId } = useParams();
  
  const currentBoard = BOARD_INFO[gameId] || BOARD_INFO['lol'];

  // 공지사항(isNotice: true)이 무조건 배열의 맨 위로 가도록 정렬
  const sortedPosts = [...dummyPosts].sort((a, b) => {
    if (a.isNotice && !b.isNotice) return -1;
    if (!a.isNotice && b.isNotice) return 1;
    return 0; // 둘 다 공지거나 둘 다 일반글이면 원래 순서 유지 (실제로는 날짜순 정렬 등 추가 가능)
  });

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
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={currentBoard.bgImage} 
            alt={currentBoard.title} 
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-12 flex flex-col md:flex-row md:items-end justify-between">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Link to="/info" className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-brand-dark transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              </Link>
              <span className="text-brand-light font-bold tracking-[0.2em] uppercase text-sm">{currentBoard.category}</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tighter text-display-tight drop-shadow-lg">
              {currentBoard.title}
            </h1>
            <p className="mt-4 text-gray-300 font-bold tracking-widest text-sm uppercase">Official Schedule & Notice</p>
          </motion.div>
        </div>
      </section>

      {/* 2. Board Content Area */}
      <section className="w-full max-w-7xl mx-auto px-6 py-16 flex flex-col">
        
        {/* 상단 툴바 (커뮤니티 글쓰기 버튼 제거, 단순 리스트 안내 텍스트) */}
        <div className="flex items-end justify-between mb-8 border-b-2 border-brand-dark pb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-brand-dark">대회 일정 및 공식 공지</h2>
            <p className="text-sm font-bold text-gray-500 mt-1">해당 종목의 세부 대진표와 공지사항을 확인하세요.</p>
          </div>
        </div>

        {/* 게시글 리스트 (Ultra Clean & Practical) */}
        <div className="flex flex-col mt-8">
          {/* 테이블 헤더 (Table Header) */}
          <div className="hidden md:flex flex-row items-center py-3 px-2 bg-brand-dark text-white text-sm font-bold rounded-t-lg">
            <div className="w-16 text-center">번호</div>
            <div className="flex-1 text-center">제목</div>
            <div className="w-32 text-center">작성자</div>
            <div className="w-28 text-center">작성일</div>
            <div className="w-20 text-center">조회수</div>
          </div>

          {/* 본문 (Table Body) */}
          {sortedPosts.map((post, index) => (
            <div 
              key={post.id}
              className={`flex flex-col md:flex-row md:items-center py-4 border-b cursor-pointer hover:bg-gray-50 ${post.isNotice ? 'bg-gray-50/80 border-gray-300' : 'border-gray-200'}`}
            >
              {/* 좌측: 번호 & 제목 */}
              <div className={`w-16 text-center font-medium text-sm hidden md:block ${post.isNotice ? 'text-blue-600' : 'text-gray-400'}`}>
                {post.isNotice ? '공지' : post.id}
              </div>
              
              <div className="flex-1 px-4 md:px-6">
                {/* 모바일에서만 보이는 번호 */}
                <span className={`md:hidden font-medium text-xs mr-2 ${post.isNotice ? 'text-blue-600' : 'text-gray-400'}`}>
                  {post.isNotice ? '[공지]' : `No.${post.id}`}
                </span>
                <h3 className={`text-base md:text-lg truncate inline-block max-w-full ${post.isNotice ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>
                  {post.title}
                </h3>
              </div>
              
              {/* 우측: 메타데이터 */}
              <div className="mt-2 md:mt-0 flex items-center text-sm text-gray-500 w-full md:w-auto md:justify-end px-4 md:px-0">
                <span className="w-32 text-center truncate">{post.author}</span>
                <span className="w-28 text-center">{post.date}</span>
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

export default BoardPage;
