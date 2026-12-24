import React from 'react';
import Header from '../components/Header';

function Resume() {
  return (
    <div className="min-h-screen flex flex-col pt-12 sm:pt-20 md:pt-[85px]">
      <Header />

      {/* Full-screen PDF viewer */}
      <iframe
        src="/logos/resume.pdf"
        className="w-full h-[800px] md:h-[1000px]"
        title="Resume"
      />

      {/* Copyright Footer */}
      <div className="text-center text-sm text-gray-500 mt-8 md:mt-12">
        © 2026 Eshwar Pamula
      </div>
    </div>
  );
}

export default Resume;