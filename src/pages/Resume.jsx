import React from 'react';
import Header from '../components/Header';

function Resume() {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-text">
      <Header />

      {/* Full-screen PDF viewer */}
      <iframe
        src="/logos/resume.pdf"
        className="mt-6 w-full max-[760px]:w-[calc(100%-56px)] max-[760px]:mx-7 h-[800px] md:h-[1000px]"
        title="Resume"
      />

      {/* Copyright Footer */}
      <div className="text-center text-sm text-sub mt-8 md:mt-12">
        © 2026 Eshwar Pamula
      </div>
    </div>
  );
}

export default Resume;