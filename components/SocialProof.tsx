
import React from 'react';
import { testimonials } from '../constants';

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const SocialProof: React.FC = () => {
  return (
    <section className="bg-forest-green py-20 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold">Trusted by Your Neighbors</h2>
          <div className="flex justify-center items-center mt-4">
            <p className="text-2xl font-bold mr-3">5.0 Stars on Google</p>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="w-8 h-8 text-yellow-400" />
              ))}
            </div>
          </div>
        </div>

        <div className="flex overflow-x-auto space-x-8 pb-4 scrollbar-thin scrollbar-thumb-cta-orange scrollbar-track-wood-brown">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex-shrink-0 w-80 md:w-96 bg-white text-wood-brown p-8 rounded-lg shadow-2xl">
              <p className="text-lg font-serif italic">"{testimonial.quote}"</p>
              <p className="text-right font-bold mt-4">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
