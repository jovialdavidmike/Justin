
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-wood-brown text-white py-10">
      <div className="container mx-auto px-6 text-center">
        <p className="font-bold text-lg">Monkey Tree Service</p>
        <p>2855 Katy Hockley Cut Off Rd, Katy, TX</p>
        <p className="mt-4 text-sm text-gray-300">
          &copy; {new Date().getFullYear()} Monkey Tree Service. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
