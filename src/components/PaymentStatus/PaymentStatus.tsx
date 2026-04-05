import React from 'react';
import './PaymentStatus.css';

interface PaymentStatusProps {
  status: 'success' | 'declined';
  finalTotal: number;
  message?: string;
  onRetry?: () => void;
}

const PaymentStatus: React.FC<PaymentStatusProps> = ({ status, finalTotal, message, onRetry }) => {
  return (
    <div className={`payment-status-container ${status}`}>
      <div className="status-icon">
        {status === 'success' ? '✓' : '✕'}
      </div>
      <h3 className="status-title">
        {status === 'success' ? 'Payment Successful' : 'Payment Failed'}
      </h3>
      <p className="status-message">
        {message || (status === 'success' ? 'Thank you for your purchase. Your receipt has been sent to your email.' : 'Your payment could not be processed.')}
      </p>
      
      {status === 'success' && (
        <div className="status-summary">
           <div className="summary-row">
             <span>Amount paid</span>
             <strong>${finalTotal.toFixed(2)}</strong>
           </div>
           <div className="summary-row">
             <span>Date</span>
             <strong>{new Date().toLocaleDateString()}</strong>
           </div>
        </div>
      )}

      {status === 'declined' && onRetry && (
        <button className="retry-btn" onClick={onRetry}>
          Try Another Payment Method
        </button>
      )}
    </div>
  );
};

export default PaymentStatus;
