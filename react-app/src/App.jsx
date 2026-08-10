import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PromoPopup from './components/PromoPopup';
import ConnectModal from './components/ConnectModal';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function App() {
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [connectType, setConnectType] = useState('Buyer');

  const openConnect = (type = 'Buyer') => {
    setConnectType(type);
    setIsConnectOpen(true);
  };

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar onOpenConnect={() => openConnect('Buyer')} />
        <main>
          <Routes>
            <Route path="/" element={<Home onOpenConnect={openConnect} />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        
        <PromoPopup />
        <ConnectModal 
          isOpen={isConnectOpen} 
          onClose={() => setIsConnectOpen(false)} 
          initialType={connectType} 
        />
        
        {/* WhatsApp Floating Button */}
        <a 
          href="https://wa.me/919016011150" 
          className="whatsapp-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={32} />
        </a>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
