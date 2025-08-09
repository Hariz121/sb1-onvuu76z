import React, { useState } from 'react';
import { Send, Search, CreditCard, Building, Banknote, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import CountrySelector from '../components/CountrySelector';

const paymentMethods = [
  { id: 'bank', name: 'Bank Transfer', icon: Building, description: 'Direct to bank account' },
  { id: 'cash', name: 'Cash Pickup', icon: Banknote, description: 'Cash collection point' }
];

const SendMoney: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('bank');
  const [receiverName, setReceiverName] = useState('');

  const exchangeRate = 109.50; // USD to BDT example
  
  // Dynamic fee calculation
  const calculateFee = (amount: string): { fee: number; isSpecialOffer: boolean } => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      return { fee: 0, isSpecialOffer: false };
    }
    
    if (numAmount < 100) {
      return { fee: 1.00, isSpecialOffer: true };
    } else {
      // Normal fee calculation: $2.99 base + 0.5% of amount over $100
      const baseFee = 2.99;
      const variableFee = (numAmount - 100) * 0.005;
      return { fee: baseFee + variableFee, isSpecialOffer: false };
    }
  };
  
  const { fee, isSpecialOffer } = calculateFee(amount);
  const totalAmount = parseFloat(amount) + fee;
  const receivedAmount = parseFloat(amount) * exchangeRate;

  const handleContinue = () => {
    if (selectedMethod === 'cash') {
      // Navigate to cash pickup collection point selection
      navigate('/cash-pickup-selection', {
        state: {
          amount,
          country: getCountryName(selectedCountry),
          countryCode: selectedCountry,
          fee,
          exchangeRate,
          receiverName
        }
      });
    } else if (selectedMethod === 'bank') {
      // Navigate to bank transfer details screen
      navigate('/bank-transfer-details', {
        state: {
          amount,
          country: getCountryName(selectedCountry),
          countryCode: selectedCountry,
          fee,
          exchangeRate
        }
      });
    } else {
      // Handle other payment methods
      console.log('Processing other payment method...');
    }
  };

  const getCountryName = (code: string) => {
    const countries: Record<string, string> = {
      'BD': 'Bangladesh',
      'IN': 'India',
      'PK': 'Pakistan',
      'US': 'United States',
      'GB': 'United Kingdom',
      'CA': 'Canada'
    };
    return countries[code] || 'Unknown';
  };

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Send className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{t('sendMoney')}</h2>
        <p className="text-gray-600 mt-1">Send money worldwide in minutes</p>
      </div>

      {/* Send Amount */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('amount')} (USD)
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">$</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full pl-8 pr-4 py-3 text-2xl font-semibold border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        {amount && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Transfer fee</span>
              <div className="text-right">
                <span className="font-medium">${fee.toFixed(2)}</span>
                {isSpecialOffer && (
                  <div className="text-xs text-emerald-600 font-medium">
                    Special offer for transactions under $100
                  </div>
                )}
              </div>
            </div>
            {isSpecialOffer && (
              <div className="flex items-center space-x-1 text-xs text-emerald-600">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                <span>Save up to $1.99 with our promotional rate!</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-semibold border-t border-gray-200 pt-2">
              <span>Total to pay</span>
              <span className={isSpecialOffer ? 'text-emerald-600' : ''}>${totalAmount.toFixed(2)}</span>
            </div>
            {selectedCountry && (
              <div className="flex justify-between text-sm text-emerald-600 font-medium">
                <span>Recipient receives</span>
                <span>{receivedAmount.toFixed(2)} BDT</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Country Selection */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          {t('sendingTo')}
        </label>
        <CountrySelector
          selectedCountry={selectedCountry}
          onCountrySelect={setSelectedCountry}
        />
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Payment Method
        </label>
        <div className="space-y-3">
          {paymentMethods.map((method) => {
            const IconComponent = method.icon;
            return (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-colors ${
                  selectedMethod === method.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <IconComponent className={`w-5 h-5 ${
                  selectedMethod === method.id ? 'text-blue-600' : 'text-gray-600'
                }`} />
                <div className="flex-1 text-left">
                  <p className={`font-medium ${
                    selectedMethod === method.id ? 'text-blue-900' : 'text-gray-900'
                  }`}>
                    {method.name}
                  </p>
                  <p className="text-sm text-gray-500">{method.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Receiver */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          {t('receiver')}
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={receiverName}
            onChange={(e) => setReceiverName(e.target.value)}
            placeholder="Search or add new receiver"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button className="w-full mt-3 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors">
          + {t('addReceiver')}
        </button>
      </div>

      {/* Continue Button */}
      <button
        onClick={handleContinue}
        disabled={
          !amount || 
          !selectedCountry || 
          !receiverName
        }
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="flex items-center justify-center space-x-2">
          {selectedMethod === 'bank' ? (
            <>
              <Building className="w-5 h-5" />
              <span>Continue to Bank Details</span>
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Continue Transfer</span>
            </>
          )}
        </div>
      </button>
    </div>
  );
};

export default SendMoney;