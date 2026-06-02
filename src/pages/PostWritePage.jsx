import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PostWritePage = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 모두 입력해주세요.');
      return;
    }
    alert('게시글이 성공적으로 등록되었습니다!');
    navigate('/community');
  };

  // 좌측 텍스트 애니메이션 설정 (Stagger)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row font-sans overflow-hidden bg-white">
      
      {/* 좌측 35%: 감각적인 브랜딩 영역 & 애니메이션 */}
      <div className="hidden lg:flex w-[35%] relative bg-brand-dark flex-col justify-start pt-32 px-12 overflow-hidden group">
        
        {/* 서서히 움직이는 몽환적 배경 이미지 */}
        <motion.img 
          initial={{ scale: 1.0 }}
          animate={{ scale: 1.15 }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          src="/assets/esports_registration.png"
          alt="글쓰기 배경" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/95 via-brand-dark/80 to-brand-dark/40" />
        
        {/* 브랜딩 텍스트 (순차적 등장) */}
        <motion.div 
          className="relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={itemVariants} className="text-brand-light font-bold tracking-widest text-sm mb-6 block text-display-tight">
            E-스포츠 커뮤니티
          </motion.span>
          <motion.h1 variants={itemVariants} className="text-5xl lg:text-6xl font-extrabold text-white tracking-tighter leading-[1.2] mb-8 break-keep text-display-tight">
            여러분의<br />이야기를<br />들려주세요
          </motion.h1>
          <motion.p variants={itemVariants} className="text-gray-300 text-lg leading-relaxed font-medium break-keep text-display-tight">
            대회에 대한 뜨거운 열기부터<br />
            소소한 게이밍 일상까지.<br />
            이곳에서 자유롭게 남겨주세요.
          </motion.p>
          
          {/* 장식용 애니메이션 라인 */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "60px" }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            className="h-1 bg-brand-light mt-12"
          />
        </motion.div>
      </div>

      {/* 우측 65%: 에디토리얼(Magazine) 스타일 폼 영역 */}
      <div className="flex-1 h-screen overflow-y-auto bg-white flex flex-col relative pt-32 pb-12">
        <main className="w-full max-w-3xl mx-auto px-6 md:px-12 flex flex-col flex-1">
          
          {/* 타이틀 (좌측과 수평 라인 매칭) */}
          <div className="mb-12">
             <span className="text-gray-400 font-bold tracking-widest text-sm mb-4 block text-display-tight">자유게시판</span>
             <h2 className="text-5xl font-extrabold text-gray-900 tracking-tighter text-display-tight">새 글 쓰기</h2>
          </div>

          {/* 폼 (에디토리얼 타이포그래피 베이스) */}
          <form onSubmit={handleSubmit} className="flex flex-col flex-1 pb-12">
            
            <div className="flex flex-col flex-1">
              
              {/* 1. 제목 입력란 */}
              <div className="flex flex-col mb-12 relative">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="제목을 입력하세요"
                  className="w-full py-4 text-3xl font-bold text-gray-900 placeholder-gray-300 outline-none bg-transparent border-b border-gray-200 focus:border-brand-dark transition-colors peer text-display-tight"
                  autoFocus
                />
                <span className="absolute -top-3 left-0 text-xs font-bold text-brand-dark opacity-0 peer-focus:opacity-100 transition-opacity text-display-tight">
                  게시글 제목
                </span>
              </div>

              {/* 2. 본문 입력란 */}
              <div className="flex-1 flex flex-col relative">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="자유롭게 이야기를 작성해 주세요..."
                  className="w-full flex-1 py-6 text-xl font-medium text-gray-800 placeholder-gray-300 outline-none bg-transparent border-b border-gray-200 resize-none leading-loose focus:border-brand-dark transition-colors peer text-display-tight"
                />
                 <span className="absolute -top-3 left-0 text-xs font-bold text-brand-dark opacity-0 peer-focus:opacity-100 transition-opacity text-display-tight">
                  본문 내용
                </span>
              </div>
            </div>

            {/* 3. 하단 액션 버튼 */}
            <div className="mt-16 flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 text-base font-bold text-gray-500 hover:text-gray-900 transition-colors text-display-tight"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-10 py-3 text-base font-bold text-white bg-brand-dark rounded-full hover:bg-brand-dark/90 transition-colors text-display-tight shadow-md hover:shadow-lg"
              >
                작성 완료
              </button>
            </div>
            
          </form>

        </main>
      </div>

    </div>
  );
};

export default PostWritePage;
