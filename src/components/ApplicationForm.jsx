import React from 'react';
import { motion } from 'framer-motion';
import FloatingInput from './ui/FloatingInput';
import GlowButton from './ui/GlowButton';
import { Send } from 'lucide-react';

const ApplicationForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('참가 신청이 접수되었습니다. (데모)');
  };

  return (
    <section className="w-full min-h-screen py-32 px-5 flex items-center justify-center bg-[#0d0d0d] relative">
      <div className="absolute inset-0 bg-[url('assets/hero-temp.png')] bg-cover bg-center opacity-5 mix-blend-overlay pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-2xl bg-darkGray/40 backdrop-blur-2xl border border-white/5 p-10 md:p-16 rounded-[2rem] shadow-2xl relative z-10"
      >
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">참가 신청</h2>
          <p className="text-white/50 font-light">세상을 놀라게 할 당신의 도전을 기다립니다.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <FloatingInput id="name" label="이름" required />
          <FloatingInput id="phone" label="연락처" type="tel" required />
          
          <div className="relative w-full mb-8">
            <select
              id="event"
              required
              className="peer w-full bg-transparent border-b border-white/20 px-2 py-3 text-offwhite focus:outline-none transition-colors duration-300 z-10 relative appearance-none cursor-pointer"
            >
              <option value="" disabled selected hidden></option>
              <option value="lol" className="bg-darkGray text-offwhite">리그 오브 레전드</option>
              <option value="fc" className="bg-darkGray text-offwhite">FC 온라인</option>
              <option value="kart" className="bg-darkGray text-offwhite">카트라이더: 드리프트</option>
            </select>
            <label
              htmlFor="event"
              className="absolute left-2 top-3 text-white/50 transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-electricBlue peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/50 z-0 pointer-events-none"
            >
              참가 종목 <span className="text-electricBlue">*</span>
            </label>
            <div className="absolute bottom-0 left-0 h-[2px] w-full bg-electricBlue scale-x-0 peer-focus:scale-x-100 transition-transform duration-500 origin-left z-20 pointer-events-none" />
          </div>

          <FloatingInput id="disability" label="장애 유형 및 보조 지원사항" />

          <div className="mt-8">
            <GlowButton type="submit" className="w-full flex items-center justify-center gap-2 py-5 text-lg">
              <span>신청 완료하기</span>
              <Send size={18} className="text-electricBlue" />
            </GlowButton>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default ApplicationForm;
