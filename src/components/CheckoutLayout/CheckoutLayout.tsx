import React, { useState } from 'react';
import './CheckoutLayout.css';
import OrderSummary from '../OrderSummary/OrderSummary';
import PaymentTabs from '../PaymentTabs/PaymentTabs';
import PaymentStatus from '../PaymentStatus/PaymentStatus';
import Modal3DSecure from '../Modal3DSecure/Modal3DSecure';
import { processPayment, verify3DSecure, type PaymentState } from '../../services/paymentService';

const CheckoutLayout: React.FC = () => {
  const [paymentState, setPaymentState] = useState<PaymentState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [finalTotal, setFinalTotal] = useState(156.45);

  const updateTotal = (total: number) => {
    setFinalTotal(total);
  };

  const handlePay = async () => {
    setPaymentState('loading');
    setErrorMessage('');
    
    const result = await processPayment();
    setPaymentState(result.status);
    if (result.message && result.status !== 'success') {
      setErrorMessage(result.message);
    }
  };

  const handle3DSecureVerify = async (success: boolean) => {
    const result = await verify3DSecure(success);
    setPaymentState(result.status);
    if (result.message && result.status !== 'success') {
      setErrorMessage(result.message);
    }
  };

  const resetFlow = () => {
    setPaymentState('idle');
    setErrorMessage('');
  };

  return (
    <div className="checkout-layout-container">
      <div className="checkout-layout-grid">
        <aside className="checkout-left-column">
          <OrderSummary finalTotal={finalTotal} updateTotal={updateTotal}/>
        </aside>
        
        <main className="checkout-right-column">
          <div className="checkout-payment-box">
             {paymentState === 'success' ? (
                <PaymentStatus finalTotal={finalTotal} status="success" />
             ) : paymentState === 'declined' ? (
                <PaymentStatus finalTotal={finalTotal} status="declined" message={errorMessage} onRetry={resetFlow} />
             ) : (
                <PaymentTabs finalTotal={finalTotal} onPay={handlePay} isLoading={paymentState === 'loading'} />
             )}
          </div>
        </main>
      </div>
      
      {paymentState === 'requires_action' && (
         <Modal3DSecure onVerify={handle3DSecureVerify} />
      )}
    </div>
  );
};

export default CheckoutLayout;
