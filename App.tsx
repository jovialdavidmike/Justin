
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Edge from './components/Edge';
import Services from './components/Services';
import SocialProof from './components/SocialProof';
import LeadMagnet from './components/LeadMagnet';
import Footer from './components/Footer';
import StickyCallButton from './components/StickyCallButton';

const App: React.FC = () => {
  return (
    <div className="bg-white font-sans text-wood-brown">
      <Header />
      <main>
        <Hero />
        <Edge />
        <Services />
        <SocialProof />
        <LeadMagnet />
      </main>
      <Footer />
      <StickyCallButton />
    </div>
  );
};

export default App;
