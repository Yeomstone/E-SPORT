import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TrendyHeader = () => {
  const [activeTab, setActiveTab] = useState('대회안내');
  const tabs = ['대회안내', '공지사항', 'FAQ', '1:1 문의'];

  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img src="/assets/logo-national-esports-para-games.png" alt="대회 로고" className="h-10 object-contain" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-bold text-brand-light">2026</span>
            <span className="text-lg font-extrabold text-brand-dark tracking-tight">경기도 장애인 e스포츠 대회</span>
          </div>
        </div>

        {/* Magnetic Active Menu */}
        <nav className="hidden lg:flex items-center gap-2 p-1 bg-gray-50 rounded-2xl border border-gray-100">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative px-5 py-2 text-sm font-bold transition-colors rounded-xl z-10 outline-none"
              style={{ color: activeTab === tab ? '#1E3A8A' : '#4B5563' }}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="magneticTab"
                  className="absolute inset-0 bg-white rounded-xl shadow-sm border border-gray-100 z-[-1]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {tab}
            </button>
          ))}
        </nav>

        {/* Login Button with Soft Rounding */}
        <div className="hidden lg:block">
          <button className="px-6 py-2.5 bg-brand-dark text-white text-sm font-bold rounded-xl soft-shadow hover:bg-brand-light transition-colors">
            로그인
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-gray-700 bg-gray-50 rounded-xl hover:bg-gray-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>

      </div>
    </header>
  );
};

export default TrendyHeader;
