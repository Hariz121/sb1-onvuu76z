import React from 'react';
import { CheckCircle, Home, RefreshCw, Users, Copy, Share2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { reloadlyService } from '../services/reloadlyService';

interface TopUpSuccessData {
  referenceNumber: string;
  recipientPhone: string;
  countryCode: string;
  networkName: string;
  networkLogo: string;
  usdAmount: number;
  localAmount: number;
  localCurrency: string;
  localCurrencySymbol: string;
  country: string;
  countryFlag: string;
  timestamp: Date;
  reloadlyTransactionId?: number;
}

const TopUpSuccess: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Mock data - in real app, this would come from the previous screen
  const successData: TopUpSuccessData = location.state || {
    referenceNumber: `TOP${Date.now().toString().slice(-8)}`,
    recipientPhone: '+880 1712-345678',
    countryCode: 'BD',
    networkName: 'Robi',
    networkLogo: '📱',
    usdAmount: 5.00,
    localAmount: 520.00,
    localCurrency: 'BDT',
    localCurrencySymbol: '৳',
    country: 'Bangladesh',
    countryFlag: '🇧🇩',
    timestamp: new Date()
  };

  const [copySuccess, setCopySuccess] = React.useState(false);
  const [showSaveContact, setShowSaveContact] = React.useState(true);

  const handleCopyReference = async () => {
    try {
      await navigator.clipboard.writeText(successData.referenceNumber);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleSendAnother = () => {
    navigate('/top-up', {
      state: {
        prefillCountry: successData.countryCode,
        prefillPhone: successData.recipientPhone,
        prefillNetwork: successData.networkName
      }
    });
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleSaveContact = () => {
    // Save to receivers list with top-up specific data
    console.log('Saving contact:', {
      name: `${successData.networkName} ${successData.recipientPhone}`,
      phone: successData.recipientPhone,
      country: successData.country,
      network: successData.networkName,
      type: 'mobile-topup',
      reloadlyTransactionId: successData.reloadlyTransactionId
    });
    setShowSaveContact(false);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Arakan Top-Up Successful',
          text: `I just sent a ${successData.localCurrencySymbol}${successData.localAmount} top-up to ${successData.recipientPhone} via ${successData.networkName}. Reference: ${successData.referenceNumber}`,
          url: window.location.origin
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    }
  };

  const formatLocalAmount = (amount: number, currency: string) => {
    switch (currency) {
      case 'BDT':
        return amount.toLocaleString('bn-BD');
      case 'INR':
        return amount.toLocaleString('hi-IN');
      case 'PKR':
        return amount.toLocaleString('ur-PK');
      default:
        return amount.toLocaleString();
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Success Header */}
      <div className="text-center py-8">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">✅ Top-Up Successful!</h2>
        <p className="text-gray-600">Your mobile top-up has been delivered instantly</p>
      </div>

      {/* Transaction Summary */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-2xl p-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <span className="text-2xl">{successData.countryFlag}</span>
            <span className="text-lg font-semibold text-gray-900">{successData.networkName}</span>
          </div>
          <p className="text-gray-600">{successData.recipientPhone}</p>
        </div>
        
        <div className="text-center space-y-3">
          <div>
            <p className="text-sm text-gray-600">You sent</p>
            <p className="text-2xl font-bold text-blue-600">${successData.usdAmount.toFixed(2)} USD</p>
          </div>
          
          <div className="flex items-center justify-center">
            <div className="w-8 h-px bg-gray-300"></div>
            <span className="mx-3 text-gray-400">→</span>
            <div className="w-8 h-px bg-gray-300"></div>
          </div>
          
          <div className="bg-white rounded-xl p-4 border border-emerald-200">
            <p className="text-sm text-gray-600">Recipient received</p>
            <p className="text-3xl font-bold text-emerald-600">
              {successData.localCurrencySymbol}{formatLocalAmount(successData.localAmount, successData.localCurrency)} {successData.localCurrency}
            </p>
            <div className="flex items-center justify-center space-x-2 mt-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-sm text-emerald-700 font-medium">Delivered Instantly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Details */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction Details</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Reference Number</span>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-sm font-medium text-gray-900">{successData.referenceNumber}</span>
              <button
                onClick={handleCopyReference}
                className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              >
                {copySuccess ? (
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Recipient</span>
            <span className="font-medium text-gray-900">{successData.recipientPhone}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Network</span>
            <div className="flex items-center space-x-2">
              <span className="text-lg">{successData.networkLogo}</span>
              <span className="font-medium text-gray-900">{successData.networkName}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Country</span>
            <div className="flex items-center space-x-2">
              <span className="text-lg">{successData.countryFlag}</span>
              <span className="font-medium text-gray-900">{successData.country}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Status</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="font-medium text-emerald-600">Delivered</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Date & Time</span>
            <span className="font-medium text-gray-900">
              {successData.timestamp.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleSendAnother}
          className="w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Send Another Top-Up</span>
        </button>
        
        <button
          onClick={handleBackToHome}
          className="w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-blue-700 transition-all"
        >
          <Home className="w-5 h-5" />
          <span>Back to Home</span>
        </button>
        
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleShare}
            className="flex items-center justify-center space-x-2 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          
          <button className="flex items-center justify-center space-x-2 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
            <Copy className="w-4 h-4" />
            <span>Receipt</span>
          </button>
        </div>
      </div>

      {/* Save Contact Option */}
      {showSaveContact && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="w-6 h-6 text-blue-600" />
            <div>
              <h4 className="font-semibold text-blue-900">Save this contact?</h4>
              <p className="text-sm text-blue-700">Add to your receivers list for faster top-ups next time</p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={handleSaveContact}
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
            >
              Save Contact
            </button>
            <button
              onClick={() => setShowSaveContact(false)}
              className="flex-1 py-3 border border-blue-300 text-blue-700 rounded-xl hover:bg-blue-50 transition-colors"
            >
              Skip
            </button>
          </div>
        </div>
      )}

      {/* Support */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
        <p className="text-sm text-gray-600 mb-2">Need help with your top-up?</p>
        <a
          href="mailto:support@arakanremit.com"
          className="text-blue-600 hover:text-blue-700 font-medium text-sm"
        >
          Contact Support
        </a>
      </div>
      
      {/* Reloadly Transaction Info */}
      {successData.reloadlyTransactionId && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-600 text-center">
            <strong>Transaction ID:</strong> {successData.reloadlyTransactionId}
          </p>
          <p className="text-xs text-gray-500 text-center mt-1">
            Powered by Reloadly • Licensed Money Transfer Service
          </p>
        </div>
      )}
    </div>
  );
};

export default TopUpSuccess;