import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
// 아직 SignupPage가 없지만 곧 생성할 예정
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import FindAccountPage from './pages/FindAccountPage';
import GalleryPage from './pages/GalleryPage';
import InfoPage from './pages/InfoPage';
import BoardPage from './pages/BoardPage';
import CommunityPage from './pages/CommunityPage';
import PostWritePage from './pages/PostWritePage';
import FAQPage from './pages/FAQPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/find-account" element={<FindAccountPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/info" element={<InfoPage />} />
      <Route path="/board/:gameId" element={<BoardPage />} />
      <Route path="/community" element={<CommunityPage />} />
      <Route path="/community/write" element={<PostWritePage />} />
      <Route path="/faq" element={<FAQPage />} />
    </Routes>
  );
}

export default App;
