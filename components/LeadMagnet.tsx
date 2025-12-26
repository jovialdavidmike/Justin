
import React, { useState } from 'react';
import { services } from '../constants';

const LeadMagnet: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here.
    alert('Thank you for your request! We will be in touch shortly.');
    setFormData({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <section id="estimate" className="bg-off-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-xl border-t-8 border-cta-orange">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold text-forest-green">Get Your Free Estimate</h2>
            <p className="text-lg text-wood-brown mt-2">Fill out the form below and we'll get back to you ASAP.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-wood-brown mb-2">Full Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-wood-brown mb-2">Phone</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-wood-brown mb-2">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green" />
              </div>
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-bold text-wood-brown mb-2">Service Needed</label>
              <select id="service" name="service" value={formData.service} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green bg-white">
                <option value="" disabled>Select a service...</option>
                {services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-wood-brown mb-2">Message</label>
              <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-green"></textarea>
            </div>
            <button type="submit" className="w-full bg-cta-orange text-white font-bold py-4 px-6 text-lg rounded-lg shadow-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 duration-300">
              Request My Free Estimate
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
