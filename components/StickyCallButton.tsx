
import React from 'react';

const StickyCallButton: React.FC = () => {
  return (
    <a 
      href="tel:+18327590248" 
      className="md:hidden fixed bottom-0 left-0 right-0 bg-cta-orange text-white text-center py-4 text-xl font-bold z-50 shadow-2xl flex items-center justify-center space-x-2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
      <span>Call +1 832-759-0248</span>
    </a>
  );
};

export default StickyCallButton;
