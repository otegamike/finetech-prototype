import React from 'react';
import './WalletForm.css';

const WalletForm: React.FC = () => {
  return (
    <div className="wallet-form-container">
      <div className="wallet-options">
        <button className="wallet-btn apple-pay">
          <span className="wallet-logo">Apple Pay</span>
        </button>
        <button className="wallet-btn google-pay">
          <span className="wallet-logo">G Pay</span>
        </button>
      </div>
      <p className="wallet-fallback-text">Or choose another payment method to complete your purchase securely.</p>
    </div>
  );
};

export default WalletForm;
