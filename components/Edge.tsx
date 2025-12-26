
import React from 'react';

const Edge: React.FC = () => {
  return (
    <section className="bg-wood-brown text-white py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-2">The "Monkey" Edge</h2>
        <p className="text-xl md:text-2xl font-semibold text-cta-orange">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 inline-block mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Open 24/7 for Emergency Storm Damage
        </p>
      </div>
    </section>
  );
};

export default Edge;
