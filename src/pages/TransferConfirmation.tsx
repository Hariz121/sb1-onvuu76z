import React, { useState } from 'react';
import { CheckCircle, ArrowLeft, Building, Eye, EyeOff, Send } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

interface BankDetails {
  recipientName: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  city: string;
  state: string;
  transferPurpose: string;
}

interface LocationState {
  amount: string;
  country: string;
  countryCode: string;
  fee: number;
  exchangeRate: number;
  bankDetails: BankDetails;
}

const TransferConfirmation: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;
  
  const [showAccountNumber, setShowAccountNumber] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [agreed, setAgreed] = useState(false);

  if (!state || !state.bankDetails) {
    navigate('/send');
    return null;
  }

  const { amount, country, countryCode, fee, exchangeRate, bankDetails } = state;
  const totalAmount = parseFloat(amount) + fee;
  const receivedAmount = parseFloat(amount) * exchangeRate;

  const maskAccountNumber = (value: string) => {
    if (value.length <= 4) return value;
    return '*'.repeat(value.length - 4) + value.slice(-4);
  };

  const handleConfirmTransfer = async () => {
    if (!agreed) return;
    
    setIsConfirming(true);
    
    try {
      // Simulate API call for transfer processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Navigate to success screen
      navigate('/transfer-success', {
        state: {
          transferId: 'TXN' + Date.now(),
          ...state
        }
      });
    } catch (error) {
      console.error('Transfer confirmation failed:', error);
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Confirm Transfer</h2>
          <p className="text-sm text-gray-600">Review your transfer details</p>
        </div>
      </div>

      {/* Transfer Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200 rounded-2xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Building className="w-6 h-6 text-blue-600" />
          <span className="font-semibold text-blue-900">Bank Transfer to {country}</span>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">You send</span>
            <span className="text-2xl font-bold text-gray-900">${amount}</span>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Transfer fee</span>
            <span className="font-medium">${fee.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Exchange rate</span>
            <span className="font-medium">1 USD = {exchangeRate} {countryCode === 'BD' ? 'BDT' : 'USD'}</span>
          </div>
          
          <div className="border-t border-blue-200 pt-3 flex justify-between items-center">
            <span className="font-semibold text-blue-900">Total to pay</span>
            <span className="text-xl font-bold text-blue-900">${totalAmount.toFixed(2)}</span>
          </div>
          
          <div className="bg-emerald-100 border border-emerald-200 rounded-lg p-3">
            <div className="flex justify-between items-center">
              <span className="text-emerald-800 font-medium">Recipient gets</span>
              <span className="text-lg font-bold text-emerald-900">
                {receivedAmount.toFixed(2)} {countryCode === 'BD' ? 'BDT' : 'USD'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recipient Details */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Recipient Details</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Name</span>
            <span className="font-medium text-right">{bankDetails.recipientName}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Bank</span>
            <span className="font-medium text-right">{bankDetails.bankName}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Account</span>
            <div className="flex items-center space-x-2">
              <span className="font-medium">
                {showAccountNumber ? bankDetails.accountNumber : maskAccountNumber(bankDetails.accountNumber)}
              </span>
              <button
                onClick={() => setShowAccountNumber(!showAccountNumber)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showAccountNumber ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
          
          {bankDetails.routingNumber && (
            <div className="flex justify-between">
              <span className="text-gray-600">Routing</span>
              <span className="font-medium">{bankDetails.routingNumber}</span>
            </div>
          )}
          
          <div className="flex justify-between">
            <span className="text-gray-600">Location</span>
            <span className="font-medium text-right">
              {bankDetails.city}{bankDetails.state && `, ${bankDetails.state}`}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Purpose</span>
            <span className="font-medium text-right capitalize">
              {bankDetails.transferPurpose.replace('_', ' ')}
            </span>
          </div>
        </div>
      </div>

      {/* Delivery Information */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Delivery Information</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Delivery method</span>
            <span className="font-medium">Bank Transfer</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Estimated delivery</span>
            <span className="font-medium">1-3 business days</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Tracking</span>
            <span className="font-medium">SMS & Email updates</span>
          </div>
        </div>
      </div>

      {/* Terms Agreement */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <label className="flex items-start space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5"
          />
          <div className="text-sm text-gray-700">
            <p>I agree to the <span className="text-blue-600 underline">Terms of Service</span> and confirm that:</p>
            <ul className="mt-2 space-y-1 text-xs text-gray-600">
              <li>• All information provided is accurate and complete</li>
              <li>• I am authorized to send this money transfer</li>
              <li>• The recipient information is correct</li>
              <li>• I understand the fees and exchange rates</li>
            </ul>
          </div>
        </label>
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleConfirmTransfer}
        disabled={!agreed || isConfirming}
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isConfirming ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Processing Transfer...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <Send className="w-5 h-5" />
            <span>Confirm & Send ${totalAmount.toFixed(2)}</span>
          </div>
        )}
      </button>

      {/* Security Notice */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>256-bit SSL encryption • Regulated & licensed</span>
        </div>
      </div>
    </div>
  );
};

export default TransferConfirmation;