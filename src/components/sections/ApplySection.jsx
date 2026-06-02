import React from 'react';
import { motion } from 'framer-motion';
import AccessibleInput from '../ui/AccessibleInput';
import AccessibleButton from '../ui/AccessibleButton';

const ApplySection = ({ isActive }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('참가 신청이 접수되었습니다. (데모)');
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-darkBase relative">
      {isActive && (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="w-full max-w-4xl bg-darkGray p-10 md:p-16 rounded-3xl shadow-2xl border border-white/5 mx-6 overflow-y-auto max-h-[90vh]"
          role="region"
          aria-label="대회 참가 신청 폼"
        >
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-offwhite mb-4">참가 신청</h2>
            <p className="text-xl text-white/70">직관적이고 명확한 입력창을 통해 쉽게 신청하세요.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <AccessibleInput 
              id="name" 
              label="이름 (실명)" 
              placeholder="예: 홍길동" 
              required 
            />
            
            <AccessibleInput 
              id="phone" 
              label="연락처 (숫자만 입력)" 
              type="tel" 
              placeholder="예: 01012345678" 
              required 
            />

            <div className="flex flex-col mb-8">
              <label 
                htmlFor="event" 
                className="mb-3 text-xl font-bold text-offwhite"
              >
                참가 종목 <span className="text-crimson" aria-label="필수 입력 항목">*</span>
              </label>
              <select
                id="event"
                required
                className="w-full bg-darkGray border-2 border-white/20 text-offwhite text-lg px-6 py-5 rounded-lg focus:outline-none focus:ring-4 focus:ring-crimson focus:border-crimson transition-all duration-200 cursor-pointer appearance-none"
                aria-required="true"
              >
                <option value="" disabled selected hidden>참가하실 종목을 선택해 주세요</option>
                <option value="lol">리그 오브 레전드</option>
                <option value="fc">FC 온라인</option>
                <option value="kart">카트라이더: 드리프트</option>
              </select>
            </div>

            <AccessibleInput 
              id="disability" 
              label="장애 유형 및 필요한 보조 지원사항" 
              placeholder="경기 진행에 필요한 접근성 기기나 지원이 있다면 편하게 적어주세요." 
            />

            <div className="mt-12">
              <AccessibleButton type="submit" ariaLabel="대회 참가 신청 완료하기">
                신청 완료하기
              </AccessibleButton>
            </div>
          </form>
        </motion.div>
      )}
    </div>
  );
};

export default ApplySection;
