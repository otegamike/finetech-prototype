import React, { useState } from 'react';
import './OrderSummary.css';

interface OrderSummaryProps {
  finalTotal: number;
  updateTotal: (total: number) => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ finalTotal, updateTotal }) => {
  const [discountCode, setDiscountCode] = useState('');
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const basePrice = 149.00;
  const taxRate = 0.05;
  
  const discountAmount = isDiscountApplied ? 20.00 : 0;
  const taxableAmount = basePrice - discountAmount;
  const taxes = taxableAmount * taxRate;
  const total = taxableAmount + taxes;

  updateTotal(total)

  const handleApplyDiscount = () => {
    if (discountCode.toLowerCase() === 'save20') {
      setIsAnimating(true);
      // Wait for fade out, apply discount, then fade back in
      setTimeout(() => setIsDiscountApplied(true), 300);
      setTimeout(() => setIsAnimating(false), 600);
    } else if (discountCode.trim() !== '') {
      alert('Invalid code. Try "save20"');
    }
  };

  return (
    <div className="order-summary-container">
      <div className="order-brand">
        <div className="brand-logo">N</div>
        <span className="brand-name">Nexus</span>
      </div>

      <div className="order-details">
        <h2 className="plan-name">Developer Plan</h2>
        <p className="plan-description">Annual subscription. Includes all premium features and advanced API access.</p>
      </div>

      <div className="pricing-breakdown">
        <div className="price-row">
          <span>Base Price</span>
          <span>${basePrice.toFixed(2)}</span>
        </div>

        {isDiscountApplied && (
          <div className="price-row discount-row">
            <span>Discount (SAVE20)</span>
            <span>-${discountAmount.toFixed(2)}</span>
          </div>
        )}

        <div className="price-row">
          <span>Taxes (5%)</span>
          <span>${taxes.toFixed(2)}</span>
        </div>
      </div>

      {!isDiscountApplied && (
        <div className="discount-input-group">
          <input 
            type="text" 
            placeholder="Discount code (try save20)" 
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            className="discount-input"
          />
          <button className="apply-btn" onClick={handleApplyDiscount}>Apply</button>
        </div>
      )}

      <div className="divider"></div>

      <div className="total-section">
        <span>Total due today</span>
        <div className={`final-total ${isAnimating ? 'animating' : ''}`}>
          ${finalTotal.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
