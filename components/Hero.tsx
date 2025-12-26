
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative bg-cover bg-center text-white py-24 md:py-40" 
      style={{ backgroundImage: "url('https://picsum.photos/1600/900?image=1011')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
          Katy’s Top-Rated Tree Experts – 600+ Five-Star Reviews.
        </h1>
        <p className="text-lg md:text-2xl font-semibold mb-8 text-gray-200">
          Fully Insured & Bonded with 15+ Years Experience.
        </p>
        <a 
          href="#estimate" 
          className="bg-cta-orange text-white font-bold py-4 px-10 text-lg rounded-lg shadow-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 duration-300"
        >
          Get Your Free Estimate Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
