import React from 'react';
import './BankForm.css';

const BankForm: React.FC = () => {
  return (
    <div className="bank-form-container">
      <div className="bank-info-box">
        <h4>Electronic Bank Transfer</h4>
        <p>Transfer funds directly from your bank account to our secure routing number.</p>
        <div className="bank-details">
          <div className="detail-row">
            <span>Routing Number:</span>
            <strong>123 456 789</strong>
          </div>
          <div className="detail-row">
            <span>Account Number:</span>
            <strong>9876 5432 10</strong>
          </div>
        </div>
        <p className="bank-disclaimer">Orders are processed once the transfer clears (typically 1-3 business days).</p>
      </div>
      <button className="pay-btn">
        Confirm Bank Transfer
      </button>
    </div>
  );
};

export default BankForm;
