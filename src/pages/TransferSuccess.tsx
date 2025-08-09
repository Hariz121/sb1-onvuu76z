import React from 'react';
import { CheckCircle, Home, Share2, Download } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import TransferTracking from '../components/TransferTracking';

interface LocationState {
  transferId: string;
  amount: string;
  country: string;
  countryCode: string;
  fee: number;
  exchangeRate: number;
  bankDetails: {
    recipientName: string;
    bankName: string;
  };
}

const TransferSuccess: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  if (!state) {
    navigate('/');
    return null;
  }

  const { transferId, amount, country, bankDetails } = state;

  const trackingSteps = [
    {
      id: 'initiated',
      title: 'Transfer Initiated',
      description: 'Your transfer has been successfully created',
      status: 'completed' as const,
      timestamp: new Date().toLocaleTimeString()
    },
    {
      id: 'processing',
      title: 'Processing Payment',
      description: 'We are processing your payment and verifying details',
      status: 'current' as const
    },
    {
      id: 'sent',
      title: 'Sent to Bank',
      description: `Transfer sent to ${bankDetails.bankName}`,
      status: 'pending' as const
    },
    {
      id: 'completed',
      title: 'Transfer Complete',
      description: 'Money delivered to recipient account',
      status: 'pending' as const
    }
  ];

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Arakan Money Transfer',
          text: `I just sent $${amount} to ${country} using Arakan. Transfer ID: ${transferId}`,
          url: window.location.origin
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Success Header */}
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Transfer Successful!</h2>
        <p className="text-gray-600">Your money is on its way to {bankDetails.recipientName}</p>
      </div>

      {/* Transfer Details */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-2xl p-6">
        <div className="text-center mb-4">
          <p className="text-sm text-gray-600">Transfer ID</p>
          <p className="text-lg font-mono font-bold text-gray-900">{transferId}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-600">Amount Sent</p>
            <p className="text-xl font-bold text-emerald-600">${amount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Destination</p>
            <p className="text-xl font-bold text-blue-600">{country}</p>
          </div>
        </div>
      </div>

      {/* Tracking */}
      <TransferTracking
        transferId={transferId}
        method="Bank Transfer"
        steps={trackingSteps}
      />

      {/* Next Steps */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">What happens next?</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
            <p>We'll send you SMS and email updates as your transfer progresses</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
            <p>Your recipient will be notified when the money is available</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
            <p>Bank transfers typically take 1-3 business days to complete</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-emerald-700 transition-all"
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
            <Download className="w-4 h-4" />
            <span>Receipt</span>
          </button>
        </div>
      </div>

      {/* Support */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
        <p className="text-sm text-gray-600 mb-2">Need help with your transfer?</p>
        <a
          href="mailto:support@arakanremit.com"
          className="text-blue-600 hover:text-blue-700 font-medium text-sm"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
};

export default TransferSuccess;