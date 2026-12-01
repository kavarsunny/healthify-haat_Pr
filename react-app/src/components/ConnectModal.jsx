import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { GUJARAT_CITIES, buildConnectWhatsAppUrl } from '../utils/connect';
import './ConnectModal.css';

const ConnectModal = ({ isOpen, onClose, initialType = 'Buyer' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    type: initialType,
    inquiry: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open(buildConnectWhatsAppUrl(formData), '_blank');
    onClose();
  };

  return (
    <div className="connect-overlay">
      <div className="connect-modal">
        <button className="connect-close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="connect-header">
          <h2 className="h3 text-primary">Connect With Us</h2>
          <p className="text-sm text-muted mt-1">Fill out the form below and we will get back to you!</p>
        </div>
        
        <form onSubmit={handleSubmit} className="connect-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
          </div>

          <div className="form-group">
            <label htmlFor="city">City (Gujarat) *</label>
            <select id="city" name="city" required value={formData.city} onChange={handleChange}>
              <option value="" disabled>Select your city</option>
              {GUJARAT_CITIES.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="type">I am a *</label>
            <select id="type" name="type" required value={formData.type} onChange={handleChange}>
              <option value="Buyer">Buyer</option>
              <option value="Seller/Farmer">Seller / Farmer</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="inquiry">Your Inquiry *</label>
            <textarea id="inquiry" name="inquiry" required rows="3" value={formData.inquiry} onChange={handleChange} placeholder="How can we help you?"></textarea>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-2">
            Submit via WhatsApp <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ConnectModal;
