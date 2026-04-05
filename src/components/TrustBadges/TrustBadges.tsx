import React from 'react';
import './TrustBadges.css';

const TrustBadges: React.FC = () => {
  return (
    <div className="trust-badges-container">
       <p className="secure-badge">
         <span className="secure-icon">🔒</span> Secure, encrypted payment
       </p>
       <div className="trust-links">
         <a href="#refunds">Refund Policy</a>
         <span>•</span>
         <a href="#support">Support</a>
       </div>
    </div>
  );
};

export default TrustBadges;
