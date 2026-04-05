import React, { useState } from 'react';
import './Modal3DSecure.css';

interface Modal3DSecureProps {
  onVerify: (success: boolean) => void;
}

const Modal3DSecure: React.FC<Modal3DSecureProps> = ({ onVerify }) => {
  const [loading, setLoading] = useState(false);

  const handleAction = (success: boolean) => {
    setLoading(true);
    // Simulate slight delay for verification action
    setTimeout(() => {
      onVerify(success);
    }, 1200);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="bank-header">
           <div className="bank-logo">🏛️</div>
           <span>Nexus Bank Verification</span>
        </div>
        
        <p className="modal-instructions">
          To complete your payment, please authenticate this transaction with your bank.
        </p>

        <div className="transaction-details">
          <div className="txn-row"><span>Merchant</span><strong>Nexus Software</strong></div>
          <div className="txn-row"><span>Amount</span><strong>$156.45</strong></div>
          <div className="txn-row"><span>Card</span><strong>•••• 4242</strong></div>
        </div>

        {loading ? (
          <div className="modal-loader">
             <div className="spinner"></div>
             <p>Verifying...</p>
          </div>
        ) : (
          <div className="modal-actions">
            <button className="auth-btn success-btn" onClick={() => handleAction(true)}>
              Approve Transaction
            </button>
            <button className="auth-btn fail-btn" onClick={() => handleAction(false)}>
              Decline
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal3DSecure;
