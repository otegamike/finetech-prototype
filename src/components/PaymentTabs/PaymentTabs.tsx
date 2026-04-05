import React, { useState } from 'react';
import './PaymentTabs.css';
import CardForm from '../CardForm/CardForm';
import BankForm from '../BankForm/BankForm';
import WalletForm from '../WalletForm/WalletForm';

interface PaymentTabsProps {
  finalTotal: number;
  onPay: () => void;
  isLoading: boolean;
}

type Tab = 'card' | 'bank' | 'wallet';

const PaymentTabs: React.FC<PaymentTabsProps> = ({ onPay, isLoading, finalTotal }) => {
  const [activeTab, setActiveTab] = useState<Tab>('card');

  return (
    <div className="payment-tabs-container">
      <div className="payment-tabs-header">
        <button 
          className={`tab-btn ${activeTab === 'card' ? 'active' : ''}`}
          onClick={() => !isLoading && setActiveTab('card')}
          disabled={isLoading}
        >
          Card
        </button>
        <button 
          className={`tab-btn ${activeTab === 'bank' ? 'active' : ''}`}
          onClick={() => !isLoading && setActiveTab('bank')}
          disabled={isLoading}
        >
          Bank Transfer
        </button>
        <button 
          className={`tab-btn ${activeTab === 'wallet' ? 'active' : ''}`}
          onClick={() => !isLoading && setActiveTab('wallet')}
          disabled={isLoading}
        >
          Wallets
        </button>
      </div>

      <div className="payment-tabs-content">
        <div className={`tab-pane ${activeTab === 'card' ? 'active' : ''}`}>
          <CardForm finalTotal={finalTotal} onPay={onPay} isLoading={isLoading} />
        </div>
        <div className={`tab-pane ${activeTab === 'bank' ? 'active' : ''}`}>
          <BankForm />
        </div>
        <div className={`tab-pane ${activeTab === 'wallet' ? 'active' : ''}`}>
          <WalletForm />
        </div>
      </div>
    </div>
  );
};

export default PaymentTabs;
