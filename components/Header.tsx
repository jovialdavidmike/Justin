
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-forest-green shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-white text-2xl font-extrabold tracking-tight">
          Monkey Tree Service
        </div>
        <a href="#estimate" className="hidden md:inline-block bg-cta-orange text-white font-bold py-2 px-6 rounded-lg hover:bg-opacity-90 transition duration-300">
          Free Estimate
        </a>
      </div>
    </header>
  );
};

export default Header;
