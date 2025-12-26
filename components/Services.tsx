
import React from 'react';
import { services } from '../constants';

const Services: React.FC = () => {
  return (
    <section className="bg-off-white py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-forest-green">Our Professional Services</h2>
          <p className="text-lg text-wood-brown mt-2">Comprehensive care for your trees and property.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-forest-green transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-forest-green mb-2">{service.title}</h3>
              <p className="text-wood-brown">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
