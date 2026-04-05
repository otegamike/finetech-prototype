import React, { useState } from 'react';
import './CardForm.css';
import TrustBadges from '../TrustBadges/TrustBadges';

interface CardFormProps {
  finalTotal: number;
  onPay: () => void;
  isLoading: boolean;
}

const CardForm: React.FC<CardFormProps> = ({ finalTotal, onPay, isLoading }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [country, setCountry] = useState('US');

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setExpiry(value);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    setCvv(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onPay();
    }
  }

  return (
    <div className="card-form-container">
      <div className="card-preview">
        <div className="card-preview-inner">
          <div className="card-chip"></div>
          <div className="card-number-display">{cardNumber || '•••• •••• •••• ••••'}</div>
          <div className="card-bottom">
            <div className="card-name-display">{name || 'YOUR NAME'}</div>
            <div className="card-expiry-display">{expiry || 'MM/YY'}</div>
          </div>
        </div>
      </div>

      <form className="card-input-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Card Number</label>
          <input 
            type="text" 
            placeholder="0000 0000 0000 0000"
            value={cardNumber}
            onChange={handleCardNumberChange} 
            className="styled-input"
            disabled={isLoading}
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Expiry Date</label>
            <input 
              type="text" 
              placeholder="MM/YY"
              value={expiry}
              onChange={handleExpiryChange} 
              className="styled-input"
              disabled={isLoading}
            />
          </div>
          <div className="form-group">
            <label>CVV</label>
            <input 
              type="text" 
              placeholder="123"
              value={cvv}
              onChange={handleCvvChange} 
              className="styled-input"
              disabled={isLoading}
            />
            <span className="helper-text">3 or 4 digits</span>
          </div>
        </div>

        <div className="form-group">
          <label>Name on Card</label>
          <input 
            type="text" 
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)} 
            className="styled-input"
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label>Country</label>
          <select 
            value={country} 
            onChange={(e) => setCountry(e.target.value)}
            className="styled-input styled-select"
            disabled={isLoading}
          >
            <option value="US">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="CA">Canada</option>
            <option value="AU">Australia</option>
          </select>
        </div>
        
        <TrustBadges />

        <button type="submit" className={`pay-btn ${isLoading ? 'btn-loading' : ''}`} disabled={isLoading}>
          {isLoading ? (
            <span className="btn-spinner-content">
              <span className="btn-spinner"></span> Processing...
            </span>
          ) : (
            `Pay $${finalTotal.toFixed(2)}`
          )}
        </button>
      </form>
    </div>
  );
};

export default CardForm;
